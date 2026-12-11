/* =====================================================================================
   KARTUN KACANG · lib/mesin-adegan.js — merakit ADEGAN (dari adegan.js) jadi SCENE (kode bersama)
   Membaca: ADEGAN, NASKAH, JUDUL, KUNCI, AUDIO (opsional)  ·  memakai: LOKASI, TOKOH, POSE, EKSPRESI
   ===================================================================================== */

/* ---------- naskah -> waktu kata perkiraan (dipakai bila belum ada kata.js dari suara asli) ---------- */
function susunKata(){const out=[];for(const n of NASKAH){let t=n.t;const ws=n.teks.split(/\s+/).filter(Boolean);
  for(const w of ws){const d=Math.max(.16,w.replace(/[^\p{L}\p{N}]/gu,'').length/13+.06);
    out.push({w,t0:+t.toFixed(3),t1:+(t+d-.01).toFixed(3),s:n.s||'narator'});t+=d+(/[.,!?]$/.test(w)?.18:0);}}return out;}
window.KATA_PERKIRAAN=susunKata();

/* ---------- kamera per adegan: kam=[[detik_lokal,x,y,zoom],...]; getar=[detik_lokal,...] ---------- */
function kameraAdegan(ad,tl){const K=ad.kam&&ad.kam.length?ad.kam:[[0,540,960,1]];
  const gy=(ad.getar||[]).reduce((s,tc)=>s+Math.max(0,1-Math.abs(tl-tc)/.1),0)*8;
  if(K.length===1)return{x:K[0][1]+nz(tl*.5,3)*6,y:K[0][2]+nz(tl*.5,7)*5,z:K[0][3],gy};
  let i=0;while(i<K.length-2&&tl>K[i+1][0])i++;const a=K[i],b=K[i+1],k=E.io(seg(tl,a[0],b[0]));
  return{x:lerp(a[1],b[1],k)+nz(tl*.5,3)*6,y:lerp(a[2],b[2],k)+nz(tl*.5,7)*5,z:lerp(a[3],b[3],k),gy};}

/* ---------- adegan layar HP (close-up): ad.hp = {nama, latar:[atas,bawah], ketik:[{a,b,teks,hapus}], chat:[{a,dari:'aku'|'dia',teks}]} ---------- */
function gambarHP(c,ad,tl,t){const h=ad.hp||{};reset(c);
  c.fillStyle=gradV(c,0,H,[[0,(h.latar||[])[0]||'#2E3380'],[1,(h.latar||[])[1]||'#14173F']]);c.fillRect(0,0,W,H);
  for(let i=0;i<7;i++)cahaya(c,hash(i)*W,hash(i+7)*H+Math.sin(t*.6+i)*40,300+hash(i+3)*200,['255,210,63','122,92,255','255,123,142'][i%3],.4);
  const dur=ad.t1-ad.t0,z=lerp(1,1.07,seg(tl,0,dur)),sway=nz(tl*.6,5)*10;
  c.save();c.translate(W/2,H/2-124+sway);c.scale(z*.98,z*.98);c.rotate(nz(tl*.4,2)*.012);
  c.beginPath();c.roundRect(-392,-790,784,1580,100);c.fillStyle='#12132E';c.fill();c.lineWidth=10;c.strokeStyle=TINTA;c.stroke();
  c.beginPath();c.roundRect(-366,-764,732,1528,78);c.fillStyle='#F5F6FC';c.fill();
  c.save();c.beginPath();c.roundRect(-366,-764,732,1528,78);c.clip();
  // kepala chat
  c.fillStyle='#FFFFFF';c.fillRect(-366,-764,732,196);c.fillStyle='#E4E6F4';c.fillRect(-366,-570,732,4);
  bulat(c,-270,-640,44,44,['#FFB6C8','#FF8FAA','#D9607E'],0);c.fillStyle='#FFFFFF';elips(c,-270,-652,15,15);c.fill();elips(c,-270,-616,28,18);c.fill();
  c.fillStyle='#1D1B3A';c.textAlign='left';c.textBaseline='alphabetic';c.font='800 40px Poppins,sans-serif';c.fillText(h.nama||'Dina',-200,-632);
  c.fillStyle='#5BC38B';c.font='600 26px Poppins,sans-serif';c.fillText('online',-200,-598);
  // gelembung chat
  c.font='600 46px Poppins,sans-serif';let y=-520;
  for(const m of h.chat||[]){const lines=bungkus(c,m.teks,440),bh=lines.length*62+44,bw=Math.min(580,Math.max(...lines.map(l=>c.measureText(l).width))+64),
      k=E.back(seg(tl,m.a,m.a+.35)),aku=m.dari==='aku',x0=aku?340-bw:-340;
    if(k>0){c.save();c.translate(aku?340:-340,y+bh/2);c.scale(k,k);c.translate(aku?-340:340,-(y+bh/2));
      c.beginPath();c.roundRect(x0,y,bw,bh,34);c.fillStyle=aku?'#7A5CFF':'#E4E6F4';c.fill();
      c.fillStyle=aku?'#FFFFFF':'#1D1B3A';lines.forEach((l,i)=>c.fillText(l,x0+32,y+62+i*62));c.restore();}
    y+=bh+26;}
  // kolom ketik
  c.fillStyle='#FFFFFF';c.fillRect(-366,590,732,174);c.fillStyle='#E4E6F4';c.fillRect(-366,590,732,4);
  c.beginPath();c.roundRect(-336,620,560,100,50);c.fillStyle='#F0F1FA';c.fill();bulat(c,290,670,48,48,['#9B83FF','#7A5CFF','#5A3FD6'],0);
  c.fillStyle='#FFFFFF';jalur(c,[[274,648],[318,670],[274,692],[282,670]]);c.fill();
  let tampil='';for(const kt of h.ketik||[]){const ke=kt.teks.length;
    if(tl>=kt.a&&tl<kt.b)tampil=kt.teks.slice(0,Math.floor(ke*seg(tl,kt.a,kt.b)));
    else if(tl>=kt.b&&kt.hapus&&tl<kt.b+.55)tampil=kt.teks.slice(0,Math.ceil(ke*(1-seg(tl,kt.b+.1,kt.b+.55))));}
  c.font='600 34px Poppins,sans-serif';c.fillStyle='#1D1B3A';if(tampil){c.fillText(tampil,-306,682);const w=c.measureText(tampil).width;if(Math.floor(t*3)%2)c.fillRect(-306+w+4,650,4,44);}
  else{c.fillStyle='#A8ABC8';c.fillText('Kirim pesan...',-306,682);}
  c.restore();c.beginPath();c.roundRect(-96,-748,192,46,23);c.fillStyle='#12132E';c.fill();c.restore();reset(c);}

MODE.hp=gambarHP;
/* ---------- satu adegan: lokasi berlapis + aktor + efek ---------- */
function adegan(c,ad,t){const tl=Math.max(0,t-ad.t0);reset(c);c.clearRect(0,0,W,H);
  if(ad.mode){if(!MODE[ad.mode])throw new Error('mode tidak dikenal: '+ad.mode+' (ada: '+Object.keys(MODE).join(', ')+')');MODE[ad.mode](c,ad,tl,t);return;}
  const L=LOKASI[ad.lokasi];if(!L)throw new Error('lokasi tidak dikenal: '+ad.lokasi+' (ada: '+Object.keys(LOKASI).join(', ')+')');
  const cam=kameraAdegan(ad,tl);L.gambar(c,cam,t);
  for(const a of ad.aktor||[]){const wr=TOKOH[a.tokoh];if(!wr)throw new Error('tokoh tidak dikenal: '+a.tokoh+' (ada: '+Object.keys(TOKOH).join(', ')+')');
    const pose=kunci(tl,a.pose||[[0,'diri']],POSE),eks=kunci(tl,a.ekspresi||[[0,'netral']],EKSPRESI);
    let x=a.x,fase=0;if(a.jalan){const k=seg(tl,a.jalan.a,a.jalan.b);x=lerp(a.x,a.jalan.x2,E.io(k));fase=(k>0&&k<1)?tl*9:0;}
    pasang(c,cam,1);figur(c,{x,y:L.lantai+(a.dy||0),s:a.s||1,arah:a.arah||1,pose,ekspresi:eks,warna:wr,bicara:(a.bicara===true&&!a.bisu)?bukaMulut(t,a.tokoh):0,t:tl,biji:a.biji||0,jalan:fase,hp:a.hp});}
  pasang(c,cam,1);
  for(const f of ad.efek||[]){const k=seg(tl,f.a,f.a+.28)*(1-seg(tl,f.b??1e9,(f.b??1e9)+.2));
    if(f.j==='haha')gelembung(c,f.x,f.y+Math.sin(tl*7+f.x)*5,f.teks||'HAHA',k,{rot:f.rot});
    else if(f.j==='tanda')tanda(c,f.x,f.y,f.teks||'!',k,tl);
    else if(f.j==='bintang'){if(k>0)bintang(c,f.x,f.y,50*E.back(k),tl*3,'#FFE27A');}}
  reset(c);vinyet(c,ad.vinyet??.26);}

/* ---------- transisi antar-adegan ---------- */
function gabung(c,jenis,k){reset(c);c.fillStyle='#000';c.fillRect(0,0,W,H);
  if(jenis==='zoom'){c.save();c.translate(W/2,H/2);const za=1+k*.7;c.scale(za,za);c.drawImage(bufA,-W/2,-H/2);c.restore();
    c.save();c.globalAlpha=E.out(k);c.translate(W/2,H/2);const zb=1.4-.4*k;c.scale(zb,zb);c.drawImage(bufB,-W/2,-H/2);c.restore();return;}
  c.save();c.filter=`blur(${Math.round(k*28)}px)`;c.drawImage(bufA,-k*W,0);c.restore();
  c.save();c.filter=`blur(${Math.round((1-k)*28)}px)`;c.drawImage(bufB,(1-k)*W,0);c.restore();
  garisKecepatan(c,Math.sin(k*PI)*.85);}

function indeksAdegan(t){for(let i=ADEGAN.length-1;i>=0;i--)if(t>=ADEGAN[i].t0)return i;return 0;}
function gambarFrame(t){const i=indeksAdegan(t),ad=ADEGAN[i],nx=ADEGAN[i+1],TR=.42;
  if(nx&&nx.masuk&&nx.masuk!=='potong'&&t>ad.t1-TR){const k=E.io(seg(t,ad.t1-TR,ad.t1));adegan(XA,ad,t);adegan(XB,nx,t);gabung(X,nx.masuk,k);}
  else adegan(X,ad,t);}

/* ---------- SCENE ---------- */
const ADA_JUDUL=(typeof JUDUL!=='undefined');
if(ADA_JUDUL){$('#judul .j1').textContent=JUDUL.baris1;$('#judul .j2').textContent=JUDUL.baris2;}
// watermark tetap (mis. nama akun) di bawah subtitle: const WATERMARK='nagabook.id' di adegan.js
if(typeof WATERMARK!=='undefined'&&WATERMARK){const w=mk('div','',null,WATERMARK);w.id='wm';
  w.style.cssText=`position:absolute;left:0;width:100%;top:${Math.round(H*((typeof WM_Y!=='undefined')?WM_Y:.835))}px;text-align:center;z-index:79;pointer-events:none;`+
  "font:600 30px 'DejaVu Sans Mono','Courier New',monospace;letter-spacing:.14em;color:rgba(255,255,255,.78);text-shadow:0 2px 3px rgba(0,0,0,.55)";}
const SCENE={dur:ADEGAN[ADEGAN.length-1].t1,
  frame(t){gambarFrame(t);},
  build(tl){if(ADA_JUDUL){wIn(tl,$('#judul'),JUDUL.a,{d:.5,st:.08});wOut(tl,$('#judul'),JUDUL.b);}},
  audio:(typeof AUDIO!=='undefined')?AUDIO:undefined,
  kata:window.KATA_PERKIRAAN,
  sub:Object.assign({gaya:'polos',font:"800 64px 'Poppins',sans-serif",aksen:'#FFD23F',kunci:(typeof KUNCI!=='undefined')?KUNCI:[],maks:3,y:.845},(typeof SUB_OPSI!=='undefined')?SUB_OPSI:{})};
