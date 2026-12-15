// KOELSTUDIO API – Cloudflare Pages Functions + D1 (binding: DB) + secret ADMIN_PIN
const J=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json','cache-control':'no-store'}});
const E=(e,s=400)=>J({e},s);
const rid=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b%32]).join('');
// Kode akses: PL (polaroid) · PB (photobooth) · CV, lalu 8 karakter acak XXXX-XXXX.
// Huruf/angka tanpa O, 0, I, 1. Ditolak bila ada 3 karakter sama/berurutan (mis. AAA, ABC, 234).
const PFX={pol:'PL',tpl:'PL',pb:'PB',cv:'CV'};
const AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const seq=s=>{for(let i=2;i<s.length;i++){const a=AL.indexOf(s[i-2]),b=AL.indexOf(s[i-1]),c=AL.indexOf(s[i]);if((a==b&&b==c)||(b-a==1&&c-b==1)||(a-b==1&&b-c==1))return true}return false};
const newCode=async(R,t)=>{for(let n=0;n<20;n++){let r;do r=rid(8);while(seq(r));const c=(PFX[t]||'PL')+'-'+r.slice(0,4)+'-'+r.slice(4);
 if(!await R('SELECT 1 FROM orders WHERE code=?',c).first())return c}throw new Error('Gagal membuat kode, coba lagi.')};
const OLD=c=>/^AK-/i.test(c||'');
const OK=['berhasil','selesai'],ST=['pending','berhasil','selesai','gagal'];
let ready;
const init=env=>ready||(ready=env.DB.exec(`CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT);
CREATE TABLE IF NOT EXISTS orders (inv TEXT PRIMARY KEY, name TEXT, wa TEXT, pid TEXT, item TEXT, total INTEGER, pm TEXT, st TEXT, code TEXT DEFAULT '', hide INTEGER DEFAULT 0, date TEXT, ts INTEGER);
CREATE TABLE IF NOT EXISTS reviews (inv TEXT PRIMARY KEY, pid TEXT, s INTEGER, name TEXT, txt TEXT, ts INTEGER);
CREATE TABLE IF NOT EXISTS album (id TEXT PRIMARY KEY, name TEXT, cap TEXT, img TEXT, w REAL, h REAL, pid TEXT, ts INTEGER);
CREATE TABLE IF NOT EXISTS img (id TEXT PRIMARY KEY, ct TEXT, b64 TEXT);
CREATE TABLE IF NOT EXISTS rl (k TEXT, ts INTEGER);
CREATE INDEX IF NOT EXISTS rl_k ON rl(k, ts);`).then(()=>env.DB.exec("ALTER TABLE album ADD COLUMN ok INTEGER DEFAULT 1").catch(()=>{}))
.then(()=>env.DB.exec("ALTER TABLE orders ADD COLUMN revoked INTEGER DEFAULT 0").catch(()=>{}))
.then(()=>env.DB.exec("ALTER TABLE orders ADD COLUMN dev TEXT DEFAULT ''").catch(()=>{}))
.then(()=>env.DB.exec("ALTER TABLE orders ADD COLUMN exp INTEGER DEFAULT 0").catch(()=>{}))
.then(()=>env.DB.exec("ALTER TABLE orders ADD COLUMN claims INTEGER DEFAULT 0").catch(()=>{}))
.then(()=>env.DB.exec("ALTER TABLE orders ADD COLUMN odid TEXT DEFAULT ''").catch(()=>{}))
.catch(e=>{ready=null;throw e}));
const mac=async(env,x)=>{const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(String(env.ADMIN_PIN||'k')),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',k,new TextEncoder().encode(x))).slice(0,6),b=>b.toString(16).padStart(2,'0')).join('')};
const TM='Terlalu banyak permintaan. Coba lagi beberapa saat.';
const cnt=async(env,k,sec)=>(await env.DB.prepare('SELECT COUNT(*) c FROM rl WHERE k=? AND ts>?').bind(k,Date.now()-sec*1000).first()).c;
const hit=(env,k)=>env.DB.prepare('INSERT INTO rl(k,ts) VALUES(?,?)').bind(k,Date.now()).run();
const lim=async(env,k,max,sec)=>{if(await cnt(env,k,sec)>=max)return true;await hit(env,k);return false};
const cut=(s,n)=>String(s||'').trim().slice(0,n);
const MIN=6e4;
const THX='Terima kasih telah order di KOELSTUDIO, ditunggu order berikutnya! 💙';
const TN={pol:'polaroid',tpl:'polaroid',pb:'Photobooth',cv:'CV',inv:'undangan'},TW={pol:'Polaroid Maker',pb:'Photobooth',cv:'CV'};
const grp=t=>t=='tpl'?'pol':t;
// Produk tanpa batas waktu: polaroid custom (tpl) dan photobooth (pb). Semua produk tetap terkunci 1 perangkat.
const FREE=['tpl','pb'];
// want = maker tempat kode dimasukkan (pol/pb/cv). Dicek SEBELUM perangkat dikunci & timer berjalan.
const gate=async(R,c,code,did,want)=>{
 const o=OLD(code)?null:await R("SELECT inv,pid,st,dev,exp,claims FROM orders WHERE code=? AND code!='' AND revoked=0",cut(code,20).toUpperCase()).first(),d=cut(did,40);
 if(!o)return{e:OLD(code)?'Kode akses lama sudah tidak berlaku. Hubungi admin untuk mendapatkan kode baru.':'Kode akses tidak valid.',s:404};
 const t=(c.prods.find(x=>x.id==o.pid)||{}).t;
 if(want&&TW[want]&&grp(t)!=want)return{e:'Kode akses '+(TN[t]||'ini')+' tidak dapat digunakan di '+TW[want]+'.',s:403,t};
 if(!OK.includes(o.st))return{e:'Pembayaran belum dikonfirmasi admin. Tekan Hubungi Admin.',s:403};
 if(d.length<10)return{e:'Perangkat tidak dikenali. Muat ulang halaman.',s:400};
 if(o.dev&&o.dev!=d)return{e:'Kode ini sudah terkunci di perangkat pembeli lain. Hubungi admin bila kamu ganti perangkat.',s:403};
 const free=FREE.includes(t);let exp=o.exp||0;
 if(!free){if(!exp)exp=Date.now()+(t=='cv'?40:10)*MIN;
  if(Date.now()>exp)return{e:'Waktu akses '+(TN[t]=='polaroid'?'':(TN[t]||'')+' ')+'sudah habis. '+THX,s:403,t}}
 await R('UPDATE orders SET dev=?,exp=? WHERE inv=?',d,free?0:exp,o.inv).run();
 return{o,pid:o.pid,left:free?0:exp-Date.now()}};

export async function onRequest({request:q,env}){
 const url=new URL(q.url),p=url.pathname.replace(/^\/api\//,'').replace(/\/$/,'').split('/'),key=p.join('/'),m=q.method,DB=env.DB;
 const R=(sql,...a)=>DB.prepare(sql).bind(...a),ip=q.headers.get('cf-connecting-ip')||'x';
 const getCfg=async()=>{const r=await R("SELECT v FROM kv WHERE k='cfg'").first();return r?JSON.parse(r.v):await(await env.ASSETS.fetch(new URL('/def.json',url))).json()};
 const saveImg=async d=>{const x=/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(d||'');if(!x||d.length>1400000)throw new Error('Gambar tidak valid atau terlalu besar');const id=rid(14);await R('INSERT INTO img(id,ct,b64) VALUES(?,?,?)',id,x[1],x[2]).run();return'/api/img/'+id};
 try{
  if(!DB)return E('Binding D1 "DB" belum dipasang',500);
  await init(env);if(Math.random()<.05)await DB.prepare('DELETE FROM rl WHERE ts<?').bind(Date.now()-36e5).run();
  const B=m=='POST'?await q.json().catch(()=>({})):{};
  if(p[0]=='admin'){const pin=String(env.ADMIN_PIN||'').trim();if(!pin)return E('ADMIN_PIN belum terpasang di Cloudflare (Production). Tambahkan lalu deploy ulang.',500);if(await cnt(env,'pin:'+ip,600)>=8)return E(TM,429);if((q.headers.get('x-pin')||'').trim()!==pin){await hit(env,'pin:'+ip);return E('PIN salah',401)}}

  if(key=='state'){
   const [rv,tk,al]=await Promise.all([R('SELECT pid,s,name,txt FROM reviews ORDER BY ts DESC LIMIT 200').all(),R("SELECT name,item FROM orders WHERE st IN ('berhasil','selesai') AND hide=0 ORDER BY ts DESC LIMIT 15").all(),R('SELECT id,name,cap,img,w,h FROM album WHERE ok=1 ORDER BY ts DESC LIMIT 300').all()]);
   return J({cfg:await getCfg(),reviews:rv.results,ticker:tk.results.map(o=>({n:o.name.split(' ')[0],item:o.item})),album:al.results})}
  if(p[0]=='img'&&m=='GET'){const r=await R('SELECT ct,b64 FROM img WHERE id=?',p[1]).first();if(!r)return E('Tidak ada',404);const b=atob(r.b64),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Response(u,{headers:{'content-type':r.ct,'cache-control':'public,max-age=31536000,immutable'}})}

  if(key=='order'){if(await lim(env,'o:'+ip,5,600))return E(TM,429);const c=await getCfg(),pr=c.prods.find(x=>x.id==B.pid),pm=c.pay.find(x=>x.n==B.pm);const name=cut(B.name,60),wa=cut(B.wa,20).replace(/[^\d+]/g,'');
   if(!pr||!pm||!name||wa.length<8)return E('Data pesanan tidak lengkap');
   const inv='KS-'+rid(6),total=Math.round(pr.p*(1-(pr.d||0)/100)),date=new Date().toLocaleString('id-ID',{timeZone:'Asia/Jakarta'});
   await R("INSERT INTO orders(inv,name,wa,pid,item,total,pm,st,date,ts,odid) VALUES(?,?,?,?,?,?,?,'pending',?,?,?)",inv,name,wa,pr.id,pr.n,total,pm.n,date,Date.now(),cut(B.did,40)).run();
   return J({inv,total,item:pr.n,pm:pm.n,date})}
  if(key=='mine'){if(await lim(env,'m:'+ip,30,60))return E(TM,429);const l=(Array.isArray(B.invs)?B.invs:[]).slice(0,30).map(x=>String(x).toUpperCase());if(!l.length)return J({orders:[]});
   const d=cut(B.did,40),c=await getCfg(),now=Date.now();
   const r=await R(`SELECT inv,pid,item,total,pm,st,date,code,dev,exp,odid,revoked FROM orders WHERE inv IN (${l.map(()=>'?').join(',')}) ORDER BY ts DESC`,...l).all();
   return J({orders:r.results.map(o=>{const t=(c.prods.find(x=>x.id==o.pid)||{}).t,has=!!o.code&&!o.revoked&&OK.includes(o.st),
    // cs: ok = kode tampil · old = kode lama AK · other = terkunci di perangkat lain · hidden = bukan perangkat pembeli · none = belum ada kode
    cs=!has?'none':OLD(o.code)?'old':(d.length>=10&&(o.dev==d||(!o.dev&&o.odid==d)))?'ok':o.dev?'other':'hidden',
    free=FREE.includes(t);
    return{inv:o.inv,pid:o.pid,item:o.item,total:o.total,pm:o.pm,st:o.st,date:o.date,hc:has?1:0,cs,code:cs=='ok'?o.code:'',
     free:free?1:0,started:o.exp?1:0,left:free||!o.exp?0:Math.max(0,o.exp-now),dur:t=='cv'?40:10}})})}
  if(key=='verify'){if(await lim(env,'v:'+ip,10,60))return E(TM,429);const g=await gate(R,await getCfg(),B.code,B.did,B.want);if(g.e)return J({e:g.e,t:g.t||''},g.s);return J({ok:1,pid:g.pid,left:g.left})}
  if(key=='mycode'){if(await lim(env,'mc:'+ip,30,60))return E(TM,429);const l=(Array.isArray(B.invs)?B.invs:[]).slice(0,30).map(x=>String(x).toUpperCase()),d=cut(B.did,40);if(!l.length)return J({codes:[]});const c=await getCfg();
   const r=await R(`SELECT inv,pid,item,code,dev,exp FROM orders WHERE inv IN (${l.map(()=>'?').join(',')}) AND st IN ('berhasil','selesai') AND code!='' AND code NOT LIKE 'AK-%' AND revoked=0`,...l).all();
   return J({codes:r.results.filter(o=>(!o.dev||o.dev==d)&&(FREE.includes((c.prods.find(x=>x.id==o.pid)||{}).t)||!o.exp||Date.now()<=o.exp)).map(o=>({inv:o.inv,item:o.item,code:o.code,left:FREE.includes((c.prods.find(x=>x.id==o.pid)||{}).t)?0:(o.exp?o.exp-Date.now():0)}))})}
  if(key=='logout'){if(await lim(env,'l:'+ip,10,60))return E(TM,429);const c=cut(B.code,20).toUpperCase();if(!c)return E('Kode tidak valid');await R("UPDATE orders SET revoked=1 WHERE code=? AND code!=''",c).run();return J({ok:1})}
  if(key=='review'){if(await lim(env,'r:'+ip,5,600))return E(TM,429);const o=await R('SELECT pid,st,name FROM orders WHERE inv=?',cut(B.inv,20).toUpperCase()).first(),s=Math.min(5,Math.max(1,+B.s||5));
   if(!o)return E('Kode invoice tidak ditemukan.');if(o.pid!=B.pid)return E('Invoice ini untuk produk lain.');if(!OK.includes(o.st))return E('Pembayaran invoice ini belum dikonfirmasi admin (status: '+o.st+').');
   const inv=cut(B.inv,20).toUpperCase();if(await R('SELECT 1 FROM reviews WHERE inv=?',inv).first())return E('Invoice ini sudah dipakai untuk ulasan.');
   await R('INSERT INTO reviews(inv,pid,s,name,txt,ts) VALUES(?,?,?,?,?,?)',inv,o.pid,s,cut(B.name,40)||o.name,cut(B.txt,300)||'-',Date.now()).run();return J({ok:1})}
  if(key=='album'){if(await lim(env,'a:'+ip,6,600))return E(TM,429);const g=await gate(R,await getCfg(),B.code,B.did);if(g.e)return E(g.e,g.s);const o=g.o;

   const pr=(await getCfg()).prods.find(x=>x.id==o.pid);if(!pr)return E('Produk tidak ditemukan');
   const oh=await mac(env,o.inv),cnt=await R("SELECT COUNT(*) c FROM album WHERE id LIKE ?",oh+'-%').first();if(cnt.c>=5)return E('Batas 5 foto per pembelian.');
   const img=await saveImg(B.img);await R('INSERT INTO album(id,name,cap,img,w,h,pid,ts,ok) VALUES(?,?,?,?,?,?,?,?,0)',oh+'-'+rid(5),cut(B.name,40)||'Pelanggan',cut(B.cap,80),img,pr.w||8.8,pr.h||10.7,pr.id,Date.now()).run();return J({ok:1})}

  if(key=='admin/check')return J({ok:1});
  if(key=='admin/orders')return J({orders:(await R('SELECT * FROM orders ORDER BY ts DESC LIMIT 500').all()).results});
  if(key=='admin/reviews')return J({reviews:(await R('SELECT * FROM reviews ORDER BY ts DESC LIMIT 300').all()).results});
  if(key=='admin/upload')return J({url:await saveImg(B.data)});
  if(key=='admin/cfg'){const s=JSON.stringify(B.cfg||{});if(!B.cfg||!Array.isArray(B.cfg.prods)||s.length>300000)return E('Config tidak valid');await R("INSERT INTO kv(k,v) VALUES('cfg',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v",s).run();return J({ok:1})}
  if(key=='admin/order'){const o=await R('SELECT * FROM orders WHERE inv=?',B.inv).first();if(!o)return E('Pesanan tidak ada',404);
   if(B.del){await R('DELETE FROM orders WHERE inv=?',B.inv).run();return J({ok:1})}
   if(B.st){if(!ST.includes(B.st))return E('Status salah');await R('UPDATE orders SET st=? WHERE inv=?',B.st,B.inv).run()}
   if(B.hide!==undefined)await R('UPDATE orders SET hide=? WHERE inv=?',B.hide?1:0,B.inv).run();
   if(B.resetdev)await R("UPDATE orders SET dev='' WHERE inv=?",B.inv).run();
   // Kode otomatis: saat status diubah ke berhasil/selesai, kode akses langsung dibuat (kecuali undangan)
   let code=o.code;const auto=!B.code&&B.st&&OK.includes(B.st);if(B.code||auto){const pr=(await getCfg()).prods.find(x=>x.id==o.pid);
    if(pr&&pr.t=='inv'){if(auto)return J({ok:1,code});return E('Produk undangan tidak memakai kode akses')}
    if(!OK.includes(B.st||o.st))return E('Ubah status ke berhasil/selesai dulu');if(!code||o.revoked||OLD(code)){code=await newCode(R,pr&&pr.t);await R('UPDATE orders SET code=?,revoked=0 WHERE inv=?',code,B.inv).run()}}
   return J({ok:1,code})}
  if(key=='admin/review/del'){await R('DELETE FROM reviews WHERE inv=?',B.inv).run();return J({ok:1})}
  if(key=='admin/album')return J({album:(await R('SELECT id,name,cap,img,w,h,ok,ts FROM album ORDER BY ok ASC, ts DESC LIMIT 300').all()).results});
  if(key=='admin/album/ok'){await R('UPDATE album SET ok=? WHERE id=?',B.ok?1:0,B.id).run();return J({ok:1})}
  if(key=='admin/album/del'){const a=await R('SELECT img FROM album WHERE id=?',B.id).first();await R('DELETE FROM album WHERE id=?',B.id).run();const m=/^\/api\/img\/([A-Z0-9]+)$/.exec((a&&a.img)||'');if(m)await R('DELETE FROM img WHERE id=?',m[1]).run();return J({ok:1})}
  return E('Endpoint tidak ada',404);
 }catch(e){return E(e.message||'Server error',500)}
}
