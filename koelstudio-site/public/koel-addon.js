/* ===== KOELSTUDIO ADD-ON v3: Photobooth (tanpa waktu) · CV Maker (40 menit) · Editor ramah HP · Preview slider · Panduan · Album 4/halaman · Cari pesanan =====
   Pasang SETELAH script utama:  <script src="koel-addon.js"></script>  (sebelum </body>) */

/* ---------- CSS ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
#pcv{max-height:78vh;touch-action:none}#sgc{max-width:360px;width:100%;background:#fff!important;border:1px dashed var(--acc);touch-action:none;max-height:none!important}
#cvw{width:100%;overflow:hidden;background:#fff;border-radius:8px;box-shadow:var(--sh)}#cvp{width:794px;transform-origin:0 0}
.cvth{width:159px;height:224px;overflow:hidden;border-radius:6px;box-shadow:var(--sh);background:#fff}.cvth .cv{transform:scale(.2);transform-origin:0 0}
.cvm{width:135px;height:191px;overflow:hidden;border-radius:4px;box-shadow:var(--sh);background:#fff}.cvm .cv{transform:scale(.17);transform-origin:0 0}
@media(max-width:700px){.card .cvm{zoom:.62}}
.cv{width:794px;min-height:1123px;background:#fff;color:#222;font:13.5px/1.55 Arial,Helvetica,sans-serif;padding:48px 52px;box-sizing:border-box;text-align:left}
.cv h1{font:700 32px/1.1 Georgia,serif;color:var(--a);margin:0}.cv h2{font:500 15px Arial,sans-serif;margin:4px 0 8px;color:#555;letter-spacing:.08em;text-transform:uppercase}
.cv h3{font:700 12.5px Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--a);margin:20px 0 8px;padding-bottom:4px;border-bottom:1.5px solid var(--a)}
.cv p{margin:0 0 4px}.cv .it{margin-bottom:10px}.cv .it i{float:right;color:#777;font-size:12px;font-style:normal}.cv .it p{color:#444}
.cv .hd{display:flex;gap:22px;align-items:center}.cv .ph{width:112px;height:140px;object-fit:cover;border-radius:6px;flex:none}.cv .ct{color:#555;font-size:12.5px}
.cv .sk{display:inline-block;border:1px solid var(--a);color:var(--a);border-radius:99px;padding:2px 10px;margin:0 6px 6px 0;font-size:12px}
.cv .sg{margin-top:28px;width:200px;margin-left:auto;text-align:center}.cv .sg img{height:70px;max-width:100%;object-fit:contain}
.cv.side{display:grid;grid-template-columns:230px 1fr;padding:0}.cv.side aside{background:var(--a);color:#fff;padding:40px 24px}
.cv.side aside h3{color:#fff;border-color:rgba(255,255,255,.5)}.cv.side aside .sk{color:#fff;border-color:rgba(255,255,255,.6);display:block;border-radius:6px;margin:0 0 6px}
.cv.side aside .ph{width:100%;height:210px;border-radius:8px;margin-bottom:6px}.cv.side main{padding:44px 38px}.cv.side aside p{font-size:12.5px;word-break:break-all}
.cv.t-creative.side{grid-template-columns:1fr 230px}.cv.t-creative aside{order:2}.cv.t-creative aside .ph{border-radius:50%;height:182px;width:182px}
.t-minimal .hd{flex-direction:column;text-align:center}.t-minimal h1{color:#111}.t-minimal h3{color:#111;border-bottom:1px solid #ccc;font-weight:600}.t-minimal .sk{border-color:#ccc;color:#444}.t-minimal .ph{border-radius:50%;width:110px;height:110px}
.t-elegant h1,.t-elegant h3{font-family:Georgia,serif}.t-elegant h3{border:0;border-left:4px solid var(--a);padding-left:10px}.t-elegant .hd{background:rgba(0,0,0,.04);padding:20px;border-radius:10px;border-left:4px solid var(--a)}.t-elegant .ph{order:2;margin-left:auto}
.t-ats h1{color:#000;font-family:Arial,sans-serif}.t-ats h3{color:#000;border-bottom:1px solid #000;letter-spacing:.05em}.t-ats .sk{border:0;padding:0;margin-right:4px;color:#222;border-radius:0}.t-ats .sk:after{content:','}.t-ats .sk:last-child:after{content:''}
/* preview slider */
.pvw{position:relative}.pvs{display:flex;gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px 4px 16px;scrollbar-width:none;align-items:flex-end}.pvs::-webkit-scrollbar{display:none}
.pvi{flex:none;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}.pvi small{color:var(--mut);font:600 11px var(--sans)}
.pvl{font:600 12px var(--sans);color:var(--acc-d);background:rgba(255,255,255,.75);border:1px solid var(--line);border-radius:99px;padding:5px 12px}
.pva{position:absolute;top:40%;z-index:3;width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:rgba(255,255,255,.92);cursor:pointer;font-size:20px;box-shadow:var(--sh)}.pva:first-child{left:-6px}.pva:last-child{right:-6px}
/* album 4 per halaman */
#agrid{grid-template-columns:repeat(4,1fr)}@media(max-width:700px){#agrid{grid-template-columns:repeat(2,1fr)}}
/* ===== Editor ramah HP: tab Isi / Pratinjau (CV & Photobooth) ===== */
.mtabs{display:none}
#pbbox,#cvbox{scroll-margin-top:90px}
@media(max-width:700px){
.mtabs{display:flex;gap:6px;position:sticky;top:72px;z-index:6;background:var(--bg);padding:8px 0;margin-bottom:8px}
.mtabs button{flex:1;padding:12px;border-radius:12px;border:1px solid var(--line);background:#fff;font:600 14px var(--sans);color:var(--ink);cursor:pointer}
.mtabs button.on{background:var(--ink);border-color:var(--ink);color:#fff}
#pbbox.v-p .fmp,#cvbox.v-p .fmp{display:none}
#pbbox.v-f .pvp,#cvbox.v-f .pvp{display:none}
#pbbox>:not(.lk) input,#pbbox>:not(.lk) select,#pbbox>:not(.lk) textarea,#cvbox>:not(.lk) input,#cvbox>:not(.lk) select,#cvbox>:not(.lk) textarea{font-size:16px;padding:12px}
#cvbox textarea{min-height:96px}
#pbbox .row:not(.lk),#cvbox .row:not(.lk){padding:12px}
#pbbox>:not(.lk) .btn,#cvbox>:not(.lk) .btn{min-height:44px}
#pbbox .cl button,#pbbox .sz button,#cvbox .cl button{padding:10px 12px;font-size:13px}
#cvbox .mk .row .btn{width:100%;margin:6px 0 0}
}
</style>`);

/* ---------- Sisipkan bagian halaman ---------- */
$('#maker').insertAdjacentHTML('afterend',`<section id="photobooth" class="alt"><div class="wrap"><span class="tag">Photobooth Maker</span><h2 class="split">Buat photobooth kamu sendiri</h2><div id="pbbox"></div></div></section><section id="cvmaker"><div class="wrap"><span class="tag">CV Maker</span><h2 class="split">Buat CV profesional</h2><div id="cvbox"></div></div></section>`);
document.querySelector('nav a[href="#maker"]').insertAdjacentHTML('afterend','<a href="#photobooth">Photobooth</a><a href="#cvmaker">CV</a>');
FL.pb='Photobooth';FL.cv='CV';
document.querySelector('#album small').textContent='Khusus pembeli polaroid & photobooth';

/* ---------- PREVIEW: satu tempat, bisa dibuka & digeser ---------- */
{const w=$('#swc').closest('section').querySelector('.wrap');[...w.children].forEach(c=>{if(!c.matches('.tag,.split'))c.remove()});w.querySelector('.split').textContent='Contoh semua produk';
 w.insertAdjacentHTML('beforeend',`<button class="btn g" id="pvt" onclick="pvTog()">Lihat contoh produk ▾</button><div id="pvb" style="display:none;margin-top:18px"><div class="flt" id="pvtabs"></div><div class="pvw"><button class="pva" onclick="pvGo(-1)">‹</button><div class="pvs" id="pvs" data-lenis-prevent></div><button class="pva" onclick="pvGo(1)">›</button></div></div>`)}
let pvT='pol',pvOpen=0;
const pvItem=(img,l,s)=>`<div class="pvi">${img}<span class="pvl">${l}</span>${s?`<small>${s}</small>`:''}</div>`;
function pvItems(t){
 if(t=='pol')return COLORS.map(c=>pvItem(`<div class="pm" style="background:${c[1]};width:92px;height:112px;padding:6px 6px 24px;box-sizing:border-box"><div style="background:#B7CBD0"></div></div>`,c[0],'Warna')).join('')+S.cfg.prods.filter(p=>p.t=='pol').map(p=>{const k=Math.min(13,170/p.h);return pvItem(`<div class="pm" style="width:${p.w*k}px;height:${p.h*k}px;padding:5px 5px 20px;box-sizing:border-box"><div style="background:#B7CBD0"></div></div>`,esc(p.n.replace('Polaroid ','')),p.w+'×'+p.h+' cm · '+rp(price(p)))}).join('');
 if(t=='pb')return Object.entries(LAY).map(([k,v])=>pvItem(`<img src="${pbThumb(k,1)}" style="height:190px;box-shadow:var(--sh)">`,v[0],v[3]+'×'+v[4]+' cm')).join('')+PCOL.map((c,i)=>pvItem(`<img src="${pbThumb('strip4',i)}" style="height:190px;box-shadow:var(--sh)">`,c[0],'Warna')).join('');
 return CVT.map(c=>pvItem(`<div class="cvth">${cvHTML({...SMP,tpl:c[0]})}</div>`,c[1])).join('')}
function pvR(){if(!pvOpen)return;$('#pvtabs').innerHTML=[['pol','Polaroid'],['pb','Photobooth'],['cv','CV']].map(([k,v])=>`<button class="${k==pvT?'on':''}" onclick="pvT='${k}';pvR();$('#pvs').scrollLeft=0">${v}</button>`).join('');$('#pvs').innerHTML=pvItems(pvT)}
function pvTog(){pvOpen=!pvOpen;$('#pvb').style.display=pvOpen?'block':'none';$('#pvt').textContent=pvOpen?'Tutup contoh ▴':'Lihat contoh produk ▾';if(pvOpen){pvR();gsap.from('#pvb',{opacity:0,y:20,duration:.5})}}
function pvGo(d){$('#pvs').scrollBy({left:d*300,behavior:'smooth'})}

/* ---------- PANDUAN: tombol yang bisa dibuka ---------- */
const GD={pol:['Panduan Polaroid',[['1 · PILIH','Pilih polaroid (warna default) atau polaroid custom, klik produk lalu checkout.'],['2 · BAYAR','Pilih metode (QRIS/DANA/OVO/SeaBank), klik tombol WhatsApp, invoice terkirim otomatis.'],['3 · KIRIM BUKTI','Transfer lalu kirim bukti ke WA. Admin memverifikasi.'],['4 · KODE AKSES','Admin mengirim kode akses. Masukkan di Polaroid Maker. Kode hanya membuka produk yang kamu beli.'],['5 · UPLOAD FOTO','Tambahkan fotomu ke polaroid.'],['6 · SIMPAN','Pilih Otomatis, Utuh, atau Manual agar foto tidak terpotong. Simpan HD atau cetak langsung sebelum waktu 10 menit habis.']]],
 pb:['Panduan Photobooth',[['1 · PILIH LAYOUT','Pilih produk Photobooth sesuai layout yang kamu mau (strip, grid, vintage, korean), lalu checkout.'],['2 · BAYAR','Pilih metode pembayaran, klik tombol WhatsApp, invoice terkirim otomatis.'],['3 · KIRIM BUKTI','Transfer lalu kirim bukti ke WA. Admin memverifikasi dan mengirim kode akses.'],['4 · BUKA MAKER','Masukkan kode di Photobooth Maker. Akses tanpa batas waktu, tapi hanya untuk 1 perangkat. Ganti perangkat? Hubungi admin untuk reset.'],['5 · ATUR','Pilih warna, atur ukuran, upload foto tiap bingkai, tambah teks dan stiker.'],['6 · SIMPAN','Simpan HD, cetak langsung, atau bagikan ke Album kapan saja.']]],
 cv:['Panduan CV',[['1 · PILIH TEMPLATE','Pilih produk CV sesuai template yang kamu suka, lalu checkout.'],['2 · BAYAR','Pilih metode pembayaran, klik tombol WhatsApp, invoice terkirim otomatis.'],['3 · KIRIM BUKTI','Transfer lalu kirim bukti ke WA. Admin memverifikasi dan mengirim kode akses.'],['4 · ISI CV','Masukkan kode di CV Maker (akses 40 menit, hanya 1 perangkat), lalu ketik data diri, pengalaman, pendidikan, dan keahlian. Di HP, pakai tab Isi / Edit dan Pratinjau.'],['5 · TANDA TANGAN','Gambar langsung dengan jari atau upload foto tanda tangan (otomatis transparan).'],['6 · UNDUH','Unduh sebagai PNG di HP atau PDF sebelum waktu 40 menit habis.']]]};
let gdK='';
{const w=$('#panduan .wrap');w.querySelector('.steps').remove();w.insertAdjacentHTML('beforeend',`<div class="flt" id="gdb">${Object.entries(GD).map(([k,v])=>`<button id="gd${k}" onclick="gdTog('${k}')">${v[0]}</button>`).join('')}</div><div id="gdc"></div>`)}
function gdTog(k){gdK=gdK==k?'':k;Object.keys(GD).forEach(x=>$('#gd'+x).classList.toggle('on',x==gdK));const c=$('#gdc');c.innerHTML=gdK?`<div class="steps">${GD[k][1].map(s=>`<div><b>${s[0]}</b><br>${s[1]}</div>`).join('')}</div>`:'';if(gdK)gsap.from('#gdc',{opacity:0,y:16,duration:.4})}

/* ---------- ALBUM: 4 foto per halaman ---------- */
renderAlbum=function(dir=0){const n=S.album.length,pg=Math.max(1,Math.ceil(n/4));ap=Math.min(ap,pg-1);
 $('#agrid').innerHTML=Array.from({length:4},(_,k)=>{const a=S.album[ap*4+k],rot=(k%2?1:-1)*1.5;
  if(!a){const w=8.8,h=10.7;return`<div class="cell"><figure class="ap em" style="width:min(100%,calc(var(--ch)*${(w/h).toFixed(3)}));aspect-ratio:${w}/${h}">${n?'':'Jadilah yang pertama'}</figure></div>`}
  return`<div class="cell"><figure class="ap" style="width:min(100%,calc(var(--ch)*${(a.w/a.h).toFixed(3)}));aspect-ratio:${a.w}/${a.h};transform:rotate(${rot}deg)"><div class="ph" style="background-image:url(${esc(a.img)})"></div><figcaption><b>${esc(a.name)}</b>${esc(a.cap)}</figcaption></figure></div>`}).join('');
 $('#apn').textContent=`Halaman ${ap+1} / ${pg}`;
 if(dir)gsap.fromTo('.cell',{opacity:0,y:30,rotateY:dir*25},{opacity:1,y:0,rotateY:0,stagger:.07,duration:.6,ease:'power3.out'})};
albPg=function(d){const pg=Math.max(1,Math.ceil(S.album.length/4));ap=(ap+d+pg)%pg;renderAlbum(d)};

/* ---------- Akses terpisah (kode Photobooth ≠ Polaroid ≠ CV) ---------- */
const AX={pb:{t:'pb',k:'pb',nm:'Photobooth',box:'#pbbox',code:localStorage.pbc||'',pid:localStorage.pbp||'',exp:0},cv:{t:'cv',k:'cv',nm:'CV',box:'#cvbox',code:localStorage.cvc||'',pid:localStorage.cvp||'',exp:0}};
const axSave=a=>{try{localStorage[a.k+'c']=a.code;localStorage[a.k+'p']=a.pid}catch(e){}};
const axClear=a=>{a.code='';a.pid='';a.exp=0;try{localStorage.removeItem(a.k+'c');localStorage.removeItem(a.k+'p')}catch(e){}};
const axHead=a=>`<div class="row"><span style="color:var(--gold)">● Akses aktif</span> · ${esc(P(a.pid)?.n)} <b id="lf${a.k}" style="margin-left:6px;color:var(--acc-d)"></b><br><button class="btn g" onclick="contact()">Hubungi Admin</button><button class="btn g" onclick="axOut('${a.k}')">Keluar</button></div>`;
function axR(a){if(!$(a.box))return;if(P(a.pid)?.t!=a.t){axLock(a);return}a.k=='pb'?pbR():cvR()}
function axLock(a){$(a.box).innerHTML=`<div class="row lk"><span class="tag">Akses terkunci</span><label>Kode akses ${a.nm}</label><input id="ax${a.k}" placeholder="Masukkan kode akses" onkeydown="if(event.key=='Enter')axGo('${a.k}')"><button class="btn gold" onclick="axGo('${a.k}')">Buka Akses</button> <button class="btn g" onclick="axMy('${a.k}')">Lihat kode saya</button><p style="margin:10px 0 6px">Belum punya kode? <a href="#produk" style="color:var(--gold)" onclick="flt='${a.t}';renderProds()">Bayar & beli akses</a></p><button class="btn g" onclick="contact()">Hubungi Admin</button></div>`}
/* kode salah tempat: server yang memeriksa jenis kode (want) sebelum timer & kunci perangkat berjalan */
const TNM={pol:'polaroid',tpl:'polaroid',pb:'Photobooth',cv:'CV',inv:'undangan'};
const axWrong=(t,nm)=>say('Kode akses '+(TNM[t]||'ini')+' tidak dapat digunakan di '+nm+'.','warning','Kode tidak cocok');
async function axGo(k,c0){const a=AX[k],c=(c0||$('#ax'+k).value).trim().toUpperCase();if(!c)return alert('Isi kode akses dulu.');
 try{const r=await api('verify',{code:c,did:DID,want:a.t}),t=P(r.pid)?.t;if(t!=a.t)return axWrong(t,a.nm);
  a.code=c;a.pid=r.pid;a.exp=r.left?Date.now()+r.left:0;axSave(a);axR(a)}catch(e){alert(e.message)}}
async function axMy(k){const a=AX[k],m=my();if(!m.length)return say('Belum ada pembelian di perangkat ini.','info','Kode tidak tersedia');
 try{const l=(await api('mycode',{invs:m.map(x=>x.inv),did:DID})).codes.filter(c=>{const o=m.find(x=>x.inv==c.inv);return o&&P(o.pid)?.t==a.t&&(!c.left||c.left>0)});
  if(!l.length)return say('Tidak ada kode aktif untuk '+a.nm+'. Jika waktu habis, hubungi admin.','info','Kode tidak tersedia');
  openM(`<h2>Kode saya</h2>${l.map(c=>`<div class="row"><b>${esc(c.item)}</b> · ${esc(c.inv)}<br><b style="font-size:22px;color:var(--acc-d)">${esc(c.code)}</b><br><button class="btn gold" onclick="closeM();axGo('${k}','${esc(c.code)}')">Pakai kode ini</button></div>`).join('')}`)}catch(e){alert(e.message)}}
async function axOut(k){const a=AX[k];if(!await ask(a.k=='pb'?'Kamu keluar dari Photobooth Maker. Kode tetap bisa dibuka lagi lewat Lihat kode saya. Pastikan hasil sudah disimpan.':'Kamu keluar dari CV Maker. Kode bisa dibuka lagi lewat Lihat kode saya, tapi hitungan waktu 40 menit tetap berjalan. Pastikan CV sudah diunduh.',{title:'Keluar dari '+a.nm+' Maker?',ok:'Ya, keluar',no:'Batal'}))return;
 axClear(a);if(k=='pb'){pb.imgs=[];pb.stk=[]}axR(a)}
setInterval(()=>{for(const a of [AX.pb,AX.cv]){if(!a.exp)continue;const ms=a.exp-Date.now(),e=$('#lf'+a.k);
 if(ms<=0){axClear(a);axR(a);say('Waktu akses '+a.nm+' sudah habis. '+(typeof THX!='undefined'?THX:''),'info','Waktu akses habis');continue}
 if(e){const s=Math.ceil(ms/1000);e.textContent='⏱ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}}},1000);
let axDone=0;
function axInit(){if(axDone)return;axDone=1;[AX.pb,AX.cv].forEach(a=>{if(a.code)api('verify',{code:a.code,did:DID}).then(r=>{a.pid=r.pid;a.exp=r.left?Date.now()+r.left:0;axSave(a);axR(a)}).catch(e=>{say(e.message,'warning','Akses ditutup');axClear(a);axR(a)});else axR(a)})}

/* ---------- Polaroid basic: 10 menit, tanpa klaim tambahan ---------- */
const _say=say;say=function(t,i,ti){return _say(t,i,ti)};
const _mkR=mkRender;mkRender=function(){const p=P(MK.pid);if(p&&(p.t=='pb'||p.t=='cv')){MK={code:'',pid:''};localStorage.removeItem('ac');localStorage.removeItem('acp');say('Kode akses '+(p.t=='pb'?'Photobooth':'CV')+' tidak dapat digunakan di Polaroid Maker.','warning','Kode tidak cocok')}_mkR()};
// Polaroid Maker: kirim want:'pol' agar kode Photobooth/CV ditolak server
unlock=async function(){const c=($('#ac')?.value||'').trim().toUpperCase();if(!c)return alert('Isi kode akses dulu.');
 try{const r=await api('verify',{code:c,did:DID,want:'pol'}),t=P(r.pid)?.t;if(t!='pol'&&t!='tpl')return axWrong(t,'Polaroid Maker');
  MK={code:c,pid:r.pid,exp:r.left?Date.now()+r.left:0};localStorage.ac=c;localStorage.acp=r.pid;mkRender()}catch(e){alert(e.message)}};
const _alb=albumForm;albumForm=function(cd,pre){_alb();if(typeof cd=='string')$('#ak').value=cd;if(pre){ai=pre;$('#apx').textContent='✓ Foto dipilih'}};

/* ---------- Katalog: tampilan produk pb & cv ---------- */
const tplName=k=>(CVT.find(t=>t[0]==k)||[])[1];
function pthumb(p){if(p.img)return null;
 if(p.t=='pb'&&LAY[p.lay])return`<img src="${pbThumb(p.lay,1)}" style="object-fit:contain;padding:10px;height:100%">`;
 if(p.t=='cv'&&tplName(p.tp))return`<div class="cvm">${cvHTML({...SMP,tpl:p.tp})}</div>`;return null}
function pfix(th,p){const t=pthumb(p);if(t)th.innerHTML=t;else if(!p.img&&th.querySelector('span'))th.querySelector('span').textContent=p.t=='pb'?'📸':'📄'}
const _rpd=renderProds;renderProds=function(){_rpd();document.querySelectorAll('#prods .card').forEach(c=>{const p=S.cfg.prods[+c.getAttribute('onclick').match(/\d+/)[0]];if(!p||(p.t!='pb'&&p.t!='cv'))return;
 pfix(c.querySelector('.th'),p);c.querySelector('small').textContent=p.t=='pb'?'PHOTOBOOTH · '+(LAY[p.lay]?LAY[p.lay][0].toUpperCase():'AKSES SEPUASNYA'):'CV · '+(tplName(p.tp)||'MAKER').toUpperCase()})};
const _det=detail;detail=function(i){_det(i);const p=S.cfg.prods[i],th=document.querySelector('#md .th');if(p&&th&&(p.t=='pb'||p.t=='cv'))pfix(th,p)};

/* ---------- PHOTOBOOTH ---------- */
const LAY={strip3:['3-Frame Photo Strip',1,3,5,15,0],strip4:['4-Frame Photo Strip',1,4,5,18,0],grid:['2x2 Photo Grid',2,2,10,12,0],vint:['Vintage Photobooth',1,4,5,17,'v'],kor:['Korean Self Photo',1,4,6,18,'k'],strip6:['6-Frame Photo Strip',2,3,8,18,0]};
const PCOL=[['Black & White','#ffffff','#111111','bw'],['Cream','#F1E6CC','#5b4a2c'],['Dusty Pink','#D9A8B3','#ffffff'],['Sage Green','#A9BBA0','#2f4a35'],['Baby Blue','#B5D7EC','#27506b'],['Black','#111111','#ffffff'],['White','#ffffff','#333333']];
const EMO=['❤️','⭐','✨','🎀','🌸','😍','😎','🥰','🎉','🐻','☁️','🍒','🦋','💖','🔥','🌈','🌟','🐰'];
let pb={lay:'strip3',col:1,w:5,h:15,imgs:[],cap:'KOELSTUDIO',font:'Georgia',size:30,it:true,bd:false,tc:'',stk:[],fit:'cover'};
const pbN=(v,d)=>Math.max(3,Math.min(40,+v||d));
function pbRender(cv,k,s){const[,C,R,,,sp]=LAY[s.lay],W=s.w*100,H=s.h*100,col=PCOL[s.col],g=cv.getContext('2d');cv.width=Math.round(W*k);cv.height=Math.round(H*k);g.setTransform(cv.width/W,0,0,cv.height/H,0,0);g.imageSmoothingQuality='high';
 const z0=s.size*W/500,ink=s.tc||col[2],m=Math.min(W,H)*.06,bot=Math.max(70,z0*2.2),gap=m*.6,cw=(W-2*m-(C-1)*gap)/C,ch=(H-2*m-bot-(R-1)*gap)/R;
 g.fillStyle=col[1];g.fillRect(0,0,W,H);
 if(sp=='v'){g.strokeStyle=col[2];g.globalAlpha=.55;g.lineWidth=3;g.strokeRect(10,10,W-20,H-20);g.lineWidth=1;g.strokeRect(20,20,W-40,H-40);g.globalAlpha=1}
 for(let i=0;i<C*R;i++){const x=m+(i%C)*(cw+gap),y=m+Math.floor(i/C)*(ch+gap),im=s.imgs[i];g.save();g.beginPath();sp=='k'&&g.roundRect?g.roundRect(x,y,cw,ch,Math.min(cw,ch)*.08):g.rect(x,y,cw,ch);g.clip();
  if(im){g.fillStyle='#0002';g.fillRect(x,y,cw,ch);const sc=s.fit=='contain'?Math.min(cw/im.width,ch/im.height):Math.max(cw/im.width,ch/im.height);g.drawImage(im,x+(cw-im.width*sc)/2,y+(ch-im.height*sc)/2,im.width*sc,im.height*sc)}
  else{const gr=g.createLinearGradient(x,y,x+cw,y+ch);gr.addColorStop(0,'#D5E3E6');gr.addColorStop(1,'#8FA9B0');g.fillStyle=gr;g.fillRect(x,y,cw,ch);g.fillStyle='#ffffff99';g.font=`${Math.min(cw,ch)*.28}px serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('📷',x+cw/2,y+ch/2)}
  if(col[3]=='bw'||sp=='v'){g.globalCompositeOperation='saturation';g.fillStyle='#000';g.fillRect(x,y,cw,ch);if(sp=='v'){g.globalCompositeOperation='multiply';g.fillStyle='#e2c79a';g.fillRect(x,y,cw,ch)}g.globalCompositeOperation='source-over'}
  g.restore()}
 g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';const F=z=>`${s.it?'italic ':''}${s.bd?'bold ':''}${z}px "${s.font}",serif`;let z=z0;g.font=F(z);const tw=g.measureText(s.cap||'').width,mw=W-2*m;if(tw>mw){z=Math.floor(z*mw/tw);g.font=F(z)}g.fillText(s.cap||'',W/2,H-m-bot/2);
 for(const t of s.stk){g.font=`${t.z}px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.fillText(t.e,t.x*W,t.y*H)}}
function pbD(){const c=$('#pcv');if(c)pbRender(c,Math.min(1,1000/(Math.max(pb.w,pb.h)*100)),pb)}
function pbLay(v){pb.lay=v;pb.w=LAY[v][3];pb.h=LAY[v][4];pbR()}
function pbPick(i){pick(d=>{const im=new Image();im.onload=()=>{pb.imgs[i]=im;pbR()};im.src=d},2048)}
function pbStk(e){pb.stk.push({e,x:.5,y:.5,z:Math.min(pb.w,pb.h)*25});pbD()}
function pbZ(f){const t=pb.stk[pb.stk.length-1];if(t){t.z*=f;pbD()}}
function pbR(){const a=AX.pb,p=P(a.pid);if(p.lay&&LAY[p.lay]&&pb.lay!=p.lay){pb.lay=p.lay;pb.w=LAY[p.lay][3];pb.h=LAY[p.lay][4];pb.imgs=[]}
 const L=LAY[pb.lay],n=L[1]*L[2];
 $('#pbbox').innerHTML=axHead(a)+`<div class="mk"><div style="text-align:center"><canvas id="pcv"></canvas><p style="font-size:12px;color:var(--mut)">Seret stiker di kanvas untuk memindahkan.</p></div><div>
 <label>Jenis photobooth</label>${p.lay?`<p style="margin-bottom:10px"><b>${L[0]}</b> <small style="color:var(--mut)">(sesuai produk yang dibeli)</small></p>`:`<select onchange="pbLay(this.value)">${Object.entries(LAY).map(([k,v])=>`<option value="${k}" ${k==pb.lay?'selected':''}>${v[0]}</option>`).join('')}</select>`}
 <label>Template warna</label><div class="cl">${PCOL.map((c,i)=>`<button class="${i==pb.col?'on':''}" onclick="pb.col=${i};pbR()">${c[0]}</button>`).join('')}</div>
 <label>Ukuran (cm): lebar × tinggi</label><div style="display:flex;gap:8px"><input type="number" min="3" max="40" step=".5" value="${pb.w}" oninput="pb.w=pbN(this.value,5);pbD()"><input type="number" min="3" max="40" step=".5" value="${pb.h}" oninput="pb.h=pbN(this.value,15);pbD()"></div>
 <label>Foto (${n} bingkai)</label><div class="sz">${Array.from({length:n},(_,i)=>`<button class="${pb.imgs[i]?'on':''}" onclick="pbPick(${i})">Foto ${i+1}${pb.imgs[i]?' ✓':''}</button>`).join('')}</div>
 <label style="display:block;margin-top:10px">Penyesuaian foto</label><div class="sz"><button class="${pb.fit=='cover'?'on':''}" onclick="pb.fit='cover';pbR()">Otomatis (isi)</button><button class="${pb.fit=='contain'?'on':''}" onclick="pb.fit='contain';pbR()">Utuh (tanpa potong)</button></div>
 <label>Teks bawah (opsional)</label><input maxlength="40" value="${esc(pb.cap)}" oninput="pb.cap=this.value;pbD()">
 <label>Font teks</label><select onchange="pb.font=this.value;pbD()">${FONTS.map(f=>`<option ${f==pb.font?'selected':''}>${f}</option>`).join('')}</select>
 <label>Ukuran teks</label><input type="range" min="14" max="80" value="${pb.size}" oninput="pb.size=+this.value;pbD()">
 <label>Warna teks</label><input type="color" value="${pb.tc||'#333333'}" oninput="pb.tc=this.value;pbD()">
 <div class="sz" style="margin-bottom:10px"><button class="${pb.it?'on':''}" onclick="pb.it=!pb.it;pbR()">Miring</button><button class="${pb.bd?'on':''}" onclick="pb.bd=!pb.bd;pbR()">Tebal</button></div>
 <label>Stiker & emoji</label><div class="cl">${EMO.map(e=>`<button style="font-size:20px" onclick="pbStk('${e}')">${e}</button>`).join('')}</div>
 <div class="sz" style="margin-bottom:10px"><button onclick="pbZ(1.2)">Stiker + besar</button><button onclick="pbZ(.8)">Stiker − kecil</button><button onclick="pb.stk.pop();pbD()">Hapus terakhir</button><button onclick="pb.stk=[];pbD()">Hapus semua</button></div>
 <label>Kualitas simpan</label><select id="pdpi"><option value="600">HD 600 DPI</option><option value="300">Standar cetak 300 DPI</option></select>
 <button class="btn gold" onclick="pbSave()">Simpan ke perangkat (HD)</button> <button class="btn g" onclick="pbPrint()">Cetak langsung</button> <button class="btn g" onclick="pbAlbum()">Bagikan ke Album</button></div></div>`;
 pbD();const cv=$('#pcv');let dr=null;const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 cv.onpointerdown=e=>{const[x,y]=pt(e),W=pb.w*100,H=pb.h*100;for(let i=pb.stk.length-1;i>=0;i--){const t=pb.stk[i];if(Math.hypot((x-t.x)*W,(y-t.y)*H)<t.z*.6){dr=t;pb.stk.push(pb.stk.splice(i,1)[0]);cv.setPointerCapture(e.pointerId);break}}};
 cv.onpointermove=e=>{if(!dr)return;const[x,y]=pt(e);dr.x=x;dr.y=y;pbD()};cv.onpointerup=()=>{dr=null}}
function pbExp(cb){if(!pb.imgs.some(Boolean))return alert('Tambahkan foto dulu.');const dpi=+$('#pdpi').value,c=document.createElement('canvas');pbRender(c,(pb.w/2.54*dpi)/(pb.w*100),pb);c.toBlob(b=>b.arrayBuffer().then(ab=>cb(setDpi(ab,dpi),dpi)),'image/png')}
function pbSave(){pbExp((b,dpi)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`KOELSTUDIO-photobooth-${pb.lay}-${pb.w}x${pb.h}cm-${dpi}dpi.png`;a.click()})}
function pbPrint(){pbExp(b=>{const r=new FileReader();r.onload=()=>{const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0';document.body.appendChild(f);f.onload=()=>setTimeout(()=>{f.contentWindow.focus();f.contentWindow.print()},400);f.srcdoc=`<style>@page{size:${pb.w}cm ${pb.h}cm;margin:0}html,body{margin:0}img{width:${pb.w}cm;height:${pb.h}cm;display:block}</style><img src="${r.result}">`};r.readAsDataURL(b)})}
function pbAlbum(){if(!pb.imgs.some(Boolean))return alert('Tambahkan foto dulu.');const c=document.createElement('canvas');pbRender(c,Math.min(1,1400/(Math.max(pb.w,pb.h)*100)),pb);albumForm(AX.pb.code,c.toDataURL('image/jpeg',.85))}
const PT={};function pbThumb(l,c){const key=l+c;if(PT[key])return PT[key];const s={lay:l,col:c,w:LAY[l][3],h:LAY[l][4],imgs:[],cap:'KOELSTUDIO',font:'Georgia',size:30,it:1,bd:0,tc:'',fit:'cover',stk:[{e:'✨',x:.8,y:.07,z:LAY[l][3]*14}]},cv=document.createElement('canvas');pbRender(cv,340/(s.h*100),s);return PT[key]=cv.toDataURL()}

/* ---------- CV MAKER ---------- */
const CVT=[['classic','Classic'],['modern','Modern Sidebar'],['minimal','Minimal'],['creative','Creative'],['elegant','Elegant'],['ats','Simple ATS']];
const CVC=['#3E7386','#1E2D33','#8A4A5E','#2f5a35','#7a5217','#4b3a7a'];
let CVD={tpl:'classic',acc:'#3E7386',photo:'',sig:'',sd:0,name:'',title:'',email:'',tel:'',addr:'',sum:'',skills:'',oth:'',city:'',exp:[{}],edu:[{}]};
const SMP={acc:'#3E7386',photo:'',demo:1,sig:'',name:'Nama Lengkap',title:'Posisi yang dilamar',email:'email@contoh.com',tel:'0812-3456-7890',addr:'Pekanbaru, Riau',sum:'Profesional yang disiplin, mudah beradaptasi, dan berorientasi pada hasil.',skills:'Komunikasi, Microsoft Office, Kerja Tim',oth:'',city:'',exp:[{role:'Staf Administrasi',co:'PT Contoh Maju',per:'2021 – 2024',desc:'Mengelola arsip dan laporan bulanan\nMembantu koordinasi antar divisi'}],edu:[{sch:'Universitas Riau',deg:'S1 Manajemen',per:'2017 – 2021'}]};
const nl=s=>esc(s).replace(/\n/g,'<br>');
function cvHTML(d){const side=d.tpl=='modern'||d.tpl=='creative',ph=d.tpl=='ats'?'':d.photo?`<img class="ph" src="${d.photo}">`:d.demo?'<div class="ph" style="background:#cfdde0"></div>':'',
 ct=[d.email,d.tel,d.addr].filter(Boolean).map(esc),SC=(t,b)=>b?`<section><h3>${t}</h3>${b}</section>`:'',
 ex=d.exp.filter(x=>x.role||x.co).map(x=>`<div class="it"><b>${esc(x.role)}</b>${x.co?' · '+esc(x.co):''}<i>${esc(x.per)}</i><p>${nl(x.desc)}</p></div>`).join(''),
 ed=d.edu.filter(x=>x.sch).map(x=>`<div class="it"><b>${esc(x.sch)}</b><i>${esc(x.per)}</i><p>${esc(x.deg)}</p></div>`).join(''),
 sk=d.skills.split(/[,\n]/).map(s=>s.trim()).filter(Boolean).map(s=>`<span class="sk">${esc(s)}</span>`).join(''),
 sg=(d.sig||d.city)?`<div class="sg">${d.city?`<p>${esc(d.city)}</p>`:''}${d.sig?`<img src="${d.sig}">`:'<div style="height:60px"></div>'}<b>${esc(d.name)}</b></div>`:'',
 main=SC('Profil',d.sum?`<p>${nl(d.sum)}</p>`:'')+SC('Pengalaman Kerja',ex)+SC('Pendidikan',ed)+(side?'':SC('Keahlian',sk))+SC('Sertifikat / Organisasi / Lainnya',d.oth?`<p>${nl(d.oth)}</p>`:'')+sg,
 nm=`<h1>${esc(d.name)||'Nama Lengkap'}</h1><h2>${esc(d.title)}</h2>`;
 return side?`<div class="cv side t-${d.tpl}" style="--a:${d.acc}"><aside>${ph}<h3>Kontak</h3>${ct.map(c=>`<p>${c}</p>`).join('')}${sk?`<h3>Keahlian</h3>${sk}`:''}</aside><main>${nm}${main}</main></div>`
 :`<div class="cv t-${d.tpl}" style="--a:${d.acc}"><div class="hd">${ph}<div>${nm}<p class="ct">${ct.join(' · ')}</p></div></div>${main}</div>`}
function cvD(){const w=$('#cvw'),p=$('#cvp');if(!p)return;p.innerHTML=cvHTML(CVD);if(!w.clientWidth)return;const s=Math.min(1,w.clientWidth/794);p.style.transform=`scale(${s})`;w.style.height=p.offsetHeight*s+'px'}
window.addEventListener('resize',()=>cvD());
function cvR(){const a=AX.cv,d=CVD,pr=P(a.pid);if(pr.tp&&tplName(pr.tp))d.tpl=pr.tp;
 const f=(l,k,ta)=>`<label>${l}</label>`+(ta?`<textarea rows="3" oninput="CVD.${k}=this.value;cvD()">${esc(d[k])}</textarea>`:`<input value="${esc(d[k])}" oninput="CVD.${k}=this.value;cvD()">`),
 it=(L,i,k,ph,ta)=>ta?`<textarea rows="3" placeholder="${ph}" oninput="CVD.${L}[${i}].${k}=this.value;cvD()">${esc(d[L][i][k]||'')}</textarea>`:`<input placeholder="${ph}" value="${esc(d[L][i][k]||'')}" oninput="CVD.${L}[${i}].${k}=this.value;cvD()">`;
 $('#cvbox').innerHTML=axHead(a)+`<div class="mk"><div><div id="cvw"><div id="cvp"></div></div></div><div>
 <label>Template CV</label>${pr.tp&&tplName(pr.tp)?`<p style="margin-bottom:10px"><b>${tplName(pr.tp)}</b> <small style="color:var(--mut)">(sesuai produk yang dibeli)</small></p>`:`<div class="cl">${CVT.map(t=>`<button class="${t[0]==d.tpl?'on':''}" onclick="CVD.tpl='${t[0]}';cvR()">${t[1]}</button>`).join('')}</div>`}
 <label>Warna aksen</label><div class="cl">${CVC.map(c=>`<button class="${c==d.acc?'on':''}" style="background:${c};width:34px;height:28px" onclick="CVD.acc='${c}';cvR()"></button>`).join('')}</div>
 <label>Foto (tidak dipakai di template ATS)</label><button class="btn g" onclick="pick(u=>{CVD.photo=u;cvD()},800)">Upload foto</button> <button class="btn g" onclick="CVD.photo='';cvD()">Hapus foto</button>
 ${f('Nama lengkap','name')}${f('Jabatan / posisi','title')}${f('Email','email')}${f('No. HP','tel')}${f('Alamat','addr')}${f('Profil singkat','sum',1)}
 <label>Pengalaman kerja</label>${d.exp.map((x,i)=>`<div class="row">${it('exp',i,'role','Posisi / jabatan')}${it('exp',i,'co','Perusahaan')}${it('exp',i,'per','Periode, mis. 2021 – 2024')}${it('exp',i,'desc','Tugas & pencapaian (satu baris per poin)',1)}<button class="btn g" onclick="CVD.exp.splice(${i},1);cvR()">Hapus</button></div>`).join('')}<button class="btn g" onclick="CVD.exp.push({});cvR()">+ Pengalaman</button>
 <label style="display:block;margin-top:12px">Pendidikan</label>${d.edu.map((x,i)=>`<div class="row">${it('edu',i,'sch','Sekolah / universitas')}${it('edu',i,'deg','Jurusan / gelar')}${it('edu',i,'per','Periode')}<button class="btn g" onclick="CVD.edu.splice(${i},1);cvR()">Hapus</button></div>`).join('')}<button class="btn g" onclick="CVD.edu.push({});cvR()">+ Pendidikan</button>
 <div style="height:12px"></div>${f('Keahlian (pisahkan dengan koma)','skills')}${f('Sertifikat / organisasi / lainnya','oth',1)}${f('Kota & tanggal (untuk tanda tangan)','city')}
 <label>Tanda tangan (gambar dengan jari / mouse)</label><canvas id="sgc"></canvas><br><button class="btn g" onclick="sgUp()">Upload foto tanda tangan</button> <button class="btn g" onclick="CVD.sig='';CVD.sd=0;cvR()">Hapus tanda tangan</button>
 <p style="font-size:12px;color:var(--mut);margin:6px 0 12px">Foto tanda tangan otomatis dibuat transparan (PNG) mengikuti latar CV.</p>
 <button class="btn gold" onclick="cvDl('png')">Unduh gambar (PNG, untuk HP)</button> <button class="btn gold" onclick="cvDl('pdf')">Unduh PDF</button></div></div>`;
 cvD();sgInit()}
function sgInit(){const c=$('#sgc');if(!c)return;const g=c.getContext('2d');c.width=480;c.height=180;g.lineWidth=4;g.lineCap=g.lineJoin='round';g.strokeStyle='#111';
 if(CVD.sig&&CVD.sd){const i=new Image();i.onload=()=>g.drawImage(i,0,0);i.src=CVD.sig}
 let on=0;const p=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.onpointerdown=e=>{on=1;c.setPointerCapture(e.pointerId);const[x,y]=p(e);g.beginPath();g.moveTo(x,y);g.lineTo(x+.1,y+.1);g.stroke()};
 c.onpointermove=e=>{if(!on)return;const[x,y]=p(e);g.lineTo(x,y);g.stroke()};
 c.onpointerup=()=>{if(!on)return;on=0;CVD.sig=c.toDataURL('image/png');CVD.sd=1;cvD()}}
function sgUp(){const f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=()=>{if(!f.files[0])return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
 const k=Math.min(1,600/im.width),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,c.width,c.height);
 const D=g.getImageData(0,0,c.width,c.height),a=D.data;let tr=0;for(let i=3;i<a.length;i+=4)if(a[i]<200){tr=1;break}
 if(!tr){const h=new Array(256).fill(0),L=i=>.3*a[i]+.59*a[i+1]+.11*a[i+2];for(let i=0;i<a.length;i+=4)h[Math.round(L(i))]++;let s=0,bg=255;const N=a.length/4;for(let v=0;v<256;v++){s+=h[v];if(s>=N*.9){bg=v;break}}bg=Math.max(bg,60);
  for(let i=0;i<a.length;i+=4){const l=L(i),al=Math.max(0,Math.min(1,(bg*.9-l)/(bg*.5)));a[i]*=.5;a[i+1]*=.5;a[i+2]*=.5;a[i+3]=Math.round(al*255)}g.putImageData(D,0,0)}
 CVD.sig=c.toDataURL('image/png');CVD.sd=0;cvR()};im.src=r.result};r.readAsDataURL(f.files[0])};f.click()}
const lib=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('Gagal memuat pustaka unduhan. Periksa koneksi.'));document.head.appendChild(s)});
async function cvDl(t){try{if(!window.html2canvas)await lib('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');if(t=='pdf'&&!window.jspdf)await lib('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
 if(!CVD.name.trim())return alert('Lengkapi nama dulu.');
 const c=await html2canvas($('#cvp'),{scale:2,backgroundColor:'#fff',useCORS:true,onclone:d=>{const bx=d.getElementById('cvbox');if(bx)bx.className='v-p';d.getElementById('cvp').style.transform='none';const w=d.getElementById('cvw');w.style.height='auto';w.style.overflow='visible'}}),nm='CV-'+CVD.name.trim().replace(/\s+/g,'-');
 if(t=='png'){c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nm+'.png';a.click()},'image/png');return}
 const pdf=new jspdf.jsPDF('p','mm','a4'),H=c.height*210/c.width,img=c.toDataURL('image/jpeg',.95);let y=0;for(;;){pdf.addImage(img,'JPEG',0,-y,210,H);y+=297;if(y>=H-1)break;pdf.addPage()}pdf.save(nm+'.pdf')}catch(e){alert(e.message)}}

/* ---------- Preview & init ---------- */
renderMisc=function(){pvR();axInit()};

/* ---------- ADMIN: produk Photobooth & CV otomatis + pencarian pesanan ---------- */
function seedProds(){let ch=0;const P0=S.cfg.prods;
 [['pb','lay',Object.keys(LAY)],['cv','tp',CVT.map(t=>t[0])]].forEach(([t,f,keys])=>{
  const nm=k=>t=='pb'?'Photobooth · '+LAY[k][0]:'CV · '+tplName(k);
  P0.filter(p=>p.t==t&&!p[f]).forEach(p=>{const k=keys.find(k=>!P0.some(q=>q.t==t&&q[f]==k));if(k){p[f]=k;p.n=nm(k);if(t=='pb'){p.w=LAY[k][3];p.h=LAY[k][4]}ch=1}});
  keys.forEach(k=>{if(!P0.some(p=>p.t==t&&p[f]==k)){P0.push(t=='pb'?{id:'pb-'+k,t:'pb',lay:k,n:nm(k),p:15000,d:0,w:LAY[k][3],h:LAY[k][4],desc:'Akses Photobooth Maker tanpa batas waktu di 1 perangkat untuk layout '+LAY[k][0]+'. Ukuran bisa diatur, plus teks dan stiker.',img:''}:{id:'cv-'+k,t:'cv',tp:k,n:nm(k),p:20000,d:0,w:21,h:29.7,desc:'Buat CV dengan template '+tplName(k)+'. Isi sendiri, tambah foto dan tanda tangan, unduh PNG atau PDF. Akses 40 menit di 1 perangkat.',img:''});ch=1}})});
 if(ch){sv();rall();renderProds()}}
admR=function(){seedProds();const T={o:'Pesanan',b:'Pembayaran',p:'Produk',m:'Banner',r:'Ulasan & Ticker',a:'Album',u:'Popup',s:'Pengaturan'};
 openM(`<h2>Dashboard Admin <button class="btn g" onclick="sessionStorage.removeItem('pin');closeM()">Keluar</button></h2><div class="tabs">${Object.entries(T).map(([k,v])=>`<button class="btn ${k==tab?'gold':'g'}" onclick="tab='${k}';admR()">${v}</button>`).join('')}</div><small id="svs" style="color:var(--gold)"></small><div id="ab">Memuat…</div>`,'adm');fill()};
let ordS='';
const ordTxt=r=>{const c=r.cloneNode(true);c.querySelectorAll('select,button').forEach(x=>x.remove());return c.textContent.toLowerCase()};
function ordQ(v){ordS=v;const q=v.trim().toLowerCase();document.querySelectorAll('#ol>.row').forEach(r=>r.style.display=!q||ordTxt(r).includes(q)?'':'none')}
const _ao=AB.o;
AB.o=async()=>{const h=await _ao(),t=document.createElement('template');t.innerHTML=h;
 const rows=[...t.content.children].filter(e=>e.classList.contains('row')),q=ordS.trim().toLowerCase();rows.forEach(r=>{if(q&&!ordTxt(r).includes(q))r.style.display='none'});
 return`<input placeholder="🔍 Cari nama, WhatsApp, invoice, atau kode akses" value="${esc(ordS)}" oninput="ordQ(this.value)"><div id="ol">${rows.map(r=>r.outerHTML).join('')||'Belum ada pesanan.'}</div>`};

/* ---------- Tampilan HP: tab Isi / Pratinjau untuk CV & Photobooth ---------- */
const TB={pbbox:'f',cvbox:'f'};
function mkTb(id,t,q){TB[id]=t;const b=$('#'+id);if(!b)return;b.classList.toggle('v-p',t=='p');b.classList.toggle('v-f',t!='p');
 b.querySelectorAll('.mtabs button').forEach(x=>x.classList.toggle('on',x.dataset.t==t));
 id=='cvbox'?cvD():pbD();if(!q)b.scrollIntoView({block:'start'})}
function mkTab(id){const b=$('#'+id),mk=b&&b.querySelector('.mk');if(!mk)return;
 mk.children[0].classList.add('pvp');mk.children[1].classList.add('fmp');
 if(!b.querySelector('.mtabs'))mk.insertAdjacentHTML('beforebegin',`<div class="mtabs"><button data-t="f" onclick="mkTb('${id}','f')">✏️ Isi / Edit</button><button data-t="p" onclick="mkTb('${id}','p')">👁 Pratinjau</button></div>`);
 mkTb(id,TB[id],1)}
const _cvR2=cvR;cvR=function(){_cvR2();mkTab('cvbox')};
const _pbR2=pbR;pbR=function(){_pbR2();mkTab('pbbox')};

/* ---------- Kotak "Akses terkunci" Photobooth & CV: ukuran mengikuti Polaroid ----------
   (aturan ukuran HP di atas sengaja tidak berlaku untuk .lk, jadi tombol & input
    memakai gaya bawaan yang sama dengan kotak Polaroid) */

/* ---------- v4: paksa ukuran kotak terkunci Photobooth & CV = Polaroid ----------
   Menyalin ukuran asli (font, padding, tinggi, lebar, sudut) dari kotak Polaroid
   langsung di browser, jadi CSS lain di index.html tidak bisa menimpanya. */
document.head.insertAdjacentHTML('beforeend',`<style>
#pbbox .lk,#cvbox .lk{max-width:440px}
#pbbox .lk .btn,#cvbox .lk .btn{display:inline-block!important;width:auto!important;min-height:0!important}
#pbbox .lk input,#cvbox .lk input{width:100%!important;box-sizing:border-box!important}
</style>`);
const LKP=['font-size','font-weight','font-family','line-height','padding','height','min-height','border-radius','margin','letter-spacing','box-sizing'];
function lkCopy(src,dst,extra){if(!src||!dst)return;const cs=getComputedStyle(src);LKP.forEach(p=>dst.style.setProperty(p,cs.getPropertyValue(p),'important'));if(extra)for(const k in extra)dst.style.setProperty(k,extra[k],'important')}
function lkMatch(){const ac=document.querySelector('#mkbox #ac');if(!ac)return;ac.placeholder='Masukkan kode akses';
 const src=ac.closest('.row')||ac.parentElement,sw=Math.round(src.getBoundingClientRect().width);
 const sb=[...src.querySelectorAll('.btn')],sIn=src.querySelector('input'),sLb=src.querySelector('label'),sP=src.querySelector('p'),
  sMain=sb.find(b=>b.classList.contains('gold'))||sb[0],sSec=sb.find(b=>b!==sMain)||sb[1]||sb[0];
 ['#pbbox','#cvbox'].forEach(id=>{const r=document.querySelector(id+' .lk');if(!r)return;
  lkCopy(src,r,{width:'100%','max-width':(sw||440)+'px'});
  lkCopy(sIn,r.querySelector('input'),{width:'100%'});lkCopy(sLb,r.querySelector('label'));lkCopy(sP,r.querySelector('p'));
  r.querySelectorAll('.btn').forEach(b=>lkCopy(b.classList.contains('gold')?sMain:sSec,b,{display:'inline-block',width:'auto'}))})}
const _axLock4=axLock;axLock=function(a){_axLock4(a);requestAnimationFrame(lkMatch)};
const _mkR4=mkRender;mkRender=function(){_mkR4();requestAnimationFrame(lkMatch)};
window.addEventListener('resize',()=>requestAnimationFrame(lkMatch));
window.addEventListener('load',()=>setTimeout(lkMatch,300));
console.log('koel-addon v5 aktif');

/* ---------- v6: pratinjau CV pas di layar HP + petunjuk isian ----------
   Penyebab pratinjau kebesaran: kolom grid ikut melebar 794px (lebar A4),
   jadi skala dihitung 1. min-width:0 membuat kolom ikut lebar layar. */
document.head.insertAdjacentHTML('beforeend',`<style>
#cvbox .mk>*,#pbbox .mk>*{min-width:0}
#cvw{max-width:100%}
#cvbox .hint{font-size:12px;color:var(--mut);margin:-2px 0 8px}
</style>`);
const _cvD6=cvD;cvD=function(){_cvD6();const w=$('#cvw'),p=$('#cvp');if(!w||!p||!w.clientWidth)return;
 const s=Math.min(1,w.clientWidth/794);p.style.transform=`scale(${s})`;w.style.height=p.offsetHeight*s+'px'};
const _mkTb6=mkTb;mkTb=function(id,t,q){_mkTb6(id,t,q);requestAnimationFrame(()=>id=='cvbox'?cvD():pbD())};
const CVH={skills:['Contoh: Microsoft Office, Komunikasi, Desain Canva','Tampil sebagai label keahlian di CV. Pisahkan tiap keahlian dengan koma.'],
 oth:['Contoh: Sertifikat TOEFL 550 (2023)\nAnggota OSIS 2016 – 2017','Tampil di bagian "Sertifikat / Organisasi / Lainnya". Satu baris per poin.'],
 city:['Contoh: Medan, 14 Desember 2026','Ditulis di atas tanda tangan, di bagian bawah CV.']};
const _cvR6=cvR;cvR=function(){_cvR6();
 document.querySelectorAll('#cvbox .fmp input,#cvbox .fmp textarea').forEach(el=>{const m=(el.getAttribute('oninput')||'').match(/^CVD\.(\w+)=/);const h=m&&CVH[m[1]];
  if(h&&!el.dataset.h){el.dataset.h=1;el.placeholder=h[0];el.insertAdjacentHTML('afterend',`<p class="hint">${h[1]}</p>`)}});
 const sg=$('#sgc');if(sg&&!sg.dataset.h){sg.dataset.h=1;sg.insertAdjacentHTML('beforebegin','<p class="hint">Coret langsung di kotak putih ini, tanda tangan otomatis muncul di CV. Tidak wajib upload.</p>')}
 requestAnimationFrame(cvD)};
console.log('koel-addon v6 aktif');

/* ---------- v7: label selalu di baris sendiri (mis. "Nama lengkap" setelah tombol foto) ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
#cvbox label,#pbbox label{display:block!important}
#cvbox .btn+label,#pbbox .btn+label{margin-top:16px!important}
</style>`);
console.log('koel-addon v7 aktif');

/* ---------- v8: pratinjau CV pasti muat di layar + bisa digeser ----------
   Skala dihitung dari lebar kotak #cvbox (selalu selebar layar), bukan dari kolom
   pratinjau. Kalau tetap kelebihan, pratinjau bisa digeser (overflow:auto). */
document.head.insertAdjacentHTML('beforeend',`<style>
#cvbox .mk{min-width:0;max-width:100%}
#cvbox .mk>*{min-width:0!important;max-width:100%!important}
#cvw{width:100%!important;max-width:100%!important;overflow:auto!important;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y pinch-zoom}
</style>`);
cvD=function(){const w=$('#cvw'),p=$('#cvp'),bx=$('#cvbox');if(!p)return;p.innerHTML=cvHTML(CVD);
 const W=Math.min(w.clientWidth||9999,bx?bx.clientWidth:9999);if(!W||W==9999)return;
 const s=Math.min(1,W/794);p.style.transform=`scale(${s})`;p.style.transformOrigin='0 0';
 w.style.height=Math.ceil(p.offsetHeight*s)+'px';w.style.width=Math.ceil(794*s)+'px'};


/* ---------- v9: tombol "Salin" untuk kode akses di Dashboard Admin ----------
   Setiap kode akses (mis. AK-7F3K9Q) yang tampil di Admin otomatis diberi tombol Salin,
   baik di teks pesanan maupun di kolom input setelah membuat kode. */
document.head.insertAdjacentHTML('beforeend',`<style>
.cpb{display:inline-block;margin-left:6px;padding:3px 10px;border-radius:99px;border:1px solid var(--acc,#3E7386);background:#fff;color:var(--acc-d,#2c5563);font:600 12px var(--sans,Arial);cursor:pointer;vertical-align:middle;white-space:nowrap}
.cpb.ok{background:var(--acc,#3E7386);color:#fff}
</style>`);
const CODE_RE=/\b(?!INV)[A-Z]{2,5}-(?=[A-Z0-9]*[A-Z])(?=[A-Z0-9]*\d)[A-Z0-9]{4,12}\b/g;
async function cpCode(b,c){try{await navigator.clipboard.writeText(c)}catch(e){const t=document.createElement('textarea');t.value=c;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}
 b.textContent='✓ Tersalin';b.classList.add('ok');setTimeout(()=>{b.textContent='Salin';b.classList.remove('ok')},1500)}
const cpBtn=c=>{const b=document.createElement('button');b.type='button';b.className='cpb';b.textContent='Salin';b.onclick=e=>{e.preventDefault();e.stopPropagation();cpCode(b,c)};return b};
function cpScan(root){if(!root)return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest('.cpb,.cpw,script,style,button,option,textarea,select'))return 2;CODE_RE.lastIndex=0;return CODE_RE.test(n.nodeValue)?1:2}});
 const ns=[];while(tw.nextNode())ns.push(tw.currentNode);
 ns.forEach(n=>{const f=document.createDocumentFragment();let last=0,m;const v=n.nodeValue;CODE_RE.lastIndex=0;
  while((m=CODE_RE.exec(v))){f.append(v.slice(last,m.index));const w=document.createElement('span');w.className='cpw';w.textContent=m[0];w.append(cpBtn(m[0]));f.append(w);last=m.index+m[0].length}
  f.append(v.slice(last));n.replaceWith(f)});
 root.querySelectorAll('input').forEach(i=>{CODE_RE.lastIndex=0;const v=(i.value||'').trim();
  if(i.nextElementSibling?.classList.contains('cpb'))return;if(v&&CODE_RE.test(v)){const b=cpBtn('');b.onclick=e=>{e.preventDefault();cpCode(b,i.value.trim())};i.after(b)}})}
let cpT=0;new MutationObserver(()=>{clearTimeout(cpT);cpT=setTimeout(()=>{const ab=document.getElementById('ab');if(ab)cpScan(ab)},120)}).observe(document.body,{childList:true,subtree:true,characterData:true});


/* ---------- v10: pratinjau CV di HP — skala dari lebar layar + bebas dari Lenis ----------
   Lenis (smooth scroll) menahan sentuhan, jadi pratinjau diberi data-lenis-prevent.
   Skala dihitung dari lebar layar HP langsung, lalu dicek ulang tiap ada perubahan ukuran. */
document.head.insertAdjacentHTML('beforeend',`<style>
#cvw{position:relative;margin:0 auto}
#cvp{position:absolute;left:0;top:0}
</style>`);
function cvFit(){const w=$('#cvw'),p=$('#cvp'),bx=$('#cvbox');if(!w||!p||!bx)return;
 w.setAttribute('data-lenis-prevent','');
 const r=bx.getBoundingClientRect(),avail=Math.min(bx.clientWidth||innerWidth,innerWidth-Math.max(0,r.left)*2,document.documentElement.clientWidth-Math.max(0,r.left)*2);
 if(avail<=0)return;const s=Math.min(1,avail/794);
 p.style.setProperty('transform',`scale(${s})`,'important');p.style.transformOrigin='0 0';
 w.style.setProperty('width',Math.floor(794*s)+'px','important');w.style.setProperty('height',Math.ceil(p.scrollHeight*s)+'px','important');w.style.setProperty('overflow','hidden','important')}
const _cvD10=cvD;cvD=function(){_cvD10();cvFit();requestAnimationFrame(cvFit)};
window.addEventListener('resize',cvFit);window.addEventListener('orientationchange',()=>setTimeout(cvFit,300));
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.mtabs'))setTimeout(cvFit,50)});
if(window.ResizeObserver){let ro=null;new MutationObserver(()=>{const b=$('#cvbox');if(b&&!ro){ro=new ResizeObserver(()=>cvFit());ro.observe(b)}}).observe(document.body,{childList:true,subtree:true})}
console.log('koel-addon v10 aktif');

/* ---------- v11: jarak antar tombol CV (tanda tangan, unduh, foto) supaya tidak menempel ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
#cvbox button[onclick^="sgUp"],#cvbox button[onclick^="CVD.sig=''"],
#cvbox button[onclick^="pick(u=>{CVD.photo"],#cvbox button[onclick^="CVD.photo=''"]{margin:6px 8px 6px 0!important}
#cvbox button[onclick^="cvDl"]{margin:8px 8px 8px 0!important}
#cvbox button[onclick^="cvDl('png')"]{margin-top:14px!important}
</style>`);
console.log('koel-addon v11 aktif');


/* ---------- v12: "Lihat kode saya" di Polaroid Maker hanya menampilkan kode Polaroid ----------
   (kode Photobooth & CV tetap muncul di bagiannya masing-masing) */
const isPolCode=c=>{const o=my().find(x=>x.inv==c.inv),t=o&&P(o.pid)?.t;return t=='pol'||t=='tpl'};
const polActive=()=>MYC.filter(c=>(!c.until||c.until>Date.now())&&isPolCode(c));
const _mcLoad12=mcLoad;mcLoad=async function(){await _mcLoad12();const b=$('#vc');if(b)b.style.display=polActive().length?'':'none'};
showMyCode=function(){const l=polActive();
 if(!l.length)return say('Tidak ada kode aktif untuk Polaroid. Kalau waktu habis, hubungi admin.','info','Kode tidak tersedia');
 openM(`<h2>Kode saya</h2>${l.map(c=>`<div class="row"><b>${esc(c.item)}</b> · ${esc(c.inv)}<br><b style="font-size:22px;color:var(--acc-d)">${esc(c.code)}</b><br><button class="btn gold" onclick="useCode('${esc(c.code)}')">Pakai kode ini</button></div>`).join('')}`)};
console.log('koel-addon v12 aktif');

/* ---------- v13: Kode akses Polaroid = tampilan Photobooth · Salin hanya untuk kode akses ---------- */
// 1. Kotak terkunci Polaroid: label "Kode akses Polaroid" + tombol "Lihat kode saya" selalu tampil (sama seperti Photobooth)
const _mkR13=mkRender;mkRender=function(){_mkR13();const ac=document.querySelector('#mkbox #ac');if(!ac)return;
 const lb=ac.previousElementSibling;if(lb&&lb.tagName=='LABEL')lb.textContent='Kode akses Polaroid';
 ac.placeholder='Masukkan kode akses';const v=$('#vc');if(v)v.style.display=''};
const _mcLoad13=mcLoad;mcLoad=async function(){await _mcLoad13();const v=$('#vc');if(v)v.style.display=''};
showMyCode=(f=>async function(){await mcLoad();return f()})(showMyCode);
// v14: tombol "Lihat kode saya" Polaroid dikunci selalu tampil (tidak berkedip saat data kode dimuat ulang)
document.head.insertAdjacentHTML('beforeend','<style>#mkbox #vc{display:inline-block!important}</style>');

// 2. Admin: tombol Salin hanya di sebelah kode akses (bukan invoice), berlaku untuk semua format kode
cpScan=function(root){if(!root)return;
 root.querySelectorAll('button[onclick^="mkCode"]').forEach(btn=>{const b=btn.nextElementSibling;
  if(!b||b.tagName!='B')return;const c=b.textContent.trim();if(!c)return;
  if(b.nextElementSibling&&b.nextElementSibling.classList.contains('cpb'))return;b.after(cpBtn(c))})};

// 3. Notifikasi WA menyebut jenis kode sesuai produk (Polaroid / Photobooth / CV)
notif=function(inv){const o=A.o.find(x=>x.inv==inv),m={pending:'sedang menunggu verifikasi',berhasil:'BERHASIL',selesai:'SELESAI',gagal:'GAGAL, silakan hubungi admin'},
 t0=P(o.pid)?.t,nm=t0=='pb'?'Photobooth':t0=='cv'?'CV':'Polaroid';
 let t=`Halo ${o.name}, pembayaran invoice ${o.inv} (${o.item}) ${m[o.st]}.`;if(o.code)t+=`\nKode akses ${nm} kamu: ${o.code}`;
 window.open(`https://wa.me/${String(o.wa).replace(/^0/,'62')}?text=${encodeURIComponent(t)}`,'_blank')};
console.log('koel-addon v14 aktif');


/* ---------- v15: RIWAYAT baru — kode akses, sisa waktu, Buka Maker, Bayar sekarang, Beli lagi, filter ----------
   Kode akses hanya dikirim server ke perangkat pembeli (perangkat yang memesan / yang sudah membuka kode). */
document.head.insertAdjacentHTML('beforeend',`<style>
#hflt{margin:8px 0 14px}#hflt button{padding:6px 14px;font-size:12.5px}
.hrw{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin-bottom:12px;font:14px/1.55 var(--sans)}
.hrw .hh{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.hrw .hm{color:var(--mut);font-size:12.5px;margin-top:2px}
.hst{font:700 11px var(--sans);padding:4px 11px;border-radius:99px;white-space:nowrap;flex:none}
.hst.ok{background:#DDF1E4;color:#23774A}.hst.pd{background:#FBF0D6;color:#8A5A0B}.hst.no{background:#F6DDE0;color:#9B2C3B}
.hcd{display:flex;align-items:center;gap:10px;background:var(--bg);border-radius:12px;padding:10px 12px;margin:10px 0 6px}
.hcd b{flex:1;font:600 18px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.06em;color:var(--ink);overflow-wrap:anywhere}
.hcd .cpb{margin:0}
.hnt{color:var(--mut);font-size:12.5px;margin:8px 0 4px}
.hbt{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.hbt .btn{padding:8px 16px;font-size:13px;margin:0}
@media(max-width:700px){.hbt .btn{flex:1 1 auto}.hcd b{font-size:16px}}
</style>`);
let hf='all',HR=[],hT=0;
const hGrp=pid=>{const t=P(pid)?.t;return t=='tpl'?'pol':t};
const MKN={pol:['Polaroid Maker','#maker'],pb:['Photobooth','#photobooth'],cv:['CV Maker','#cvmaker']};
const HSTN={pending:['Menunggu bayar','pd'],berhasil:['Berhasil','ok'],selesai:['Selesai','ok'],gagal:['Gagal','no']};
hist=function(){hf='all';openM(`<h2>Riwayat Pembelian</h2><div class="flt" id="hflt"></div><div id="hr">Memuat…</div><div class="row" style="margin-top:14px"><label>Pesanan tidak muncul?</label><p style="font-size:13px;color:var(--mut);margin:4px 0 10px">Riwayat diperbarui otomatis. Kalau pesananmu belum muncul, tekan Refresh atau hubungi admin.</p><button class="btn g" id="hrf" onclick="hRefresh()">↻ Refresh</button> <button class="btn g" onclick="contact()">Hubungi Admin</button></div>`);loadHist()};
loadHist=async function(){const m=my(),el=$('#hr');if(!el)return;
 if(!m.length){$('#hflt').innerHTML='';el.innerHTML='<p style="color:var(--mut)">Belum ada pembelian di perangkat ini.</p>';return}
 try{HR=(await api('mine',{invs:m.map(x=>x.inv),did:DID})).orders.map(o=>({...o,until:o.left?Date.now()+o.left:0}));hRender()}catch(e){el.textContent=e.message}};
function hTime(o){if(o.free)return'∞ Tanpa batas waktu · 1 perangkat';
 if(!o.started)return`⏱ Akses ${o.dur} menit, mulai dihitung saat kode dibuka`;
 const ms=o.until-Date.now();if(ms<=0)return'⏱ Waktu akses sudah habis';const s=Math.ceil(ms/1000);return`⏱ Sisa waktu ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
function hRow(o){const g=hGrp(o.pid),mk=MKN[g],[sn,sc]=HSTN[o.st]||[o.st,'pd'],paid=OK.includes(o.st),i=S.cfg.prods.findIndex(p=>p.id==o.pid),
 inv=esc(o.inv),beli=i>=0?`<button class="btn g" onclick="hBuy('${esc(o.pid)}')">Beli lagi</button>`:'',
 ul=`<button class="btn g" onclick="reviewForm('${esc(o.pid)}','${inv}')">Beri ulasan</button>`,ha=`<button class="btn g" onclick="contact('${inv}')">Hubungi admin</button>`;
 let mid='',bt='';
 if(o.st=='pending'){mid='<p class="hnt">Kode akses muncul di sini setelah admin mengonfirmasi pembayaran.</p>';bt=`<button class="btn gold" onclick="hPay('${inv}')">Bayar sekarang</button>${ha}`}
 else if(o.st=='gagal'){mid='<p class="hnt">Pembayaran tidak terverifikasi. Hubungi admin bila kamu sudah transfer.</p>';bt=ha+beli}
 else if(g=='inv'){mid='<p class="hnt">Hubungi admin untuk request desain undanganmu.</p>';bt=ha+ul}
 else{const live=o.free||!o.started||o.until>Date.now();
  if(o.cs=='ok'){mid=`<div class="hcd"><b>${esc(o.code)}</b><button type="button" class="cpb" onclick="cpCode(this,'${esc(o.code)}')">Salin</button></div><p class="hnt hcd-t" data-inv="${inv}">${hTime(o)}</p>`;
   bt=(mk&&live?`<button class="btn gold" onclick="hOpen('${inv}')">Buka ${mk[0]}</button>`:'')+beli+ul+(live?'':ha)}
  else{mid=`<p class="hnt">${{none:'Admin sedang menyiapkan kode aksesmu.',old:'Kode akses lama sudah tidak berlaku. Hubungi admin untuk kode baru.',other:'Kode sudah dipakai di perangkat lain. Hubungi admin bila kamu ganti perangkat.',hidden:'Kode akses hanya tampil di perangkat pembeli. Cek WhatsApp dari admin.'}[o.cs]||''}</p>`;bt=ha+beli+ul}}
 return`<div class="hrw"><div class="hh"><div><b>${esc(o.item)}</b> · ${rp(o.total)}<div class="hm">${inv} · ${esc(o.date)} · ${esc(o.pm)}</div></div><span class="hst ${sc}">${sn}</span></div>${mid}<div class="hbt">${bt}</div></div>`}
function hRender(){const f=$('#hflt'),el=$('#hr');if(!el)return;
 f.innerHTML=[['all','Semua'],['pol','Polaroid'],['pb','Photobooth'],['cv','CV']].map(([k,v])=>`<button class="${k==hf?'on':''}" onclick="hf='${k}';hRender()">${v}</button>`).join('');
 const l=HR.filter(o=>hf=='all'||hGrp(o.pid)==hf);el.innerHTML=l.map(hRow).join('')||'<p style="color:var(--mut)">Tidak ada pesanan untuk kategori ini.</p>'}
clearInterval(hT);hT=setInterval(()=>{document.querySelectorAll('#hr .hcd-t').forEach(e=>{const o=HR.find(x=>x.inv==e.dataset.inv);if(o)e.textContent=hTime(o)})},1000);
function hGo(sel){const t=document.querySelector(sel);if(!t)return;if(typeof lenis!='undefined'&&lenis.scrollTo)lenis.scrollTo(t,{offset:-70});else t.scrollIntoView({behavior:'smooth'})}
async function hOpen(inv){const o=HR.find(x=>x.inv==inv);if(!o||!o.code)return;const g=hGrp(o.pid),mk=MKN[g];closeM();
 if(g=='pb'||g=='cv'){await axGo(g,o.code);setTimeout(()=>hGo(mk[1]),150);return}
 try{const r=await api('verify',{code:o.code,did:DID,want:'pol'});MK={code:o.code,pid:r.pid,exp:r.left?Date.now()+r.left:0};localStorage.ac=o.code;localStorage.acp=r.pid;mkRender();setTimeout(()=>hGo(mk[1]),150)}catch(e){alert(e.message)}}
function hBuy(pid){const i=S.cfg.prods.findIndex(p=>p.id==pid);if(i<0)return alert('Produk ini sudah tidak tersedia.');checkout(i)}
async function hPay(inv){const o=HR.find(x=>x.inv==inv);if(!o)return;await syncPay();
 const k=S.cfg.pay.findIndex(m=>m.n==o.pm&&!m.off),m=S.cfg.pay[k];
 const t=`*INVOICE KOELSTUDIO*\nInvoice: ${o.inv}\nProduk: ${o.item}\nTotal: ${rp(o.total)}\nMetode: ${o.pm}\nTanggal: ${o.date}\n\nSaya sudah/akan transfer. Bukti transfer saya kirim di chat ini.`,link=`https://wa.me/${WA()}?text=${encodeURIComponent(t)}`;
 openM(`<h2>Bayar pesanan</h2><div class="row"><b>${esc(o.item)}</b><br>Invoice <b style="color:var(--gold)">${esc(o.inv)}</b> · Total <b>${rp(o.total)}</b></div>
 ${m?`<div class="row"><b>${esc(m.n)}</b><br>${esc(m.d)}${m.qris?`<div id="qrx" style="margin-top:8px"></div><small style="color:var(--mut)">Nominal otomatis: <b>${rp(o.total)}</b></small>`:(m.img?`<br><img src="${esc(m.img)}" style="max-width:220px;margin-top:8px;border-radius:8px">`:'')}</div>`:`<div class="row" style="color:#9B2C3B">Metode ${esc(o.pm)} sedang tidak tersedia. Hubungi admin untuk metode lain.</div>`}
 <p style="margin:8px 0;font-size:13.5px">Setelah transfer, kirim invoice dan bukti transfer ke WhatsApp admin.</p>
 <a class="btn gold" style="display:inline-block;text-decoration:none" href="${link}" target="_blank">Kirim Invoice via WhatsApp</a> <button class="btn g" onclick="hist()">‹ Kembali ke Riwayat</button>`);
 if(m&&m.qris)drawQris(m,o.total)}
// v16: Riwayat diperbarui otomatis tiap 8 detik selama terbuka (tanpa kedip, filter tetap)
let hSig='';const _lh16=loadHist,hSg=r=>JSON.stringify(r.map(o=>[o.inv,o.st,o.cs,o.code,o.started,o.free]));
loadHist=async function(quiet){const m=my(),el=$('#hr');if(!el)return;if(!quiet||!m.length){await _lh16();hSig=hSg(HR);return}
 try{const r=(await api('mine',{invs:m.map(x=>x.inv),did:DID})).orders,sg=hSg(r);
  if(sg==hSig||!$('#hr'))return;hSig=sg;HR=r.map(o=>({...o,until:o.left?Date.now()+o.left:0}));hRender()}catch(e){}};
async function hRefresh(){const b=$('#hrf');if(b){b.disabled=true;b.textContent='Memuat…'}await loadHist();
 if(b){b.disabled=false;b.textContent='✓ Diperbarui';setTimeout(()=>{if(b.isConnected)b.textContent='↻ Refresh'},1500)}}
setInterval(()=>{if($('#hr')&&$('#ov').classList.contains('on'))loadHist(1)},8000);
console.log('koel-addon v16 aktif');
