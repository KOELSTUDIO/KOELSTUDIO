/* ===== KOELSTUDIO KAMERA v1: foto langsung dari HP untuk Photobooth & Polaroid =====
   Pasang SETELAH koel-addon.js:  <script src="koel-kamera.js?v=1"></script>

   MODE UJI: selama false, tombol kamera hanya tampil kalau web dibuka lewat
   https://koelstudio.my.id/?kamera=1   Ubah jadi true supaya tampil untuk semua pembeli. */
const KAMERA_UNTUK_SEMUA=false;

(function(){
 let uji=false;try{if(new URLSearchParams(location.search).get('kamera')=='1')sessionStorage.kmuji='1';uji=sessionStorage.kmuji=='1'}catch(e){}
 if(!KAMERA_UNTUK_SEMUA&&!uji)return;

 document.head.insertAdjacentHTML('beforeend',`<style>
#km{position:fixed;inset:0;z-index:1500;background:#141d21;color:#fff;display:none;flex-direction:column;font:500 14px/1.45 var(--sans);touch-action:manipulation;user-select:none;-webkit-user-select:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
#km.on{display:flex}#km [hidden]{display:none!important}
#km button{font:600 14px var(--sans);color:#fff;border:0;background:rgba(255,255,255,.14);border-radius:99px;min-height:44px;padding:0 16px;cursor:pointer}
#km button:focus-visible{outline:3px solid #72A6B7;outline-offset:2px}#km button:disabled{opacity:.35;cursor:default}
#km .kt{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px}#km .kt b{font-weight:600;text-align:center;flex:1}
#kmA{flex:1;min-height:0;position:relative;display:grid;place-items:center;overflow:hidden}
#kmV{position:relative;overflow:hidden;background:#000;border-radius:8px}
#kmV video,#kmV img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#kmV.cm video{transform:scaleX(-1)}#kmV.bw video{filter:grayscale(1)}#kmV.vt video{filter:grayscale(1) sepia(.55)}
#kmN{position:absolute;inset:0;display:grid;place-items:center;font:700 130px/1 var(--sans);text-shadow:0 4px 30px rgba(0,0,0,.55);pointer-events:none}
#kmF{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}#kmF.on{animation:kmf .45s ease-out}@keyframes kmf{from{opacity:.95}to{opacity:0}}
#kmE{position:absolute;inset:0;background:#141d21;display:grid;place-content:center;gap:10px;padding:24px;text-align:center}#kmE b{font-size:18px}#kmE p{max-width:340px;margin:0 auto 8px;color:#C6D4D7}
#kmE button.u{background:#72A6B7;color:#1E2D33}
#kmT{display:flex;justify-content:center;gap:8px;padding:12px 12px 4px}
#km #kmT button{position:relative;height:56px;min-height:0;padding:0;border-radius:6px;overflow:hidden;border:2px solid transparent;color:#C6D4D7;flex:none;min-width:36px}
#km #kmT button.k{border-color:#72A6B7}#kmT img{width:100%;height:100%;object-fit:cover;display:block}
#km .kb{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;padding:10px 14px 16px;max-width:560px;width:100%;margin:0 auto;box-sizing:border-box}#km .kb>div{display:flex;gap:8px;flex-wrap:wrap}#km .kb>div:last-child{justify-content:flex-end}
#km #kmS{width:74px;height:74px;border-radius:50%;padding:0;background:#fff;border:5px solid #72A6B7;color:#1E2D33;font-size:12px}#km #kmS.r{background:#B4233C;color:#fff;border-color:#fff}
#km #kmO{background:#72A6B7;color:#1E2D33}
.kmbtn{display:block;margin:4px 0 10px!important}
</style>`);
 document.body.insertAdjacentHTML('beforeend',`<div id="km" role="dialog" aria-modal="true" aria-label="Kamera" data-lenis-prevent>
<div class="kt"><button id="kmX">Tutup</button><b id="kmI" aria-live="polite"></b><button id="kmG">Balik kamera</button></div>
<div id="kmA"><div id="kmV"><video playsinline muted autoplay></video><img id="kmP" alt="Hasil foto" hidden><div id="kmN" aria-live="assertive"></div><div id="kmF"></div></div>
<div id="kmE" hidden><b id="kmEt"></b><p id="kmEp"></p><button class="u" id="kmEc" hidden>Buka di browser</button><button class="u" id="kmEr">Coba lagi</button><button id="kmEk">Pakai aplikasi kamera</button><button id="kmEg">Pilih dari galeri</button></div></div>
<div id="kmT"></div>
<div class="kb"><div><button id="kmD"></button><button id="kmM">Cermin</button></div><button id="kmS">Mulai</button><div><button id="kmU">Ulang semua</button><button id="kmO">Pakai</button></div></div></div>`);

 const E=id=>document.getElementById(id),km=E('km'),box=E('kmV'),vid=box.querySelector('video');
 const J=[3,5,10];
 let o=null,shots=[],cur=0,baru=false,stream=null,tok=0,run=0,hadap='user',jeda=3,cermin=true,cek=0,siap=false;
 const tidur=ms=>new Promise(r=>setTimeout(r,ms));
 const kosong=()=>{for(let i=0;i<o.n;i++)if(!shots[i])return i;return-1};

 /* ---------- kamera ---------- */
 function mati(){tok++;siap=false;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;vid.srcObject=null}
 async function nyala(){
  mati();const t=tok;E('kmE').hidden=true;tampil();
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return galat({name:'TidakDidukung'});
  try{
   const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:hadap},width:{ideal:1920},height:{ideal:1080}}});
   if(t!=tok||!o){s.getTracks().forEach(x=>x.stop());return}
   stream=s;vid.srcObject=s;s.getVideoTracks()[0].addEventListener('ended',()=>{if(stream==s){henti();galat({name:'NotReadableError'})}});
   try{await vid.play()}catch(e){}
   for(let i=0;i<50&&!vid.videoWidth&&t==tok;i++)await tidur(100);
   if(t!=tok)return;if(!vid.videoWidth)throw{name:'NotReadableError'};
   siap=true;tampil();
  }catch(e){if(t==tok&&o)galat(e)}
 }
 function galat(e){
  mati();const iab=document.documentElement.classList.contains('iab'),n=e&&e.name;
  const T={NotAllowedError:['Kamera belum diizinkan','Tekan ikon di sebelah alamat web, izinkan Kamera, lalu tekan Coba lagi.'],
   SecurityError:['Kamera belum diizinkan','Izinkan Kamera di pengaturan browser, lalu tekan Coba lagi.'],
   NotFoundError:['Kamera tidak ditemukan','Kamu tetap bisa memilih foto dari galeri.'],
   NotReadableError:['Kamera sedang dipakai','Tutup aplikasi lain yang memakai kamera, lalu tekan Coba lagi.']}[n]||['Kamera tidak bisa dibuka','Browser ini tidak mendukung kamera langsung. Pakai aplikasi kamera atau pilih dari galeri.'];
  E('kmEt').textContent=T[0];E('kmEp').textContent=iab?'Browser di dalam Instagram atau TikTok sering memblokir kamera. Buka web ini di Chrome atau Safari.':T[1];
  E('kmEc').hidden=!(iab&&window.bukaChrome);E('kmE').hidden=false;tampil();
 }

 /* ---------- ambil foto: hasil sama persis dengan yang terlihat di layar ---------- */
 const balik=()=>hadap=='user'&&cermin;
 function jepret(){
  const vw=vid.videoWidth,vh=vid.videoHeight,r=o.rasio;let w=vw,h=vw/r;if(h>vh){h=vh;w=vh*r}
  const k=Math.min(1,2048/Math.max(w,h)),c=document.createElement('canvas'),g=c.getContext('2d');c.width=Math.round(w*k);c.height=Math.round(h*k);
  if(balik()){g.translate(c.width,0);g.scale(-1,1)}
  g.drawImage(vid,(vw-w)/2,(vh-h)/2,w,h,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.93);
 }
 function kilat(){const f=E('kmF');f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}
 function henti(){run++;km.dataset.jalan='';E('kmN').textContent='';E('kmP').hidden=true;tampil()}
 async function mulai(){
  if(!siap||!o)return;if(km.dataset.jalan)return henti();
  const id=++run;km.dataset.jalan='1';if(shots[cur]&&kosong()>=0)cur=kosong();
  while(id==run&&o){
   tampil();
   for(let s=jeda;s>0;s--){E('kmN').textContent=s;await tidur(1000);if(id!=run)return}
   E('kmN').textContent='';if(!siap)return henti();
   const d=jepret();kilat();shots[cur]=d;baru=true;
   if(o.n>1){E('kmP').src=d;E('kmP').hidden=false}tampil();await tidur(o.n>1?1000:450);if(id!=run)return;
   E('kmP').hidden=true;const k=kosong();if(k<0)break;cur=k;
  }
  if(id==run)henti();
 }

 /* ---------- tampilan ---------- */
 function ukur(){if(!o)return;const a=E('kmA'),W=a.clientWidth-20,H=a.clientHeight-8;let w=W,h=W/o.rasio;if(h>H){h=H;w=H*o.rasio}box.style.width=Math.max(0,w)+'px';box.style.height=Math.max(0,h)+'px'}
 function tampil(){
  if(!o)return;const j=!!km.dataset.jalan,ada=shots.filter(Boolean).length,penuh=kosong()<0,gl=!E('kmE').hidden,review=penuh&&!j;
  box.className=(balik()?'cm ':'')+(o.efek||'');
  if(!j){const p=E('kmP');p.hidden=!(review&&shots[cur]);if(!p.hidden)p.src=shots[cur]}
  E('kmI').textContent=review?(o.n>1?'Tekan foto kecil, lalu Ulangi':'Sudah oke?'):o.n>1?`Foto ${cur+1} dari ${o.n}`:'Siap difoto';
  E('kmT').hidden=o.n<2;
  E('kmT').innerHTML=o.n<2?'':Array.from({length:o.n},(_,i)=>`<button data-i="${i}" class="${i==cur?'k':''}" style="width:${Math.min(64,Math.round(56*o.rasio))}px" aria-label="Foto ${i+1}${shots[i]?', sudah ada':', kosong'}" ${j?'disabled':''}>${shots[i]?`<img src="${shots[i]}" alt="">`:i+1}</button>`).join('');
  const s=E('kmS');s.textContent=j?'Stop':review?'Ulangi':'Mulai';s.classList.toggle('r',j);s.disabled=!siap&&!j;
  E('kmD').textContent=jeda+' detik';E('kmM').hidden=hadap!='user';E('kmM').textContent=cermin?'Cermin: ya':'Cermin: tidak';
  E('kmD').disabled=E('kmM').disabled=j;E('kmG').disabled=j||gl;
  E('kmU').hidden=o.n<2||!ada||j;E('kmO').hidden=!ada||j;ukur();
 }

 /* ---------- pilih file (cadangan kalau kamera web tidak bisa) ---------- */
 function berkas(kam){const f=document.createElement('input');f.type='file';f.accept='image/*';if(kam)f.setAttribute('capture','user');
  f.onchange=()=>{const x=f.files[0];if(!x||!o)return;const u=URL.createObjectURL(x),im=new Image();
   im.onerror=()=>{URL.revokeObjectURL(u);alert('Foto tidak valid. Coba foto lain.')};
   im.onload=()=>{URL.revokeObjectURL(u);if(!o)return;const k=Math.min(1,2048/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    shots[cur]=c.toDataURL('image/jpeg',.93);baru=true;const q=kosong();if(q<0)pakai();else{cur=q;tampil()}};im.src=u};f.click()}

 /* ---------- buka, tutup, pakai ---------- */
 function buka(x){o=x;shots=(x.awal||[]).slice(0,x.n);baru=false;run++;km.dataset.jalan='';cur=Math.max(0,kosong());km.classList.add('on');
  try{lenis.stop()}catch(e){}history.pushState({km:1},'');
  clearInterval(cek);cek=setInterval(()=>{if(o&&!o.aktif())tutup()},1000);nyala();E('kmS').focus()}
 function tutup(dariBack){if(!o)return;clearInterval(cek);run++;km.dataset.jalan='';o=null;shots=[];mati();E('kmP').hidden=true;E('kmP').removeAttribute('src');E('kmN').textContent='';km.classList.remove('on');try{lenis.start()}catch(e){}
  if(!dariBack&&history.state&&history.state.km)history.back()}
 let nanya=false;
 async function keluarKam(dariBack){if(!o||nanya)return;if(km.dataset.jalan)henti();
  if(baru){nanya=true;const y=await ask('Foto yang baru diambil belum dipakai dan akan hilang.',{title:'Tutup kamera?',ok:'Ya, tutup',no:'Batal'});nanya=false;
   if(!y){if(dariBack&&o)history.pushState({km:1},'');return}}
  tutup(dariBack)}
 function pakai(){if(!o)return;const f=o.selesai,l=shots.slice();tutup();f(l)}

 E('kmX').onclick=()=>keluarKam();E('kmS').onclick=()=>mulai();E('kmO').onclick=pakai;
 E('kmG').onclick=()=>{hadap=hadap=='user'?'environment':'user';nyala()};
 E('kmD').onclick=()=>{jeda=J[(J.indexOf(jeda)+1)%J.length];tampil()};
 E('kmM').onclick=()=>{cermin=!cermin;tampil()};
 E('kmU').onclick=()=>{shots=[];cur=0;baru=true;tampil()};
 E('kmT').onclick=e=>{const b=e.target.closest('button');if(b&&!km.dataset.jalan){cur=+b.dataset.i;tampil()}};
 E('kmEr').onclick=nyala;E('kmEk').onclick=()=>berkas(1);E('kmEg').onclick=()=>berkas(0);E('kmEc').onclick=()=>window.bukaChrome&&bukaChrome();
 window.addEventListener('popstate',()=>{if(o&&!(history.state&&history.state.km))keluarKam(true)});
 window.addEventListener('keydown',e=>{if(e.key=='Escape'&&o&&!nanya)keluarKam()});
 window.addEventListener('resize',ukur);window.addEventListener('pagehide',mati);
 document.addEventListener('visibilitychange',()=>{if(!o)return;if(document.hidden){if(km.dataset.jalan)henti();mati()}else if(E('kmE').hidden)nyala()});

 /* ---------- sambungan ke Photobooth ---------- */
 const muat=d=>new Promise(r=>{if(!d)return r(undefined);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(undefined);i.src=d});
 function rasioPB(){const[,C,R]=LAY[pb.lay],W=pb.w*100,H=pb.h*100,m=Math.min(W,H)*.06,gap=m*.6,bot=Math.max(70,pb.size*W/500*2.2);
  const r=((W-2*m-(C-1)*gap)/C)/((H-2*m-bot-(R-1)*gap)/R);return r>0&&isFinite(r)?Math.max(.3,Math.min(3.5,r)):1}
 window.kmPB=function(){const L=LAY[pb.lay],n=L[1]*L[2],kode=AX.pb.code;
  buka({n,rasio:rasioPB(),efek:L[5]=='v'?'vt':PCOL[pb.col][3]=='bw'?'bw':'',awal:pb.imgs.map(i=>i&&i.src),aktif:()=>AX.pb.code==kode&&!!P(AX.pb.pid),
   selesai:async l=>{const im=await Promise.all(l.map(muat));if(AX.pb.code!=kode)return;pb.imgs=im;pbR();if(typeof mkTb=='function')mkTb('pbbox','p',1)}})};
 const _pbK=pbR;pbR=function(){_pbK();const b=document.querySelector('#pbbox button[onclick^="pbPick("]');if(!b||document.querySelector('#pbbox .kmbtn'))return;
  b.parentElement.insertAdjacentHTML('beforebegin','<button class="btn gold kmbtn" onclick="kmPB()">📸 Foto langsung</button><p style="font-size:12px;color:var(--mut);margin-bottom:6px">Atau pilih foto dari galeri:</p>')};

 /* ---------- sambungan ke Polaroid ---------- */
 window.kmPol=function(){const p=P(MK.pid);if(!p)return;const L=LY(p),kode=MK.code;
  buka({n:1,rasio:L.bw/L.bh,aktif:()=>MK.code==kode&&!!P(MK.pid),selesai:l=>{if(MK.code==kode&&l[0])ld(l[0])}})};
 const _mkK=mkRender;mkRender=function(){_mkK();const b=document.querySelector('#mkbox button[onclick^="pick("]');if(!b||document.querySelector('#mkbox .kmbtn'))return;
  b.insertAdjacentHTML('beforebegin','<button class="btn gold kmbtn" onclick="kmPol()">📸 Foto langsung</button>');b.textContent='Pilih dari galeri'};

 try{GD.pb[1][4][1]='Pilih warna, atur ukuran, foto langsung atau pilih dari galeri, tambah teks dan stiker.';GD.pol[1][4]=['5 · TAMBAH FOTO','Foto langsung dari HP atau pilih dari galeri.']}catch(e){}
 if(document.getElementById('pcv'))pbR();if(document.getElementById('cv'))mkRender();
 console.log('koel-kamera v1 aktif');
})();
