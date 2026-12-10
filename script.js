/* dunya-build-7 */
/* ===== İRTİFA (altitude) EŞİKLERİ ===== Tüm efektler tek bir irtifa değerine (ALT, 0-1) bağlıdır:
   1 = odak konumundaki yükseklik (iniş başlangıcı), 0 = yüzey. Efektlerin giriş/çıkış anları yalnızca buradan ayarlanır. */
const ALT_CFG={
HOVER:.12,            // hedef irtifa: kamera zemine tam inmeden burada asılı kalır
CLOUD_ENTRY:.3,       // bulut katmanına giriş
REENTRY_START:.55,    // re-entry (atmosfer girişi) parlaması başlangıcı
DARK_START:.5,        // Proje & Kod inişinde güneşin karanlık tarafa kayması başlar
FLARE_START:.26,      // lens flare belirmeye başlar (yalnızca Proje & Kod)
KM_TOP:420,KM_HOVER:15, // HUD mesafe sayacının uç değerleri (km)
LOCK_HOLD:.9,         // Target Lock (odak) aşamasının süresi, sn
HOVER_HOLD:.9,        // hedef irtifada asılı kalma süresi, sn (sayfa açılmadan önce)
MAX_DPR:1.75,         // devicePixelRatio üst sınırı
FPS_MIN:45            // bunun altında masaüstü efektleri kademeli azalır
};
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
/* Kurulum bildirimi: Chrome'un beforeinstallprompt olayını yakalar, kendi çubuğumuzu gösterir */
(()=>{
const KEY='ma_install_dismissed',WAIT=7*864e5;let ev=null,el=null;
const std=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const off=()=>{try{return Date.now()-(+localStorage.getItem(KEY)||0)<WAIT}catch(e){return false}};
const mute=()=>{try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}};
const hide=()=>{if(!el)return;const e=el;el=null;e.classList.remove('on');setTimeout(()=>e.remove(),450)};
const show=()=>{if(el||!ev||std()||off())return;
el=document.createElement('div');el.id='inst';el.setAttribute('role','dialog');el.setAttribute('aria-label','Uygulamayı yükle');
el.innerHTML='<img src="icon-192.png" alt="" width="40" height="40"><div class="t"><b>MA - Portföy</b><span>Ana ekrana ekle</span></div><button class="y" type="button">Yükle</button><button class="x" type="button" aria-label="Kapat">\u2715</button>';
document.body.appendChild(el);requestAnimationFrame(()=>requestAnimationFrame(()=>{if(el)el.classList.add('on')}));
el.querySelector('.y').onclick=async()=>{const p=ev;ev=null;hide();try{p.prompt();const r=await p.userChoice;if(r&&r.outcome==='dismissed')mute()}catch(e){}};
el.querySelector('.x').onclick=()=>{mute();hide()}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;setTimeout(show,2500)});
addEventListener('appinstalled',()=>{ev=null;hide()});
})();

/* E-posta adresini kopyala + demo bağlantısı geri bildirimi (ana sahneden bağımsız, düz metin modunda da çalışır) */
(()=>{
let lv=null;
const say=t=>{if(!lv){lv=document.createElement('div');lv.className='sr';lv.setAttribute('role','status');lv.setAttribute('aria-live','polite');document.body.appendChild(lv)}lv.textContent='';setTimeout(()=>{lv.textContent=t},60)};
const copy=async s=>{
try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(s);return true}}catch(e){}
try{const t=document.createElement('textarea');t.value=s;t.setAttribute('readonly','');t.setAttribute('aria-hidden','true');t.style.cssText='position:fixed;left:0;top:0;opacity:0;pointer-events:none';document.body.appendChild(t);t.select();t.setSelectionRange(0,s.length);const ok=document.execCommand('copy');t.remove();return ok}catch(e){return false}};
addEventListener('click',async e=>{
const tg=e.target;if(!tg||!tg.closest)return;
const cb=tg.closest('[data-copy]');
if(cb){const ok=await copy(cb.dataset.copy);
if(cb.dataset.lbl===undefined)cb.dataset.lbl=cb.textContent;
clearTimeout(cb._t);cb.textContent=ok?'Kopyalandı':'Kopyalanamadı';cb.classList.toggle('ok',ok);
say(ok?'E-posta adresi kopyalandı':'Kopyalanamadı, adresi elle seçip kopyalayabilirsin');
try{cb.focus({preventScroll:true})}catch(_){}
cb._t=setTimeout(()=>{cb.textContent=cb.dataset.lbl;cb.classList.remove('ok')},2000);return}
const da=tg.closest('a[data-demo]');
if(da){const nt=da.parentNode.querySelector('.nt');if(!nt)return;
if(nt.dataset.lbl===undefined)nt.dataset.lbl=nt.textContent;
clearTimeout(nt._t);nt.textContent='Demo uyanıyor, yeni sekmede açılıyor…';nt.classList.add('wk');
nt._t=setTimeout(()=>{nt.textContent=nt.dataset.lbl;nt.classList.remove('wk')},6000)}
});
})();

(()=>{
const MOB=matchMedia('(pointer:coarse)').matches||innerWidth<700;
const RM=(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)||0;
const P=[
{k:'HAKKIMDA',t:'CV & Profil',s:'Eğitim · Deneyim · Teknolojiler',c:'#ffb347',ic:0,dv:0,cta:'Profili görüntüle'},
{k:'CANLI DEMO',t:'Çalışan Projeler',s:'Canlı demolar ve proje detayları',c:'#7dd3fc',ic:1,dv:1,live:1,cta:'Projeleri incele'},
{k:'AÇIK KAYNAK',t:'Projeler & Kod',s:'Projeler ve kaynak depolar',c:'#86efac',ic:2,dv:2,cta:'Depoları görüntüle'}];
const $=id=>document.getElementById(id);
const ADDR='aydemirmuhammetali5@gmail.com',M='mailto:'+ADDR+'?subject='+encodeURIComponent('Portföy sitesi üzerinden iletişim'),GH='https://github.com/muhammetalia124-ops',HUB='https://integrationhub-y0m3.onrender.com',DB=GH+'/DailyBudget',DBL='https://dailybudget-teon.onrender.com',LP=GH+'/landing-page-tanitim';
const A_=(h,t)=>`<a class="b" href="${h.replace(/&/g,'&amp;')}" target="_blank" rel="noopener">${t}</a>`;
const EM=t=>`<a class="b" href="${M}">${t}</a><button class="b cp" type="button" data-copy="${ADDR}" aria-label="E-posta adresini kopyala">Kopyala</button>`;
const DM=(h,t)=>`<span class="dm"><a class="b" href="${h}" target="_blank" rel="noopener" data-demo>${t}</a><span class="nt" role="status">İlk açılışta demo uyanması ~60 sn sürebilir.</span></span>`;
const ES=x=>String(x).replace(/&/g,'&amp;');
const GO=(g,t)=>`<button class="b" data-go="${g}">${t}</button>`;
const tg=l=>l.map(x=>`<span class="tg">${x}</span>`).join('');
const cd=(n,t,d)=>`<div class="cd"><small>${n}</small><h3>${t}</h3><p>${d}</p></div>`;
const gp=(n,t,l)=>`<div class="cd"><small>${n}</small><h3>${t}</h3>${tg(l)}</div>`;
const li=(a,b)=>`<li><b>${a}:</b> ${b}</li>`;
const PG=[
`<small class="ey">YAZILIM GELİŞTİRİCİ · BACKEND &amp; WEB</small><h2>Merhaba, ben Muhammet Ali.</h2><p class="ld">Fikirleri çalışan ürünlere dönüştürmeyi seven bir yazılım geliştiriciyim.</p><p>Web geliştirme, API’ler ve yeni şeyler öğrenmek üzerine çalışıyorum. Şu anda Efor.ai’de staj yapıyor, her gün daha iyisini üretmeye odaklanıyorum.</p><p>${tg(['⌘ Öğrenerek geliştiriyorum','⌖ Türkiye','&lt;developer /&gt;','{"curious": true}'])}</p><p class="m">BUILDING THINGS ONE LINE AT A TIME</p>
<small class="ey">KISACA BEN</small><h2>Merakla başlar,<br>üreterek devam eder.</h2><p>Yazılım dünyasında sağlam temeller atıyor; öğrendiklerimi gerçek projelerle pekiştiriyorum.</p>
<div class="g">${cd('01 / EĞİTİM','Bilgisayar Programcılığı','Pamukkale Üniversitesi<br>Çivril Atasay Kamer Meslek Yüksekokulu')}${cd('02 / DENEYİM','Gerçek dünyada öğrenme','Efor.ai’de staj yapıyor, yazılım geliştirme süreçlerinde deneyim kazanıyor.')}${cd('03 / DENGE','Üret, hareket et, tekrarla','Yazılım geliştirmenin yanında calisthenics ile disiplinimi ve odağımı besliyorum.')}</div>
<small class="ey">ARAÇ KUTUM</small><h2>Her gün biraz<br>daha fazlası.</h2><p>Projelerimde kullandığım ve geliştirmeye devam ettiğim teknolojiler.</p>
<div class="g">${gp('01','Frontend',['HTML','CSS','JavaScript','Three.js','GSAP','Lenis','Chart.js'])}${gp('02','Backend',['C#','.NET','ASP.NET Core Web API','JWT','BCrypt','Entity Framework Core'])}${gp('03','Veri &amp; araçlar',['PostgreSQL','SQL','REST','Layered Architecture','Onion Architecture','Vercel','Render'])}</div>
<div class="row">${EM(ADDR)}${A_(GH,'GitHub ↗')}${GO('h','← Ana sayfaya dön')}</div>`,
`<small class="ey">SEÇİLİ İŞLER</small><h2>Fikirden<br>uygulamaya.</h2>
<div class="cd"><small>BACKEND · WEB API</small><h3>Integration Hub</h3><p class="ld">Monolitik REST API</p><p>${tg(['C#','ASP.NET Core Web API','JWT','PostgreSQL','Entity Framework Core','Layered Architecture'])}</p><div class="row" style="justify-content:flex-start">${DM(HUB,'Canlı demoyu aç ↗')}${GO(2,'Projeleri incele →')}</div></div>
<div class="cd"><small>FULL-STACK · KİŞİSEL FİNANS</small><h3>DailyBudget</h3><p class="ld">Kişisel bütçe takip uygulaması</p><p>${tg(['C#','.NET 10','ASP.NET Core Web API','PostgreSQL','JWT','Chart.js','Onion Architecture'])}</p><div class="row" style="justify-content:flex-start">${DM(DBL,'Canlı demoyu aç ↗')}${GO(2,'Projeleri incele →')}</div></div>
<div class="row">${GO('h','← Ana sayfaya dön')}</div>`,
`<small class="ey">PROJELER VE KAYNAK DEPOLAR</small><h2>Projeler &amp; Kod:<br>üzerinde çalıştıklarım.</h2><p>Her proje yeni bir şey öğrenmek ve öğrendiklerimi çalışan bir ürüne dönüştürmek için bir fırsat.</p><p class="m">03 PROJE · KAYNAK KODLARI AÇIK</p>
<div class="cd"><small>01 · BACKEND / FULL-STACK</small><h3>IntegrationHub — Monolitik REST API</h3><p>Döviz kurları, altın fiyatları, hava durumu ve namaz vakitleri gibi farklı dış kaynaklardan gelen verileri tek bir merkezde toplayan monolitik bir web uygulaması. C# ile geliştirilmiş; JWT ile oturum doğrulama, çok katmanlı önbellekleme ve yedek kaynak mekanizması sunar.</p><p>${tg(['C#','.NET 8','ASP.NET Core Web API','JWT','BCrypt','Entity Framework Core','PostgreSQL','Docker','Layered Architecture'])}</p>
<details><summary>Detaylı açıklamayı gör ▾</summary><p>IntegrationHub, farklı dış kaynaklardan (döviz kurları, altın fiyatları, hava durumu, namaz vakitleri ve ters coğrafi kodlama) alınan verileri tek bir merkezde toplayan, .NET 8 tabanlı bir web uygulamasıdır. Proje; çok katmanlı önbellekleme, yedek kaynak (fallback) mekanizması, yönetici veri yönetimi ve kullanıcı işlem geçmişi ile uçtan uca bir deneyim sunar.</p>
<h3>Uygulamanın Sunduğu Temel Özellikler</h3><ul>${li('Döviz','Türkiye Cumhuriyet Merkez Bankası (TCMB) üzerinden günlük kurları çeker ve TL karşılığı dönüşüm yapar.')}${li('Altın','Altın fiyatlarını tek kaynak olarak Truncgil Finans’tan alır.')}${li('Hava Durumu','Open-Meteo Geocoding ve Forecast servislerini kullanır; yanıt alınamazsa wttr.in yedek servisine geçer.')}${li('Namaz Vakitleri','Diyanet verileri üzerinden il ve ilçe bazında günlük vakitleri sunar.')}${li('Konum Çözümleme','Tarayıcı koordinatlarını önce BigDataCloud, olmazsa OpenStreetMap Nominatim üzerinden il ve ilçe bilgisine dönüştürür.')}${li('Kullanıcı Hesapları ve İşlem Geçmişi','BCrypt ile şifreleme ve JWT tabanlı oturum yönetimi sayesinde her kullanıcı yaptığı hesaplamaları kişisel geçmişinde görüntüleyebilir; tekrarlı kayıt oluşturmayan (idempotent) yapı sayesinde geçmiş dilediği zaman temizlenebilir.')}${li('Yönetici Paneli ve Veri Ezme (Admin Override)','Yöneticiler kullanıcı hesaplarını yönetebilir, şifre sıfırlayabilir ve ortak veri arşivindeki kayıtları ekleyip güncelleyebilir veya silebilir. Yönetici tarafından düzenlenen günlük kayıtlar dış API güncellemeleriyle ezilmez ve o günkü hesaplamalarda öncelikli kullanılır.')}</ul>
<h3>Teknik Altyapı ve Mimari Yapı</h3><ul>${li('Katmanlı Mimari','Proje, sorumlulukların ayrılması ilkesine göre Domain, Infrastructure ve Web katmanlarına ayrılmıştır. Domain hiçbir katmana bağımlı değildir (EF Core/Npgsql paketi içermez); yalnızca entity, DTO, arayüz ve iş kurallarını barındırır. Infrastructure, dış dünya entegrasyonları ile EF Core, repository ve cache sorumluluğunu üstlenir.')}${li('Modüler Entegrasyon Mimarisi','<code>IIntegrationService</code> arayüzünü uygulayan tüm servisler reflection ile otomatik olarak sisteme kaydedilir ve dinamik form metadata’sı üretir.')}${li('Çok Katmanlı Önbellek ve Günlük Arşiv','Dış API çağrılarını azaltmak ve eşzamanlı isteklerde (cache stampede) dış servisleri korumak için <code>SemaphoreSlim</code> kilitli veritabanı önbelleği kullanılır. Çekilen günlük veriler otomatik olarak ortak veri arşivine (SharedApiData) kaydedilir.')}${li('PostgreSQL ve Dağıtım','Veriler PostgreSQL üzerinde şema bazlı (Auth, Activity, Cache) ayrıştırılmış bir yapıda tutulur. Docker konteyner teknolojisiyle paketlenen uygulama bulut ortamında yayınlanır; açılışta DatabaseInitializer migration’ları uygular ve yönetici yoksa ilk yönetici hesabını oluşturur.')}</ul></details>
<div class="row" style="justify-content:flex-start">${A_(GH+'/integrationHub','Kaynak kodu ↗')}</div></div>
<div class="cd"><small>02 · BACKEND / FULL-STACK</small><h3>DailyBudget — Kişisel Bütçe Takibi</h3><p>Gelir ve giderlerini kategorilere göre kaydedip aylık özetleri grafiklerle görebildiğin, altın ve döviz birikimini de takip eden bütçe uygulaması. C# / ASP.NET Core ile geliştirilmiş; JWT ile oturum yönetimi, e-posta doğrulama ve yönetici paneli sunar.</p><p>${tg(['C#','.NET 10','ASP.NET Core Web API','Entity Framework Core','PostgreSQL','JWT','BCrypt','Chart.js','Onion Architecture'])}</p>
<details><summary>Detaylı açıklamayı gör ▾</summary><p>DailyBudget; kullanıcıların gelir-gider işlemlerini, kategorilerini ve birikimlerini tek yerden yönetmesini sağlayan, arayüzü aynı projeden sunulan bir web uygulamasıdır.</p>
<h3>Uygulamanın Sunduğu Temel Özellikler</h3><ul>${li('Gelir &amp; Gider Takibi','İşlemler kategorilere ayrılır; aylık özet ve grafikler Chart.js ile gösterilir.')}${li('Altın ve Döviz Birikimi','Güncel döviz kuru ve altın fiyatı çekilir; API yanıt vermezse son başarılı değer önbellekten kullanılır.')}${li('Misafir Modu','Örnek verilerle salt okunur deneme sunar; kısıtlama sunucu tarafında uygulanır.')}${li('Hesap Güvenliği','E-posta doğrulama, şifre sıfırlama ve 3 hatalı girişte 15 dakikalık hesap kilidi bulunur.')}${li('Yönetici Paneli','Yöneticiler hesapları ve şablon kategorileri yönetebilir; kullanıcıların bütçe verilerine erişemez.')}</ul>
<h3>Teknik Altyapı ve Mimari Yapı</h3><ul>${li('Onion Mimarisi','Proje Domain, Application, Infrastructure ve Api katmanlarına ayrılmıştır; bağımlılıklar dıştan içe doğru akar.')}${li('Kimlik Doğrulama','JWT ve refresh token kullanılır, şifreler BCrypt ile saklanır. Her kullanıcının verisi birbirinden izole edilir.')}${li('Veritabanı ve E-posta','PostgreSQL üzerinde EF Core ile çalışır; tablolar ve başlangıç verisi açılışta otomatik oluşturulur. E-postalar Brevo HTTP API ile gönderilir.')}</ul></details>
<div class="row" style="justify-content:flex-start">${A_(DB,'Kaynak kodu ↗')}</div></div>
<div class="cd"><small>03 · FRONTEND / WEB</small><h3>Kişisel Portföy Sitesi</h3><p>Kişisel bilgilerimi, kullandığım teknolojileri ve projelerimi tanıtan; kaydırdıkça kameranın uzaydan Dünya’ya yaklaştığı 3D ve etkileşimli bir portföy sitesi.</p><p>${tg(['HTML','CSS','JavaScript','Three.js','GSAP','Lenis','PWA','Vercel'])}</p>
<details><summary>Detaylı açıklamayı gör ▾</summary><ul>${li('3D Dünya','Kıtaları, okyanusları, bulutları ve atmosferiyle tarayıcıda gerçek zamanlı çizilen dönen bir Dünya.')}${li('Kaydırmaya Bağlı Animasyon','Kaydırdıkça kamera Dünya’nın çevresinde hareket eder ve üç kutucuğun (Hakkımda, Canlı Demo, Kaynak Kod) yanından geçer.')}${li('Etkileşim','Üzerine gelince kutucuklar büyür; tıklayınca kamera yüzeye yaklaşır ve sayfa açılır. Geri butonu spiral bir animasyonla uzaya döndürür.')}${li('Mobil Uyum ve PWA','Mobil uyumludur ve uygulama olarak yüklenebilir.')}</ul></details>
<div class="row" style="justify-content:flex-start">${A_(LP,'Kaynak kodu ↗')}</div></div>
<div class="row">${A_(GH,'GitHub profilimi aç ↗')}${GO('h','← Ana sayfaya dön')}</div>`];
$('nav').innerHTML=P.map((p,i)=>`<button data-go="${i}">${ES(p.t)}</button>`).join('')+A_(HUB,'Integration Hub canlı demo (ilk açılışta ~60 sn sürebilir)')+A_(DBL,'DailyBudget canlı demo (ilk açılışta ~60 sn sürebilir)')+A_(GH,'GitHub')+EM('E-posta');
if(!window.THREE||!window.gsap){document.body.className='nogl';$('pc').innerHTML=PG.join('<hr>');return}
const cv=$('c');let R;
try{R=new THREE.WebGLRenderer({canvas:cv,powerPreference:'high-performance'})}catch(e){document.body.className='nogl';$('pc').innerHTML=PG.join('<hr>');return}
const DPR=window.devicePixelRatio||1,PR=MOB||RM?1:Math.min(DPR,ALT_CFG.MAX_DPR);
let asp=1;
let bounds={left:0,top:0,width:0,height:0};
const rs=()=>{if(!cv.clientWidth||!cv.clientHeight)return;R.setPixelRatio(PR);R.setSize(cv.clientWidth,cv.clientHeight,false);asp=cv.clientWidth/cv.clientHeight;const r=cv.getBoundingClientRect();bounds={left:r.left,top:r.top,width:r.width,height:r.height}};rs();
const referenceHeight=Math.max(cv.clientHeight,1);
/* Performans: resize sırasında ardışık rs() çağrılarını tek kareye indir (layout thrash engellenir) */
let rzT=0;
const oRz=()=>{rzT=0;rs()};
addEventListener('resize',()=>{if(!rzT)rzT=requestAnimationFrame(oRz)},{passive:true});

/*EARTH-BEGIN*/
/* ===== Dünya: harita üretimi (JS, tek seferlik) + shader ===== */
const EARTH_SEA=128;
function makeEarth(W,H){
/* 3B değer gürültüsü (küre üzerinde dikişsiz) */
const PT=new Uint8Array(512),RV=new Float32Array(256);let sd=1337;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
for(let i=0;i<256;i++){PT[i]=i;RV[i]=rnd()}for(let i=255;i>0;i--){const j=(rnd()*(i+1))|0,t=PT[i];PT[i]=PT[j];PT[j]=t}for(let i=0;i<256;i++)PT[i+256]=PT[i];
const sm=t=>t*t*(3-2*t);
const n3=(x,y,z)=>{const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=sm(x-xi),yf=sm(y-yi),zf=sm(z-zi),X=xi&255,Y=yi&255,Z=zi&255;
const a=PT[X]+Y,b=PT[X+1]+Y,aa=PT[a]+Z,ab=PT[a+1]+Z,ba=PT[b]+Z,bb=PT[b+1]+Z;
const v=i=>RV[PT[i]];
const x0=v(aa)+(v(ba)-v(aa))*xf,x1=v(ab)+(v(bb)-v(ab))*xf,x2=v(aa+1)+(v(ba+1)-v(aa+1))*xf,x3=v(ab+1)+(v(bb+1)-v(ab+1))*xf;
const y0=x0+(x1-x0)*yf,y1=x2+(x3-x2)*yf;return y0+(y1-y0)*zf};
const fbm=(x,y,z,o)=>{let s=0,a=.5,f=1,w=0;for(let i=0;i<o;i++){s+=a*n3(x*f+i*7.3,y*f+i*3.1,z*f+i*5.7);w+=a;a*=.5;f*=2.02}return s/w};
const rdg=(x,y,z,o)=>{let s=0,a=.5,f=1,w=0;for(let i=0;i<o;i++){const v=1-Math.abs(n3(x*f+i*2.3,y*f+i*8.1,z*f+i*4.9)*2-1);s+=a*v*v;w+=a;a*=.5;f*=2.1}return s/w};
const N=W*H,raw=new Float32Array(N),mo=new Float32Array(N),mt=new Float32Array(N),lt=new Float32Array(H);
const sx=new Float32Array(W),sz=new Float32Array(W);
for(let i=0;i<W;i++){const lo=((i+.5)/W-.5)*Math.PI*2;sx[i]=Math.cos(lo);sz[i]=Math.sin(lo)}
let mn=9,mx=-9;
for(let j=0;j<H;j++){const la=((j+.5)/H-.5)*Math.PI,cy=Math.sin(la),cr=Math.cos(la);lt[j]=la;
for(let i=0;i<W;i++){const x=cr*sx[i],y=cy,z=cr*sz[i],k=j*W+i;
const wx=fbm(x*1.3+9,y*1.3,z*1.3,3)-.5,wy=fbm(x*1.3,y*1.3+4,z*1.3,3)-.5,wz=fbm(x*1.3,y*1.3,z*1.3+8,3)-.5;
const c=fbm(x*1.15+wx*.9,y*1.15+wy*.9,z*1.15+wz*.9,6);
const r=rdg(x*3.1+wx,y*3.1+wy,z*3.1+wz,5);
const v=c*.82+r*.16-Math.abs(y)*.04;raw[k]=v;if(v<mn)mn=v;if(v>mx)mx=v;
mo[k]=fbm(x*2.3+31,y*2.3+17,z*2.3+5,5);mt[k]=fbm(x*7+3,y*7+9,z*7+1,4)}}
/* kara oranı ≈ %31 olacak şekilde deniz seviyesi */
const sp=[];for(let k=0;k<N;k+=11)sp.push(raw[k]);sp.sort((a,b)=>a-b);const sea=sp[(sp.length*.69)|0];
const lv=[];for(let k=0;k<N;k+=7)if(raw[k]>sea)lv.push(raw[k]);lv.sort((a,b)=>a-b);const q98=lv[(lv.length*.97)|0];
const hgt=new Float32Array(N),A8=new Uint8Array(N);
for(let k=0;k<N;k++){const v=raw[k];hgt[k]=v<sea?-(1-(v-mn)/(sea-mn)):Math.min(1.3,(v-sea)/(q98-sea));
const hv=hgt[k];A8[k]=Math.max(0,Math.min(255,hv<0?Math.round(EARTH_SEA*(1+hv)):Math.round(EARTH_SEA+127*Math.pow(hv,.8))))}
const D=new Uint8Array(N*4),NM=new Uint8Array(N*4);
const mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const st=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const C={deep:[.008,.035,.12],mid:[.02,.12,.3],shal:[.06,.36,.5],sand:[.62,.52,.33],des:[.6,.42,.24],sav:[.34,.36,.12],for:[.05,.2,.05],jun:[.02,.13,.04],taig:[.06,.17,.11],tund:[.42,.45,.38],rock:[.36,.33,.3],snow:[.93,.95,.98],ice:[.84,.9,.96]};
for(let j=0;j<H;j++){const la=lt[j],al=Math.abs(la)/(Math.PI/2),deg=al*90;
for(let i=0;i<W;i++){const k=j*W+i,hv=hgt[k];let c;
const ice=st(.74,.84,al+(mt[k]-.5)*.2);
if(hv<0){const d=-hv;c=mixc(C.shal,C.mid,st(.03,.2,d));c=mixc(c,C.deep,st(.28,.7,d));c=mixc(c,C.ice,ice*.95)}
else{const e=Math.pow(hv,.8);const m=(mo[k]-.5)*2.4+.55-.2*Math.exp(-Math.pow((deg-25)/7,2))+.22*Math.exp(-Math.pow(deg/11,2));
c=mixc(C.des,C.sav,st(.16,.34,m));c=mixc(c,C.for,st(.36,.56,m));c=mixc(c,C.jun,st(.64,.82,m)*(1-st(.12,.35,al)));
c=mixc(c,C.taig,st(.5,.68,al));c=mixc(c,C.tund,st(.66,.78,al));
c=mixc(c,C.sand,(1-st(.0,.035,e))*.85);c=mixc(c,C.rock,st(.42,.7,e));c=mixc(c,C.snow,st(.7,.92,e+al*.25));c=mixc(c,C.ice,ice)}
const o=k*4;D[o]=Math.max(0,Math.min(255,c[0]*255));D[o+1]=Math.max(0,Math.min(255,c[1]*255));D[o+2]=Math.max(0,Math.min(255,c[2]*255));D[o+3]=A8[k];
/* eğim (doğu / kuzey) — 8 bit yükseklik yerine ondalıklı değerden */
const ip=(i+1)%W,im=(i+W-1)%W,jp=Math.min(j+1,H-1),jm=Math.max(j-1,0);
const f=v=>v<0?v*.02:v*.9;
const gx=(f(hgt[j*W+ip])-f(hgt[j*W+im]))/Math.max(.2,Math.cos(la)),gy=(f(hgt[jp*W+i])-f(hgt[jm*W+i]));
NM[o]=Math.max(0,Math.min(255,128+gx*1400));NM[o+1]=Math.max(0,Math.min(255,128+gy*1400));NM[o+2]=0;NM[o+3]=255}}
/* örnekleme + hedef adayları */
const at=(x,y,z)=>{const la=Math.asin(Math.max(-1,Math.min(1,y))),lo=Math.atan2(z,x);let i=Math.floor((lo/(Math.PI*2)+.5)*W)%W;if(i<0)i+=W;const j=Math.max(0,Math.min(H-1,Math.floor((la/Math.PI+.5)*H)));return A8[j*W+i]};
const gr=(x,y,z)=>{const la=Math.asin(Math.max(-1,Math.min(1,y))),lo=Math.atan2(z,x);let i=Math.floor((lo/(Math.PI*2)+.5)*W)%W;if(i<0)i+=W;const j=Math.max(0,Math.min(H-1,Math.floor((la/Math.PI+.5)*H)));const o=(j*W+i)*4;return D[o+1]>D[o]*1.12&&D[o+1]>D[o+2]*1.3};
const ring=(x,y,z,ang,fn)=>{
let ux=-z,uy=0,uz=x;let ul=Math.hypot(ux,uy,uz);if(ul<1e-3){ux=1;uy=0;uz=0;ul=1}ux/=ul;uy/=ul;uz/=ul;
const vx=y*uz-z*uy,vy=z*ux-x*uz,vz=x*uy-y*ux,ca=Math.cos(ang),sa=Math.sin(ang);
for(let q=0;q<8;q++){const t=q*Math.PI/4,dx=ux*Math.cos(t)+vx*Math.sin(t),dy=uy*Math.cos(t)+vy*Math.sin(t),dz=uz*Math.cos(t)+vz*Math.sin(t);
if(!fn(at(x*ca+dx*sa,y*ca+dy*sa,z*ca+dz*sa)))return false}return true};
const oc=[],ld=[],NP=3600,ga=Math.PI*(3-Math.sqrt(5));
for(let q=0;q<NP;q++){const y=1-2*(q+.5)/NP,r=Math.sqrt(1-y*y),t=q*ga,x=r*Math.cos(t),z=r*Math.sin(t);
if(Math.abs(y)>.82)continue;const a=at(x,y,z);
if(a<EARTH_SEA-40&&[.05,.1,.15].every(g=>ring(x,y,z,g,v=>v<EARTH_SEA-14)))oc.push([x,y,z]);
if(Math.abs(y)<.74&&gr(x,y,z)&&a>EARTH_SEA+8&&a<EARTH_SEA+80&&[.03,.06,.09].every(g=>ring(x,y,z,g,v=>v>EARTH_SEA+3&&v<EARTH_SEA+100)))ld.push([x,y,z])}
return{W,H,color:D,slope:NM,ocean:oc,land:ld}}

const EARTH_FS=`varying vec2 vUv;uniform vec3 uCam,uSun;uniform mat3 uRot,uER;uniform float uT,uAsp,uTan,uPix,uRS,uDv,uFd,uSkA;uniform sampler2D uMap,uNm,uSt;
const float PI=3.14159265;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(mix(h31(i),h31(i+vec3(1.,0.,0.)),f.x),mix(h31(i+vec3(0.,1.,0.)),h31(i+vec3(1.,1.,0.)),f.x),f.y),
mix(mix(h31(i+vec3(0.,0.,1.)),h31(i+vec3(1.,0.,1.)),f.x),mix(h31(i+vec3(0.,1.,1.)),h31(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
float fb5(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.07+vec3(1.7,9.2,3.1);a*=.5;}return s;}
float fb3(vec3 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*n3(p);p=p*2.07+vec3(1.7,9.2,3.1);a*=.5;}return s;}
float detail(vec3 m,float pw){float s=0.,a=.5,f=360.;
for(int i=0;i<7;i++){float fd=1.-smoothstep(.22,.7,f*pw);if(fd<=0.)break;s+=a*fd*(n3(m*f)-.5);a*=.52;f*=2.1;}return s;}
/* space background: photo cube map atlas (3x2 faces, equiangular) */
vec3 sky(vec3 d){
vec3 a=abs(d);vec2 q;float f;
if(a.x>=a.y&&a.x>=a.z){q=d.yz/a.x;f=d.x>0.?0.:1.;}
else if(a.y>=a.z){q=d.xz/a.y;f=d.y>0.?2.:3.;}
else{q=d.xy/a.z;f=d.z>0.?4.:5.;}
vec2 uv=clamp(atan(q)*.63661977+.5,.0015,.9985);
vec3 s=texture2D(uSt,(vec2(mod(f,3.),floor(f/3.))+uv)*vec2(.33333333,.5)).rgb;
return s*s*2.6*uSkA;}
void main(){
vec3 rd=normalize(uRot*vec3(vUv.x*uAsp*uTan,vUv.y*uTan,-1.)),ro=uCam,sun=uSun;
float RS=uRS,RA=RS*1.075,RC=RS*1.017,r0=length(ro);
float tc=dot(-ro,rd),b2=dot(ro,ro)-tc*tc;
float dd=RS*RS-b2,th=-1.;if(dd>0.&&tc>0.)th=tc-sqrt(dd);
vec3 col=vec3(0.);
vec3 atmC=vec3(.26,.5,1.);
if(th>0.){
vec3 p=ro+rd*th,n=p/RS,m=uER*n;
float la=asin(clamp(m.y,-1.,1.)),lo=atan(m.z,m.x);
vec2 uv=vec2(lo/(2.*PI)+.5,la/PI+.5);
uv+=(vec2(n3(m*70.),n3(m*70.+9.))-.5)*.0034;
vec4 T=texture2D(uMap,uv);vec2 sl=(texture2D(uNm,uv).rg-.5)*2.*uDv;
float pw=th*uPix/RS;
float h=T.a;
vec3 east=normalize(cross(vec3(0.,1.,0.),m)+vec3(1e-4,0.,0.)),north=cross(m,east);
float dt=0.;vec3 gm=vec3(0.);
if(pw<.0022){float e=pw*.8+1e-5;dt=detail(m,pw);float dx=detail(normalize(m+east*e),pw),dy=detail(normalize(m+north*e),pw);
gm=(east*(dx-dt)+north*(dy-dt))/e;}
h+=dt*.045;float ocean=1.-smoothstep(.494,.51,h);
vec3 alb=T.rgb*(1.+dt*1.1*(1.-ocean*.8));
vec3 nmL=normalize(m-(east*sl.x+north*sl.y)*(1.-ocean)*.5-gm*.0021*(1.-ocean*.9));
vec3 nw=nmL*uER;
vec3 wv=vec3(0.);
if(ocean>.01&&pw<.0016){vec3 q=m*60.+vec3(uT*.35,0.,uT*.2);float w1=n3(q)-.5;float fd=1.-smoothstep(.0005,.0016,pw);
wv=(east*(n3(q+east*.05)-.5-w1)+north*(n3(q+north*.05+4.)-.5-w1))*fd*.16;}
vec3 nO=normalize(n+wv*uER);
vec3 N=mix(nw,nO,ocean);
float ndl=dot(N,sun),ndn=dot(n,sun);
vec3 cm=m;float ca=uT*.0035,cc=cos(ca),cs=sin(ca);cm=vec3(cc*m.x-cs*m.z,m.y,cs*m.x+cc*m.z);
float cld=0.,csh=0.;
{vec3 cq=cm*4.3;cq+=(vec3(n3(cq*1.7),n3(cq*1.7+5.),n3(cq*1.7+9.))-.5)*.9;
cld=smoothstep(.5,.72,fb5(cq*vec3(1.,1.3,1.)));
vec3 cs2=cm*4.3+vec3(.04,.02,0.);cs2+=(vec3(n3(cs2*1.7),n3(cs2*1.7+5.),n3(cs2*1.7+9.))-.5)*.9;
csh=smoothstep(.5,.72,fb3(cs2*vec3(1.,1.3,1.)));}
float cfade=smoothstep(RC,RC+.7,r0);
float dif=smoothstep(-.08,.55,ndl);
float lit=smoothstep(-.12,.18,ndn);
vec3 sunC=vec3(1.,.96,.88)*1.95;
vec3 land=alb*(sunC*dif*(1.-.55*csh*cfade)+vec3(.012,.02,.045));
vec3 hv=normalize(sun-rd);float fres=.02+.98*pow(1.-max(dot(nO,-rd),0.),5.);
float wsh=(ocean>.01&&pw<.0016)?(n3(m*60.+vec3(uT*.35,0.,uT*.2))-.5)*(1.-smoothstep(.0005,.0016,pw)):0.;
float sg=pow(max(dot(nO,hv),0.),mix(160.,520.,smoothstep(.0005,.004,pw)))*lit;
vec3 skyR=mix(vec3(.05,.12,.3),atmC*.9,pow(1.-max(dot(n,-rd),0.),1.4));
vec3 wat=alb*(1.+wsh*.5)*(sunC*dif*.55*(1.-.5*csh*cfade)+vec3(.006,.012,.03))+skyR*fres*(.35+.65*lit)*.85+vec3(1.,.93,.78)*sg*.6*(1.-cld*.9)*(1.-csh*.5);
vec3 g=mix(land,wat,ocean);
float night=smoothstep(.04,-.2,ndn);
float cn=n3(m*55.)*n3(m*140.+3.)*(.6+.8*n3(m*18.));
float cities=smoothstep(.22,.42,cn)*(1.-ocean)*(1.-smoothstep(.55,.85,abs(m.y)))*(1.-smoothstep(.54,.62,h))*(1.-smoothstep(.55,.9,pw*400.));
g+=vec3(1.,.72,.38)*cities*night*1.3*(1.-cld*cfade*.85);
float cdif=smoothstep(-.12,.6,ndn);
vec3 cC=vec3(.97,.98,1.)*(sunC*.5*cdif+vec3(.02,.03,.06));
cC=mix(cC,cC*vec3(1.,.72,.55),exp(-pow(ndn*5.,2.))*.7);
float cA=cld*.93*cfade;
g=mix(g,cC,cA);
float tA0=max(tc-sqrt(max(RA*RA-b2,0.)),0.);float L=max(th-tA0,0.);
float hz=1.-exp(-L/(RA-RS)*.085);
float sunset=exp(-pow(ndn*4.2,2.));
vec3 hzC=mix(atmC,vec3(1.,.5,.22),sunset*.7)*(.1+.9*smoothstep(-.28,.5,ndn));
float rim=pow(1.-max(dot(n,-rd),0.),3.2);
g=mix(g,hzC*1.1,clamp(hz*1.1,0.,.8))+atmC*rim*.75*smoothstep(-.4,.45,ndn)*(1.+sunset);
col=g;
}else{
col=sky(rd);
}
{
float tcc=max(tc,0.);float bq2=length(ro+rd*tcc);
float hh=clamp((bq2-RS)/(RA-RS),0.,1.);
if(th<0.&&bq2<RA){
vec3 pc=normalize(ro+rd*tcc);float ndn2=dot(pc,sun);
float lt=smoothstep(-.42,.5,ndn2),ss=exp(-pow(ndn2*3.6,2.));
float gl=pow(1.-hh,2.7);
vec3 gC=mix(atmC,vec3(1.,.55,.25),ss*.75);
col+=gC*gl*lt*1.9+atmC*pow(1.-hh,7.)*.65*lt+vec3(1.,.5,.2)*ss*pow(1.-hh,5.)*.28;
}
}
col*=1.-uFd;
col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,1.18);
col=pow(clamp(col,0.,1.),vec3(.86))*(1.-.1*dot(vUv,vUv));
gl_FragColor=vec4(col+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);}`;
/*EARTH-END*/


const VS='varying vec2 vUv;void main(){vUv=position.xy;gl_Position=vec4(position.xy,0.,1.);}';
const RS=6.4,ALT_F=RS*.009;
const EA=makeEarth(1024,512);
/* Arka plan: sky.webp (fotoğraf, 3x2 küp yüzü atlası) yüklenene kadar siyah 1x1 doku; yüklenince yumuşakça belirir */
const skyT=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1,THREE.RGBAFormat,THREE.UnsignedByteType);skyT.needsUpdate=true;
const mkT=d=>{const t=new THREE.DataTexture(d,EA.W,EA.H,THREE.RGBAFormat,THREE.UnsignedByteType);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.minFilter=THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=false;t.needsUpdate=true;return t};
const eM=new THREE.ShaderMaterial({uniforms:{uCam:{value:new THREE.Vector3()},uSun:{value:new THREE.Vector3(.6,.3,.7)},uRot:{value:new THREE.Matrix3()},uER:{value:new THREE.Matrix3()},uT:{value:0},uAsp:{value:1},uTan:{value:.47},uPix:{value:.001},uRS:{value:RS},uDv:{value:.09},uFd:{value:0},uMap:{value:mkT(EA.color)},uNm:{value:mkT(EA.slope)},uSt:{value:skyT},uSkA:{value:0}},vertexShader:VS,fragmentShader:EARTH_FS,depthTest:false,depthWrite:false,extensions:{derivatives:true}});
new THREE.TextureLoader().load('sky.webp',t=>{t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
eM.uniforms.uSt.value=t;skyT.dispose();gsap.to(eM.uniforms.uSkA,{value:1,duration:1.4,ease:'power1.out'})},undefined,()=>{});
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.1,400);
const bh=new THREE.Mesh(new THREE.PlaneGeometry(2,2),eM);bh.frustumCulled=false;bh.renderOrder=-1;sc.add(bh);

const PV=`uniform float uCap,uSw;varying vec2 vUv;varying vec3 vW;varying float vS;
void main(){vUv=uv;vec3 w=(modelMatrix*vec4(position,1.)).xyz;vS=0.;
if(uCap>0.){float rho=length(w.xz),g=(17.-rho)/17.,s=clamp(uCap+g*9.*uCap*(1.-uCap),0.,1.);vS=s;
float r2=rho*pow(1.-s,1.7),an=atan(w.z,w.x)+uSw*(5.5*s*s+3.*s/(1.+.25*r2));
w.xz=r2*vec2(cos(an),sin(an));w.y*=(1.-s)*(1.-s);}
vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const PF=`uniform sampler2D map;uniform float uA,uH;varying vec2 vUv;varying vec3 vW;varying float vS;
void main(){vec4 t=texture2D(map,vUv);vec3 ro=cameraPosition,d=vW-ro;float L=length(d);d/=L;
float tc=dot(-ro,d),b=length(ro+d*tc);
float occ=(tc>0.&&tc<L)?smoothstep(${(RS-.15).toFixed(2)},${(RS+.05).toFixed(2)},b):1.;
vec3 c=t.rgb*(1.+.35*uH)*(1.+1.2*vS)+vec3(1.,.5,.15)*vS*vS*t.a*1.6;
gl_FragColor=vec4(c,t.a*uA*occ*(1.-smoothstep(.8,1.,vS)));}`;
const FN='"Space Grotesk",system-ui,sans-serif';
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const GHP='M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z';
const IC=i=>['<svg viewBox="-16 -16 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cy="-6" r="5.5"/><path d="M-11 12a11 11 0 0 1 22 0"/></svg>','<svg viewBox="-16 -16 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><circle r="12.5"/><path d="M-4-6.5 7 0-4 6.5z" fill="currentColor"/></svg>','<svg viewBox="0 0 16 16" fill="currentColor"><path d="'+GHP+'"/></svg>'][i];
function tex(p){const c=document.createElement('canvas');c.width=1536;c.height=864;const g=c.getContext('2d');g.scale(2,2);
const I=P.indexOf(p),ls=v=>{if('letterSpacing' in g)g.letterSpacing=v};
rr(g,6,6,756,420,28);g.fillStyle='rgba(8,10,18,.8)';g.fill();
g.save();g.clip();
let gr=g.createLinearGradient(0,0,768,432);gr.addColorStop(0,p.c+'44');gr.addColorStop(.55,p.c+'06');gr.addColorStop(1,p.c+'2a');g.fillStyle=gr;g.fillRect(0,0,768,432);
gr=g.createRadialGradient(690,40,0,690,40,260);gr.addColorStop(0,p.c+'38');gr.addColorStop(1,p.c+'00');g.fillStyle=gr;g.fillRect(0,0,768,432);
gr=g.createLinearGradient(40,0,728,0);gr.addColorStop(0,p.c+'00');gr.addColorStop(.5,p.c);gr.addColorStop(1,p.c+'00');g.fillStyle=gr;g.fillRect(0,6,768,3);
g.restore();
rr(g,6,6,756,420,28);g.lineWidth=2;g.strokeStyle=p.c+'99';g.stroke();
rr(g,48,40,64,64,18);g.fillStyle=p.c+'22';g.fill();g.lineWidth=2;g.strokeStyle=p.c+'77';g.stroke();
g.save();g.translate(80,72);g.strokeStyle=g.fillStyle=p.c;g.lineWidth=3.4;g.lineCap=g.lineJoin='round';
if(p.ic===0){g.beginPath();g.arc(0,-10,8,0,7);g.stroke();g.beginPath();g.arc(0,22,17,3.6,5.82);g.stroke()}
else if(p.ic===1){g.beginPath();g.arc(0,0,19,0,7);g.stroke();g.beginPath();g.moveTo(-5.5,-9);g.lineTo(9.5,0);g.lineTo(-5.5,9);g.closePath();g.fill()}
else{g.scale(2.3,2.3);g.translate(-8,-8);g.fill(new Path2D(GHP))}
g.restore();
if(p.live){g.beginPath();g.arc(106,46,7,0,7);g.lineWidth=4;g.strokeStyle='#0a0e1c';g.stroke();g.fillStyle='#4ade80';g.fill()}
g.fillStyle=p.c;g.font='600 21px '+FN;ls('3px');g.fillText(p.k,128,80);
g.textAlign='right';g.fillStyle='#9a9488';g.fillText('0'+(I+1)+' / 0'+P.length,720,80);g.textAlign='left';ls('0px');
g.fillStyle='#f4efe6';g.font='600 58px '+FN;g.fillText(p.t,48,202);
g.fillStyle='#9a9488';g.font='400 24px '+FN;g.fillText(p.s,48,250);
g.fillStyle='#ffffff1f';g.fillRect(48,300,672,1.5);
g.fillStyle=p.c;g.font='600 24px '+FN;g.fillText(p.cta,48,373);
g.beginPath();g.arc(694,364,28,0,7);g.fillStyle=p.c;g.fill();
g.save();g.translate(694,364);g.strokeStyle='#070a14';g.lineWidth=3.6;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-8,8);g.lineTo(8,-8);g.moveTo(-3,-8);g.lineTo(8,-8);g.lineTo(8,3);g.stroke();g.restore();
const t=new THREE.CanvasTexture(c);t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return t}
const A=P.map((_,i)=>.4+i*1.25),Y=[1.6,-1.4,1.8];
const BP=A.map((a,i)=>new THREE.Vector3(17*Math.cos(a),Y[i],17*Math.sin(a)));
const PM=[];
const build=()=>P.forEach((p,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(6.4,3.6,72,40),new THREE.ShaderMaterial({uniforms:{map:{value:tex(p)},uA:{value:1},uH:{value:0},uCap:{value:0},uSw:{value:1}},vertexShader:PV,fragmentShader:PF,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
m.frustumCulled=false;m.userData={i,cap:0,fz:0,p:new THREE.Vector3(),q:new THREE.Quaternion()};m.position.copy(BP[i]);sc.add(m);PM.push(m)});

const cl=(x,a=0,b=1)=>Math.min(Math.max(x,a),b),E=x=>x*x*(3-2*x),N=P.length,ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
const S={t:0},B={g:new THREE.Vector3(),R:30,a:0,y:5,idx:0,dw:1},tmp=new THREE.Vector3(),cv3=new THREE.Vector3(),rv3=new THREE.Vector3(),KK={v:0};
function base(t){
const x=cl((t-.1)/.5)*(N-1),i=Math.min(Math.floor(x),N-2),f=x-i,e=E(cl((f-.3)/.4)),dw=1-Math.sin(Math.PI*e),k0=1-E(cl(t/.1)),pt=asp<1;
B.a=A[i]+(A[i+1]-A[i])*e+(pt?.12:.55);B.R=31-7*dw+14*k0+(pt?6:0);B.y=6-3.4*dw+4*k0+(pt?6*dw:0);
B.g.copy(BP[i]).lerp(BP[i+1],e).multiplyScalar(.5*dw*(1-k0));B.dw=dw;B.idx=i+(e>.5?1:0)}

gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});

/* Performans: Yumuşatıcı — akıcı, yağ gibi kaydırma. Dokunmatikte native kalır (syncTouch kapalı). */
const SM=!MOB&&!RM&&typeof Lenis==='function';
let len=null;
const jump=y=>{if(len)len.scrollTo(y,{immediate:!0,force:!0});else scrollTo(0,y)};
/* Ağır sekanslarda (detay geçişi / geri dönüş) kaydırmayı bırak */
const lock=v=>{if(!len)return;if(v){len.stop()}else{len.start();len.resize()}};
ScrollTrigger.create({trigger:'#sp',start:'top top',end:'bottom bottom',onUpdate:s=>{S.t=s.progress},onRefresh:s=>{S.t=s.progress}});
gsap.to('#hero',{opacity:0,y:-40,ease:'none',scrollTrigger:{trigger:'#sp',start:'top top',end:'+=70%',scrub:true}});
if(SM){
len=new Lenis({lerp:.075,smoothWheel:!0,wheelMultiplier:1,touchMultiplier:1,overscroll:!1,anchors:!1,autoRaf:!1,prevent:n=>!!(n.closest&&n.closest('[data-lenis-prevent]'))});
len.on('scroll',ScrollTrigger.update);
try{gsap.ticker.lagSmoothing(0)}catch(e){}
}

const cap=$('cap'),railI=document.querySelector('#rail i'),end=$('end'),pg=$('pg'),pc=$('pc'),fl=$('fl'),vg=$('vg'),sw=$('sw');
/* İrtifa HUD (cetvel + mesafe sayacı + durum), Target Lock çerçevesi ve mobil/yedek sis: hafif DOM/SVG, yalnızca transform/opacity */
const hudE=$('hud'),hudK=$('hk'),hudS=$('hs'),hudR=$('hrs'),lkE=$('lk'),lkc=[...lkE.querySelectorAll('.k')],lkx=lkE.querySelector('.x'),lkt=lkE.querySelector('.lt'),fogE=$('fog');
const RH=430,KMP=Math.log(ALT_CFG.KM_HOVER/ALT_CFG.KM_TOP)/Math.log(ALT_CFG.HOVER),kmOf=a=>ALT_CFG.KM_TOP*Math.pow(Math.max(a,1e-4),KMP);
(()=>{let h='';for(let k=0;k<=50;k++){const a=1-k/50,y=110+k/50*RH,M=k%5===0;h+=`<path d="M${M?36:44} ${y.toFixed(1)}H52"/>`;if(M)h+=`<text x="32" y="${(y+3.5).toFixed(1)}" text-anchor="end">${Math.round(kmOf(a))}</text>`}
const mk=(a,t)=>{const y=110+(1-a)*RH;return `<path class="mk" d="M24 ${y.toFixed(1)}H58"/><text class="mt" x="62" y="${(y+3.5).toFixed(1)}">${t}</text>`};
hudR.innerHTML=h+mk(ALT_CFG.CLOUD_ENTRY,'BULUT')+mk(ALT_CFG.HOVER,'HEDEF');if(RM)hudE.classList.add('rm')})();
let ALT=1,qLvl=2,fpsN=0,fpsT=0,hvT=null,pvOK=0,pvx=0,pvy=0,pvz=0,lastKm=-1,lastKmT=0;const FXA={api:null},camV=new THREE.Vector3(),zv=new THREE.Vector3(),zu=new THREE.Vector3(),zq=new THREE.Vector3(),LS={};
const put=(el,k,pr,v)=>{if(LS[k]!==v){LS[k]=v;el.style[pr]=v}};
const setQ=q=>{qLvl=q;if(FXA.api){try{FXA.api.setQuality(q)}catch{FXA.api=null}}};
/* Masaüstü efektleri (bulut, uzay tozu/warp, lens flare, re-entry): tek kontrol = masaüstü + azaltılmış hareket kapalı + kalite seviyesi.
   Mobilde ve prefers-reduced-motion durumunda fx.js hiç istenmez (dinamik import) */
async function loadFx(){if(MOB||RM||FXA.api)return;try{const m=await import('./fx.js?v=1');FXA.api=m.init({THREE,scene:sc,camera:cam,renderer:R,cfg:ALT_CFG});FXA.api.setQuality(qLvl)}catch{FXA.api=null}}
const eq=new THREE.Quaternion(),eq0=new THREE.Quaternion(),eq1=new THREE.Quaternion(),eqc=new THREE.Quaternion(),qd=new THREE.Quaternion(),qY=new THREE.Quaternion(),qT=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),.41),Yax=new THREE.Vector3(0,1,0),mq=new THREE.Matrix4(),dcv=new THREE.Vector3(),wv=new THREE.Vector3(),dcam=new THREE.Vector3();
const earthQ=(ang,o)=>o.copy(qT).multiply(qY.setFromAxisAngle(Yax,ang));
let spin=0,spinC=0,mode=0,tu=1;const wAx=new THREE.Vector3(0,1,0).applyQuaternion(qT),qs=new THREE.Quaternion();
let tx=0,ty=0,px=0,py=0,K=0,clk=-1,clkT=0,po=0,ex=0,cur=0,Dp=0,T=0,last=performance.now(),cs='',hov=-1,hoverElapsed=0;
const rc=new THREE.Raycaster(),mv=new THREE.Vector2(9,9),hits=[];let dn=null;
const setM=e=>{if(!bounds.width||!bounds.height)return;mv.set((e.clientX-bounds.left)/bounds.width*2-1,-(e.clientY-bounds.top)/bounds.height*2+1)};
const pick=()=>{rc.setFromCamera(mv,cam);hits.length=0;rc.intersectObjects(PM,false,hits);return hits.find(h=>h.object.visible&&h.object.userData.cap<.01)};
/* gl: kamera otomatik olarak seçilen kutucuğun önüne kayıyor (bu sırada yeni tıklama alınmaz); ofd: seçilmeyen kutucukların görünürlüğü */
let gl=0,lkI=-1;const GL={v:0},ofd={v:1},FWD={v:0},LK={v:0};
/* isAnimating: hazırlık/odak (gl) veya ana hareket + sayfa açık + geri dönüş (clk>=0) sürerken true → ikinci tıklama kilitli */
const isAnimating=()=>gl>0||clk>=0;
const canClick=()=>!isAnimating()&&!po&&cl((cur-.66)/.26)<.05;
/* Her kutucuğun tam karşıya geldiği kaydırma değeri (base() içindeki x=i anı) */
const FT=P.map((_,i)=>.1+.5*i/(N-1));
/* Ortak zaman çizelgesi, aşama 1-2 (3 kart için aynı) — kamera SADECE İLERİ gider, geri/ileri-geri oynaması yoktur:
   p1* → hazırlık + odaklanma tek yumuşak harekettir (sine.inOut: yavaş başlar, sonda yavaşlayarak odağa OTURUR).
          Süre = clamp(p1Min + yol*p1Per, p1Min, p1Max); varsayılanlar eski kayma süresini (1.6…4.2 sn) korur.
   fwdR/fwdY → sabit minimum ofset: kamera, scroll'dan bağımsız olarak bu kadar ek ileri (yarıçap) ve aşağı (y) gider
          ve orada KALIR; ana hareket bu konumdan başlar, geri dönüşte (shut) ofset de başlangıca doğru birlikte sıfırlanır.
          Scroll=0 veya zaten odaktayken bile mesafe sıfır olmaz. Ofseti kapatmak için fwdR:0,fwdY:0. */
const TL=RM?{p1Min:.5,p1Max:.5,p1Per:0,fwdR:0,fwdY:0,lock:.2,hold:.25}:{p1Min:1.6,p1Max:4.2,p1Per:5,fwdR:2.5,fwdY:.7,lock:ALT_CFG.LOCK_HOLD,hold:ALT_CFG.HOVER_HOLD};
let tl=null,hhid=0;
/* Kutucuğa tıklama / seçme: üç kart da AYNI zaman çizelgesini izler →
   1) KAYMA (aşağı kayma: scroll'dan bağımsız sabit minimum ofset) → 2) ODAKLANMA (Target Lock: kamera kutucuğa oturur, çerçeve kilitlenir)
   → 3) ANA HAREKET go(i) (spiral / tam tur) → shut() (geri dönüş). Her aşamanın başlangıç değeri (cur, FWD, LK) tıklama anında okunur; scroll değerine göre dal yoktur. */
function choose(i){
if(!canClick())return;
const f=FT[i],from=cur,p1=cl(TL.p1Min+Math.abs(f-from)*TL.p1Per,TL.p1Min,TL.p1Max);
lock(1);gl=1;GL.v=from;lkI=i;
hudE.style.setProperty('--lc',P[i].c);lkE.style.setProperty('--lc',P[i].c);
hhid=from<.1?1:0;if(hhid)gsap.to('#hero div',{opacity:0,duration:.9,ease:'power1.out',overwrite:true});
tl=gsap.timeline({onComplete(){tl=null;gl=0;cur=f;go(i)}});
tl.addLabel('slide')
.to(GL,{v:f,duration:p1,ease:'sine.inOut'},'slide')
.to(FWD,{v:1,duration:p1,ease:'sine.inOut'},'slide')
.to(LK,{v:.7,duration:p1,ease:'sine.out'},'slide')
.addLabel('lock')
.to(LK,{v:1,duration:TL.lock,ease:'power3.out'},'lock')}
/* Hazırlık/odak sırasında Esc: mevcut konumdan, scroll'un bulunduğu yere yumuşakça geri döner */
function cancelGlide(){
if(!gl||!tl)return false;
tl.kill();tl=null;
gsap.to(FWD,{v:0,duration:.5,ease:'power2.out',overwrite:true});gsap.to(LK,{v:0,duration:.5,ease:'power2.out',overwrite:true});
gsap.to(GL,{v:S.t,duration:cl(.5+Math.abs(GL.v-S.t)*5,.7,1.8),ease:'sine.inOut',overwrite:true,onComplete(){gl=0;cur=S.t;lkI=-1;lock(0)}});
if(hhid){hhid=0;gsap.to('#hero div',{opacity:1,duration:.6,ease:'power1.out',overwrite:true})}
return true}
function show(i){const c=P[i].c,n=(i+1)%N,v=(i+N-1)%N;
pg.style.setProperty('--pa',c);pg.style.setProperty('--pb',c+'22');pg.style.setProperty('--pc',c+'55');
pc.innerHTML=`<div class="ph"><span class="pi">${IC(i)}</span><span class="pk">${P[i].k}</span><span class="pn">0${i+1} / 0${N}</span></div>${PG[i]}<hr><div class="row ft">${GO(v,'← '+ES(P[v].t))}${GO(n,ES(P[n].t)+' →')}</div>`;
pg.scrollTop=0;pg.className='on'}
function go(i){clk=i;clkT=cur;gsap.killTweensOf(KK);lock(1);
const md=P[i].dv;mode=md;spinC=spin;
/* Seçilmeyen kutucuklar hemen sönsün: sahnede yalnızca seçilen hareket etsin */
ofd.v=1;if(md)gsap.to(ofd,{v:0,duration:1.1,ease:'power1.inOut'});base(cur);dcv.set(B.R*Math.cos(B.a),B.y,B.R*Math.sin(B.a)).normalize();earthQ(spinC,eq0);
if(md){const L=md===1?EA.ocean:EA.land;let bs=-2,bc=L[0];for(const c of L){wv.set(c[0],c[1],c[2]).applyQuaternion(eq0);const s=wv.dot(dcv);if(s>bs){bs=s;bc=c}}
wv.set(bc[0],bc[1],bc[2]).applyQuaternion(eq0);qd.setFromUnitVectors(wv,dcv);eq1.copy(qd).multiply(eq0)}
const F=md===1?['#fff','#bfe6ff','#3d9bff66']:md===2?['#fff','#e1ffc9','#5fd36a66']:['#fff','#ffd9a0','#ff8a2b66'];
fl.style.setProperty('--f1',F[0]);fl.style.setProperty('--f2',F[1]);fl.style.setProperty('--f3',F[2]);
const dive=()=>gsap.to(KK,{v:1,delay:RM?0:md?.35:0,duration:RM?.8:md?3.6:4.2,ease:md?'power1.in':'power2.in',onUpdate(){K=KK.v},onComplete(){K=1;hvT=gsap.delayedCall(TL.hold,()=>{hvT=null;if(clk===i&&!po&&!ex){po=1;show(i)}})}});
if(md){tu=0;const TT={v:0};gsap.to(TT,{v:1,duration:RM?.05:2.8,ease:'sine.inOut',onUpdate(){tu=TT.v},onComplete(){tu=1;dive()}})}else dive()}
const reset=()=>{if(tl){tl.kill();tl=null}if(hvT){hvT.kill();hvT=null}gl=0;gsap.killTweensOf([KK,FWD,LK]);FWD.v=0;LK.v=0;lkI=-1;jump(0);S.t=0;cur=0;K=0;KK.v=0;Dp=0;clk=-1;ex=0;tu=1;end.style.opacity=0;end.style.pointerEvents='none';gsap.set('#hero',{opacity:1,y:0})}
function shut(){if(!po)return;po=0;pg.className='';gsap.killTweensOf([KK,'#hero div']);jump(0);S.t=0;cur=0;clkT=0;ex=1;gsap.set('#hero div',{opacity:0});
gsap.to(FWD,{v:0,duration:RM?.7:2.8,delay:RM?.1:.45,ease:'power3.out',overwrite:true});
gsap.to(KK,{v:0,duration:RM?.7:2.8,delay:RM?.1:.45,ease:'power3.out',onUpdate(){K=KK.v},onComplete(){clk=-1;ex=0;FWD.v=0;LK.v=0;lkI=-1;hudE.style.removeProperty('--lc');lkE.style.removeProperty('--lc');lock(0);resume()}});
gsap.fromTo('#hero div',{opacity:0,y:30,scale:.96},{opacity:1,y:0,scale:1,duration:RM?.5:1.4,delay:RM?.5:1.5,ease:'power2.out'})}
addEventListener('pointermove',e=>{setM(e);tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
addEventListener('pointerdown',e=>{setM(e);dn=[e.clientX,e.clientY]});
addEventListener('pointerup',e=>{if(dn&&e.target===cv&&canClick()&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<10){setM(e);const h=pick();if(h)choose(h.object.userData.i)}dn=null});
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-go]');if(!b)return;const g=b.dataset.go;if(g==='h')shut();else if(po)show(+g);else choose(+g)});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!cancelGlide())shut()}});
$('up').onclick=reset;$('bk').onclick=shut;

const resume=full=>{last=performance.now();hoverElapsed=0;pvOK=0;if(len)len.resize();
if(full){rs();PM.forEach((m,i)=>{const u=m.material.uniforms,o=u.map.value;u.map.value=tex(P[i]);o.dispose()})}};
addEventListener('pageshow',e=>{if(e.persisted)resume(1)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume()});
cv.addEventListener('webglcontextrestored',()=>resume(1));

function loop(now){
if(len)len.raf(now);
if(po||document.hidden){last=now;requestAnimationFrame(loop);return}
const raw=(now-last)/1e3,dt=Math.min(raw,.1);last=now;T+=dt;hoverElapsed+=dt;
/* Kalite bekçisi: ortalama FPS eşiğin altına inerse masaüstü efektleri bir kademe azalır (2 tam → 1 hafif → 0 kapalı) */
if(FXA.api&&qLvl>0&&T>4&&raw<.25){fpsN++;fpsT+=raw;if(fpsT>=1.5){if(fpsN/fpsT<ALT_CFG.FPS_MIN)setQ(qLvl-1);fpsN=0;fpsT=0}}
/* Otomatik hizalama sırasında cur'u tween sürer; kutucuk seçildikten sonra (clk>=0) kamera dondurulur, kaydırma etkilemez */
if(gl)cur=GL.v;else if(clk<0)cur+=(S.t-cur)*(1-Math.exp(-dt*5));
const ds=cl((cur-.66)/.26),D=clk>=0?K:ds;
base(clk>=0?clkT:cur);if(FWD.v){B.R-=TL.fwdR*FWD.v;B.y-=TL.fwdY*FWD.v}px+=(tx-px)*.04;py+=(ty-py)*.04;B.a+=(Math.sin(T*.13)*.04+px*.06)*(1-D);B.y+=(Math.sin(T*.17)*.25-py*.5)*(1-D);
const SM_=clk>=0&&mode>0&&!(ex&&K<.86);
const R0=B.R,R3=Math.hypot(R0,B.y),alt0=Math.max(R3-RS,1),pD=SM_?Math.pow(D,1.3):Math.pow(D,1.6),pDe=pD*(1-ALT_CFG.HOVER),Dd=RS+alt0*Math.exp(Math.log(ALT_F/alt0)*pDe),yr=SM_?B.y/R0:(B.y+(.45*R0-B.y)*E(D))/R0,Rn=Dd/Math.sqrt(1+yr*yr),a=SM_?B.a:B.a+(RM?0:9)*D*D,y=yr*Rn;
ALT=1-pDe;
/* Efekt ağırlıkları: hepsi ALT'ın fonksiyonu → geri dönüşte (ALT artarken) efektler girişin TERS sırasıyla söner */
const fxOn=!!FXA.api&&qLvl>0,zC=ALT_CFG,m2=mode===2&&clk>=0,wGlow=fxOn&&!ex?ss(zC.REENTRY_START,.3,ALT)*ss(zC.HOVER,zC.HOVER+.07,ALT):0,wCloudR=ss(zC.CLOUD_ENTRY+.04,zC.CLOUD_ENTRY-.06,ALT),wFlare=fxOn&&qLvl>1&&m2?ss(zC.FLARE_START,zC.FLARE_START-.1,ALT):0,kDark=fxOn&&qLvl>1&&m2?ss(zC.DARK_START,zC.FLARE_START,ALT):0;
cam.position.set(Rn*Math.cos(a),y,Rn*Math.sin(a));const sh=D*D*D*.004;cam.position.x+=Math.sin(T*3.1)*sh;cam.position.y+=Math.sin(T*4.3+1.2)*sh;cam.lookAt(tmp.copy(B.g).multiplyScalar(1-D));cam.rotateZ(SM_?0:D*D*.1);
cam.aspect=asp;const baseFov=(asp<1?70:50)+(SM_?26:44)*D;cam.fov=2*Math.atan(Math.tan(baseFov*Math.PI/360)*cv.clientHeight/referenceHeight)*180/Math.PI;cam.updateProjectionMatrix();cam.updateMatrixWorld();
if((Dp-.86)*(D-.86)<0){gsap.fromTo(fl,{opacity:ex?1:.6},{opacity:0,duration:ex?1.5:.7,ease:'power2.out'});if(ex&&!RM)gsap.fromTo(sw,{scale:0,opacity:1},{scale:12,opacity:0,duration:1.7,ease:'power2.out'})}Dp=D;
if(clk<0)spin+=dt*.09;
if(SM_){eq.copy(eq0).slerp(eq1,ex?E(cl(K/.5)):tu);if(tu<1&&!ex){qs.setFromAxisAngle(wAx,6.28318531*tu).multiply(eq);eq.copy(qs)}}else earthQ((clk>=0?spinC:spin)+5.5*(clk>=0?K*K:ds*ds),eq);
const u=eM.uniforms;u.uCam.value.copy(cam.position);u.uRot.value.setFromMatrix4(cam.matrixWorld);u.uT.value=T;u.uAsp.value=asp;u.uTan.value=Math.tan(cam.fov*Math.PI/360);u.uPix.value=2*u.uTan.value/Math.max(R.domElement.height,1);
eqc.copy(eq).conjugate();mq.makeRotationFromQuaternion(eqc);u.uER.value.setFromMatrix4(mq);
dcam.copy(cam.position).normalize();u.uSun.value.set(dcam.x*.62161-dcam.z*.78333,dcam.y+.25,dcam.x*.78333+dcam.z*.62161).normalize();
if(kDark>0){rv3.setFromMatrixColumn(cam.matrixWorld,0);rv3.addScaledVector(dcam,-rv3.dot(dcam)).normalize();zq.copy(rv3).multiplyScalar(.98).addScaledVector(dcam,-.2).normalize();u.uSun.value.lerp(zq,kDark).normalize()}u.uFd.value=clk>=0?0:E(cl((ds-.72)/.25));
if(!MOB&&hoverElapsed>=1/30){hoverElapsed=0;const h=pick();hov=h?h.object.userData.i:-1;cv.style.cursor=hov>=0&&canClick()?'pointer':''}
const PS=asp<1?.85:1;
/* Dikey ekranda açılış evresi: kartlar kenarlardan ≥16px içeride ve genişlik ≤ %70 kalsın (kaydırma başlayınca ağırlık 0'a iner, sekans değişmez) */
const hk=asp<1?1-E(cl((clk>=0?clkT:cur)/.1)):0,tH=Math.tan(cam.fov*Math.PI/360)*asp,mgn=32/Math.max(cv.clientWidth,1);
PM.forEach((m,i)=>{const w=m.userData,q=m.material.uniforms;
const oth=clk>=0&&mode>0&&i!==clk,c=ex?0:oth?0:E(clk>=0?(i>=clk?cl((D-.12*(i-clk))/.55):0):cl((D-.12*i)/.55)),al=ex?cl((.4-K)/.4):oth?ofd.v*(1-cl((D-.78)/.1)):((clk>=0&&i<clk)?1-cl(D*4):1)*(1-cl((D-.78)/.1));
if(c>0){if(!w.fz){w.fz=1;w.p.copy(m.position);w.q.copy(m.quaternion)}m.position.copy(w.p);m.quaternion.copy(w.q)}
else{w.fz=0;m.position.copy(BP[i]);m.position.y+=Math.sin(T*.8+i*1.7)*.3;
let pst=PS;
if(hk>0){cv3.copy(m.position).applyMatrix4(cam.matrixWorldInverse);const dp=-cv3.z;
if(dp>1){const lim=Math.min(.7,1-mgn),cap=Math.min(PS,lim*dp*tH/3.2),hw=3.2*cap/(dp*tH),mx=Math.max(0,1-mgn-hw),xn=cv3.x/(dp*tH),xt=Math.max(-mx,Math.min(mx,xn));
pst=PS+(cap-PS)*hk;if(xt!==xn){rv3.setFromMatrixColumn(cam.matrixWorld,0);m.position.addScaledVector(rv3,(xt-xn)*hk*dp*tH)}}}
m.lookAt(cam.position);
const hv=!MOB&&hov===i&&clk<0;m.scale.setScalar(m.scale.x+((hv?1.08:1)*pst-m.scale.x)*.15);q.uH.value+=((hv?1:0)-q.uH.value)*.15}
w.cap=c;q.uCap.value=c;q.uA.value=al;q.uSw.value=(clk>=0&&mode>0)?0:1;m.visible=al>.01&&c<.999});
const c2=(clk<0&&!gl&&ds<.01&&cur>.08&&B.dw>.6)?`0${B.idx+1} / 0${N} — ${P[B.idx].t} · ${MOB?'dokun':'tıkla'}`:'';
if(c2!==cs){cap.textContent=c2;cs=c2}
railI.style.transform=`scaleY(${cl(cur)})`;vg.style.opacity=cl(D*1.4-.15);
const eo=clk>=0?0:cl((cur-.93)/.05);end.style.opacity=eo;end.style.pointerEvents=eo>.5?'auto':'none';
{/* ---- İrtifa → Target Lock / HUD / sis / masaüstü efektleri (tek kaynak: ALT) ---- */
const act=clk>=0?(ex?cl(K/.2):1):gl?cl(LK.v*2):cl(ds*8),lkA=clk>=0?(ex?cl(K/.2):1)*LK.v:gl?LK.v:cl(ds*5),W=cv.clientWidth,Hh=cv.clientHeight;
let zs,zi;
if(clk>=0&&ex&&ALT<.995){zs='YÜKSELİŞ';zi=2}
else if(ALT<=zC.HOVER+.004){zs='HEDEF İRTİFAYA ULAŞILDI';zi=4}
else if(ALT<=zC.CLOUD_ENTRY){zs='BULUT KATMANINA GİRİLDİ';zi=3}
else if(ALT<.995){zs='İNİŞ';zi=2}
else if(LK.v<.999&&(gl||clk>=0)){zs='HEDEF KİLİTLENİYOR';zi=0}
else{zs=mode>0&&clk>=0&&tu<1?'HEDEF HİZALANIYOR':'HEDEF KİLİTLENDİ';zi=1}
put(hudE,'ho','opacity',String(+act.toFixed(3)));put(hudE,'hv','visibility',act>.003?'visible':'hidden');
if(act>.003){
put(hudR,'hr','transform','translate3d(0,'+(-(1-ALT)*RH).toFixed(1)+'px,0)');
const kt=Math.round(kmOf(ALT));if(kt!==lastKm&&now-lastKmT>50){lastKm=kt;lastKmT=now;hudK.textContent=kt}
if(hudS.textContent!==zs)hudS.textContent=zs;if(hudE.dataset.s!==String(zi))hudE.dataset.s=zi}
put(lkE,'lo','opacity',String(+lkA.toFixed(3)));put(lkE,'lv','visibility',lkA>.003?'visible':'hidden');
if(lkA>.003){
const mxk=clk>=0?cl(K*7):gl?0:1;
zv.set(0,0,0).project(cam);let cx=(zv.x+1)/2*W,cy=(1-zv.y)/2*Hh,hw=26,hh2=26;
if(mxk<1&&lkI>=0){const m=PM[lkI];zv.copy(m.position).project(cam);const px0=(zv.x+1)/2*W,py0=(1-zv.y)/2*Hh;
rv3.setFromMatrixColumn(cam.matrixWorld,0).multiplyScalar(3.2*m.scale.x);zu.setFromMatrixColumn(cam.matrixWorld,1).multiplyScalar(1.8*m.scale.x);
zq.copy(m.position).add(rv3).add(zu).project(cam);const fs=1+(1-LK.v)*.8,bw=Math.abs((zq.x+1)/2*W-px0)*fs,bh=Math.abs((1-zq.y)/2*Hh-py0)*fs;
cx+=(px0-cx)*(1-mxk);cy+=(py0-cy)*(1-mxk);hw=bw+(26-bw)*mxk;hh2=bh+(26-bh)*mxk}
const x0=(cx-hw).toFixed(1),x1=(cx+hw-18).toFixed(1),y0=(cy-hh2).toFixed(1),y1=(cy+hh2-18).toFixed(1);
put(lkc[0],'k0','transform',`translate3d(${x0}px,${y0}px,0)`);put(lkc[1],'k1','transform',`translate3d(${x1}px,${y0}px,0)`);
put(lkc[2],'k2','transform',`translate3d(${x0}px,${y1}px,0)`);put(lkc[3],'k3','transform',`translate3d(${x1}px,${y1}px,0)`);
put(lkx,'kx','transform',`translate3d(${(cx-24).toFixed(1)}px,${(cy-24).toFixed(1)}px,0)`);put(lkx,'kxo','opacity',String(+mxk.toFixed(2)));
put(lkt,'kt','transform',`translate3d(${(cx-hw).toFixed(1)}px,${(cy+hh2+12).toFixed(1)}px,0)`);
const tx2=zi<=1?zs:'';if(lkt.textContent!==tx2)lkt.textContent=tx2;lkE.classList.toggle('on',zi>=1)}
/* mobil / reduced-motion / kalite 0: bulutların yerine zemini gizleyen hafif koyu gradyan */
put(fogE,'fo','opacity',String(+((fxOn?0:wCloudR)*.82).toFixed(3)));
if(fxOn){const dtv=Math.max(dt,1/120);if(pvOK){zq.set((cam.position.x-pvx)/dtv,(cam.position.y-pvy)/dtv,(cam.position.z-pvz)/dtv);camV.lerp(zq,1-Math.exp(-dt*12))}else{camV.set(0,0,0);pvOK=1}
pvx=cam.position.x;pvy=cam.position.y;pvz=cam.position.z;
try{FXA.api.update({alt:ALT,wGlow,wCloud:wCloudR,wFlare,vel:camV,dt,T,mx:px,my:py,sun:u.uSun.value})}catch{FXA.api=null}}}
R.render(sc,cam)
requestAnimationFrame(loop)}
Promise.race([document.fonts?document.fonts.load('600 40px "Space Grotesk"'):0,new Promise(r=>setTimeout(r,1500))]).catch(()=>{}).then(()=>{build();requestAnimationFrame(loop);loadFx()});
})();
