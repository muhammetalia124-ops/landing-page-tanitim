/* fx.js — YALNIZCA masaüstünde, script.js içindeki loadFx() ile dinamik import edilir (mobilde / reduced-motion'da hiç istenmez).
   İçerik: bulut katmanı (shader), uzay tozu + warp (tek draw call), lens flare, re-entry parlaması.
   Tüm ağırlıklar script.js'ten tek irtifa değerinden (alt) türetilmiş olarak gelir; burada yalnızca çizim vardır.
   Animasyon yalnızca transform / opacity / shader uniform'ları ile yapılır. */
export function init(api){
const {THREE,scene,camera,renderer}=api;
const cl=(x,a=0,b=1)=>Math.min(Math.max(x,a),b),ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
let q=2,warp=0;

/* ---------- DOM katmanı: re-entry parlaması + lens flare ---------- */
const css=document.createElement('style');
css.textContent=`#fx{position:fixed;inset:0;pointer-events:none;z-index:3}
#fxg{position:absolute;inset:0;opacity:0;visibility:hidden;will-change:opacity,transform;background:radial-gradient(ellipse at 50% 50%,transparent 36%,rgba(255,120,30,.16) 60%,rgba(255,70,10,.46) 80%,rgba(130,14,0,.8) 100%)}
#fxf{position:absolute;inset:0;overflow:hidden;opacity:0;visibility:hidden;will-change:opacity}
#fxf i{position:absolute;left:0;top:0;border-radius:50%;will-change:transform}
#fxf .xg{width:44vmin;height:44vmin;margin:-22vmin 0 0 -22vmin;background:radial-gradient(circle,rgba(255,236,205,.95) 0,rgba(255,172,92,.45) 18%,rgba(255,120,40,.14) 45%,transparent 70%)}
#fxf .xs{width:110vmin;height:2px;margin:-1px 0 0 -55vmin;border-radius:0;background:linear-gradient(90deg,transparent,rgba(255,205,150,.85),transparent)}
#fxf .xa,#fxf .xb,#fxf .xc{background:radial-gradient(circle,transparent 52%,rgba(140,190,255,.32) 68%,transparent 72%)}
#fxf .xa{width:12vmin;height:12vmin;margin:-6vmin 0 0 -6vmin}
#fxf .xb{width:20vmin;height:20vmin;margin:-10vmin 0 0 -10vmin;background:radial-gradient(circle,rgba(255,170,90,.2) 0,transparent 66%)}
#fxf .xc{width:9vmin;height:9vmin;margin:-4.5vmin 0 0 -4.5vmin}`;
document.head.appendChild(css);
const root=document.createElement('div');root.id='fx';root.setAttribute('aria-hidden','true');
root.innerHTML='<div id="fxg"></div><div id="fxf"><i class="xg"></i><i class="xs"></i><i class="xa"></i><i class="xb"></i><i class="xc"></i></div>';
document.body.appendChild(root);
const glow=root.querySelector('#fxg'),fl=root.querySelector('#fxf'),fe=[...fl.children],LS={};
const put=(el,k,pr,v)=>{if(LS[k]!==v){LS[k]=v;el.style[pr]=v}};

/* ---------- Bulut katmanı: tam ekran shader, gece tonunda (atmosferi bozmaz), zemini gizler ---------- */
const cloudMat=new THREE.ShaderMaterial({uniforms:{uT:{value:0},uAsp:{value:1},uZ:{value:0},uCov:{value:0},uL:{value:3},uM:{value:new THREE.Vector2()}},
vertexShader:'varying vec2 vUv;void main(){vUv=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`varying vec2 vUv;uniform float uT,uAsp,uZ,uCov,uL;uniform vec2 uM;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
void main(){
vec2 b=vUv*vec2(uAsp,1.);float a=0.;float fly=sin(3.14159*clamp(uZ,0.,1.));
for(int l=0;l<3;l++){if(float(l)>=uL)continue;
float life=fract(uZ*1.6+float(l)*.37);float sc=mix(.9,5.5,life*life);
float fd=smoothstep(0.,.18,life)*(1.-smoothstep(.72,1.,life));
float n=fbm(b*sc+vec2(float(l)*17.3,uT*.02*(1.+float(l)))+uM*.06*float(l+1));
float edge=.35+.65*smoothstep(.1,.9,length(vUv));
a=1.-(1.-a)*(1.-smoothstep(.5,.78,n)*fd*fly*edge*.8);}
float nd=fbm(b*2.2+vec2(uT*.012,0.)+uM*.08);
float deck=uCov*smoothstep(.2,.5,nd+.45*uCov);
float al=clamp(a+deck*.94,0.,.97);
vec3 col=vec3(.045,.06,.115)+vec3(.07,.09,.15)*pow(nd,2.)*(.5+.5*uCov);
gl_FragColor=vec4(col,al);}`,
transparent:true,depthTest:false,depthWrite:false});
const clouds=new THREE.Mesh(new THREE.PlaneGeometry(2,2),cloudMat);clouds.frustumCulled=false;clouds.renderOrder=3;clouds.visible=false;scene.add(clouds);

/* ---------- Uzay tozu / warp: tek draw call, ekran uzayında uzayan yıldız çizgileri ---------- */
const NS=1400,pos=new Float32Array(NS*4*3),cor=new Float32Array(NS*4*2),sd=new Float32Array(NS*4),ix=new Uint16Array(NS*6);
for(let i=0;i<NS;i++){const x=Math.random(),y=Math.random(),z=Math.random(),s=Math.random();
for(let k=0;k<4;k++){const o=i*4+k;pos[o*3]=x;pos[o*3+1]=y;pos[o*3+2]=z;sd[o]=s;cor[o*2]=k&1;cor[o*2+1]=k<2?-1:1}
const b=i*4;ix.set([b,b+1,b+2,b+1,b+3,b+2],i*6)}
const dg=new THREE.BufferGeometry();dg.setAttribute('aPos',new THREE.BufferAttribute(pos,3));dg.setAttribute('aC',new THREE.BufferAttribute(cor,2));dg.setAttribute('aS',new THREE.BufferAttribute(sd,1));dg.setIndex(new THREE.BufferAttribute(ix,1));
const dustMat=new THREE.ShaderMaterial({uniforms:{uCam:{value:new THREE.Vector3()},uVel:{value:new THREE.Vector3()},uRes:{value:new THREE.Vector2(1,1)},uPar:{value:new THREE.Vector2()},uBox:{value:46},uStr:{value:0},uPx:{value:1},uA:{value:0}},
vertexShader:`attribute vec3 aPos;attribute vec2 aC;attribute float aS;uniform vec3 uCam,uVel;uniform vec2 uRes,uPar;uniform float uBox,uStr,uPx;
varying float vS,vV,vL,vW,vS2;
void main(){
vec3 rel=mod(aPos*uBox-uCam,uBox)-.5*uBox;vec4 mv=viewMatrix*vec4(uCam+rel,1.);float dep=-mv.z;
if(dep<1.){gl_Position=vec4(2.,2.,2.,1.);vS=0.;vV=0.;vL=0.;vW=1.;vS2=0.;return;}
mv.xy+=uPar*(18./dep)*(.4+aS);
vec3 vv=(viewMatrix*vec4(uVel,0.)).xyz;vec3 tv=mv.xyz+vv*uStr*(.5+aS);tv.z=min(tv.z,-.5);
vec4 h=projectionMatrix*mv,t=projectionMatrix*vec4(tv,1.);
vec2 hp=h.xy/h.w*uRes*.5,tp=t.xy/t.w*uRes*.5,d=tp-hp;float len=min(length(d),uRes.x*.35);
vec2 dir=length(d)>.001?normalize(d):vec2(1.,0.);vec2 sd=vec2(-dir.y,dir.x);
float w=uPx*(.55+aS*.9),al=aC.x*len+(aC.x*2.-1.)*w;
vec2 pp=hp+dir*al+sd*aC.y*w;
vS=al;vV=aC.y*w;vL=len;vW=w;vS2=(.4+.6*aS)*smoothstep(0.,6.,dep)*(1.-smoothstep(uBox*.33,uBox*.5,dep));
gl_Position=vec4(pp/(uRes*.5)*h.w,h.z,h.w);}`,
fragmentShader:`varying float vS,vV,vL,vW,vS2;uniform float uA;
void main(){float ds=clamp(vS,0.,vL);float dist=length(vec2(vS-ds,vV));float a=smoothstep(vW,0.,dist);
float hd=1.-.65*clamp(vS/max(vL,1.),0.,1.);float k=a*hd*vS2*uA;gl_FragColor=vec4(vec3(.74,.84,1.)*k,k);}`,
transparent:true,depthTest:false,depthWrite:false,blending:THREE.AdditiveBlending});
const dust=new THREE.Mesh(dg,dustMat);dust.frustumCulled=false;dust.renderOrder=2;dust.visible=false;scene.add(dust);

const v1=new THREE.Vector3(),v2=new THREE.Vector3(),sz=new THREE.Vector2();

function setQuality(n){q=n;
dg.setDrawRange(0,(n>1?NS:Math.floor(NS*.4))*6);cloudMat.uniforms.uL.value=n>1?3:2;
if(n<1){dust.visible=false;clouds.visible=false;put(glow,'gv','visibility','hidden');put(fl,'fv','visibility','hidden')}}
setQuality(2);

function update(s){
if(q<1)return;
const W=renderer.domElement.clientWidth,H=renderer.domElement.clientHeight,alt=s.alt;
/* warp: kamera hızı (scroll + fare + iniş) → çizgi uzaması; hız düşünce yumuşakça eski haline döner */
const spd=s.vel.length(),wt=cl(spd/60);warp+=(wt-warp)*(1-Math.exp(-s.dt*(wt>warp?8:2.4)));
const du=ss(.45,.65,alt),da=(.3+.7*warp)*du;
dust.visible=da>.004;
if(dust.visible){const u=dustMat.uniforms;renderer.getDrawingBufferSize(sz);u.uRes.value.copy(sz);u.uPx.value=renderer.getPixelRatio();
u.uCam.value.copy(camera.position);u.uVel.value.copy(s.vel);u.uStr.value=warp*.22;u.uA.value=da;u.uPar.value.set(s.mx*3,-s.my*3)}
/* bulut katmanı: giriş = geçiş (fly-through), hedef irtifada tam örtü */
const wc=s.wCloud;clouds.visible=wc>.003;
if(clouds.visible){const u=cloudMat.uniforms,z=cl((api.cfg.CLOUD_ENTRY-alt)/(api.cfg.CLOUD_ENTRY-api.cfg.HOVER));
u.uT.value=s.T;u.uAsp.value=W/Math.max(H,1);u.uZ.value=z;u.uCov.value=ss(.0,1,z)*wc;u.uM.value.set(s.mx,s.my);
/* örtü yoğunluğu wc ile birlikte yükselir; wc düşünce (yükselişte) en önce söner */}
/* re-entry parlaması: ekran kenarları, iniş ilerledikçe artar, hedef irtifada söner */
const g=s.wGlow,gO=g*(.82+.18*Math.sin(s.T*17+Math.sin(s.T*3.1)*2));
put(glow,'go','opacity',String(+gO.toFixed(3)));put(glow,'gv','visibility',g>.003?'visible':'hidden');
if(g>.003)put(glow,'gt','transform','scale('+(1+.015*Math.sin(s.T*9)).toFixed(4)+')');
/* lens flare (yalnızca Proje & Kod): güneşin ekran konumu, kamera açısına göre yumuşakça belirir */
let fo=0;
if(s.wFlare>.003){camera.getWorldDirection(v1);const cA=v1.dot(s.sun),vis=ss(-.2,.35,cA);
v2.copy(camera.position).addScaledVector(s.sun,800).project(camera);
const nx=cl(v2.x,-.92,.92),ny=cl(v2.y,-.88,.88),off=Math.hypot(v2.x-nx,v2.y-ny),px=(nx*.5+.5)*W-s.mx*30,py=(1-(ny*.5+.5))*H-s.my*20;
fo=s.wFlare*vis/(1+off*.6);
if(fo>.003){const cx=W/2,cy=H/2,K=[0,0,.55,1.1,1.8],S=[1,1,.7,1.1,.5];
fe.forEach((e,i)=>{const k=K[i],x=i<2?px:cx+(px-cx)*-k,y=i<2?py:cy+(py-cy)*-k;put(e,'f'+i,'transform','translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+S[i]+')')})}}
put(fl,'fo','opacity',String(+fo.toFixed(3)));put(fl,'fv','visibility',fo>.003?'visible':'hidden')}

return{update,setQuality}}
