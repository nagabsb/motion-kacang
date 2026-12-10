/* =====================================================================================
   KARTUN KACANG · lib/alat.js — alat gambar bersama (JANGAN diedit per proyek)
   Isi: kanvas utama, cel 3 nada, bentuk dasar, kamera berlapis (paralaks), efek (gelembung, garis kecepatan)
   ===================================================================================== */
const TINTA='#1D1B3A';
// daftar mode adegan: ad.mode='hp'|'bust'|'tangga'... Gaya lain mendaftar di sini: MODE.nama=function(c,ad,tl,t){...}
const MODE={};
const PI=Math.PI;
const cv=kanvas(W,H);cv.style.cssText=`position:absolute;left:0;top:0;width:${W}px;height:${H}px`;$('#stage').prepend(cv);
const X=cv.getContext('2d');
// dua kanvas cadangan untuk transisi antar-lokasi (adegan lama + adegan baru)
const bufA=kanvas(W,H),bufB=kanvas(W,H),XA=bufA.getContext('2d'),XB=bufB.getContext('2d');

// gradien 3 nada bertepi KERAS: terang | tengah | gelap (cahaya dari kiri-atas)
function cel(c,k,x,y,w,h,s1=.34,s2=.7){const g=c.createLinearGradient(x,y,x+w*.75,y+h);
  g.addColorStop(0,k[0]);g.addColorStop(s1,k[0]);g.addColorStop(s1,k[1]);g.addColorStop(s2,k[1]);g.addColorStop(s2,k[2]);g.addColorStop(1,k[2]);return g;}
function jalur(c,pts){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();}
function batas(pts){let a=1e9,b=1e9,d=-1e9,e=-1e9;for(const[x,y]of pts){a=Math.min(a,x);b=Math.min(b,y);d=Math.max(d,x);e=Math.max(e,y);}return[a,b,d-a,e-b];}
function warnai(c,k,bx,lw=7,s1,s2){c.fillStyle=Array.isArray(k)?cel(c,k,bx[0],bx[1],bx[2],bx[3],s1,s2):k;c.fill();
  if(lw){c.lineWidth=lw;c.strokeStyle=TINTA;c.lineJoin='round';c.lineCap='round';c.stroke();}}
function isi(c,pts,k,lw=7,s1,s2){jalur(c,pts);warnai(c,k,batas(pts),lw,s1,s2);}
function elips(c,x,y,rx,ry,r=0){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),r,0,7);}
function bulat(c,x,y,rx,ry,k,lw=7,s1,s2){elips(c,x,y,rx,ry);warnai(c,k,[x-rx,y-ry,rx*2,ry*2],lw,s1,s2);}
function kotak(c,x,y,w,h,k,lw=0,s1,s2){c.beginPath();c.rect(x,y,w,h);warnai(c,k,[x,y,w,h],lw,s1,s2);}
function kapsul(c,a,b,w1,w2,k,lw=7){const an=Math.atan2(b[1]-a[1],b[0]-a[0]);c.beginPath();c.arc(a[0],a[1],w1,an+PI/2,an-PI/2);c.arc(b[0],b[1],w2,an-PI/2,an+PI/2);c.closePath();
  const m=Math.max(w1,w2);warnai(c,k,[Math.min(a[0],b[0])-m,Math.min(a[1],b[1])-m,Math.abs(a[0]-b[0])+2*m,Math.abs(a[1]-b[1])+2*m],lw);}
// IK dua tulang: bahu S -> tujuan T, panjang l1,l2; tekuk +1/-1 = sisi siku
function ik(S,T,l1,l2,tekuk){const dx=T[0]-S[0],dy=T[1]-S[1],d=clamp(Math.hypot(dx,dy),Math.abs(l1-l2)+1,l1+l2-.5),a=Math.atan2(dy,dx),
  b=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*tekuk,e=[S[0]+Math.cos(a+b)*l1,S[1]+Math.sin(a+b)*l1],a2=Math.atan2(T[1]-e[1],T[0]-e[0]);
  return{e,h:[e[0]+Math.cos(a2)*l2,e[1]+Math.sin(a2)*l2]};}
function kabur(c,px,fn){c.save();c.filter=`blur(${px}px)`;fn();c.restore();}   // LAMBAT bila isinya banyak bentuk — untuk latar pakai tempelKabur
/* tempelKabur: latar jauh yang diburamkan SEKALI lalu disimpan sebagai gambar (jauh lebih cepat saat render ratusan frame).
   nama unik per lapisan · (x0,y0,w,h) = kotak dunia yang digambar · fn(c) menggambar isinya dengan koordinat dunia.
   Panggil SETELAH pasang(c,cam,d). Isi tidak boleh bergantung pada waktu t. */
const _kabur={};
function tempelKabur(c,nama,x0,y0,w,h,px,fn){let k=_kabur[nama];
  if(!k){const mentah=kanvas(w,h),mx=mentah.getContext('2d');mx.translate(-x0,-y0);fn(mx);
    k=_kabur[nama]=kanvas(w,h);const kx=k.getContext('2d');kx.filter=`blur(${px}px)`;kx.drawImage(mentah,0,0);}
  c.drawImage(k,x0,y0);}
function bintang(c,x,y,r,rot=0,w='#FFFFFF'){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();
  for(let i=0;i<8;i++){const rr=i%2?r*.22:r,a=i*PI/4;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}c.closePath();c.fillStyle=w;c.fill();c.restore();}
function bungkus(c,teks,lebar){const ws=String(teks).split(' '),baris=[];let cur='';
  for(const w of ws){const uji=cur?cur+' '+w:w;if(cur&&c.measureText(uji).width>lebar){baris.push(cur);cur=w;}else cur=uji;}
  if(cur)baris.push(cur);return baris;}

/* ---------- KAMERA: pasang(c,cam,d) = paralaks. d: 0 langit (diam), .25 gedung jauh, .6 dinding, 1 tokoh+lantai, >1 depan ---------- */
function pasang(c,cam,d){const z=1+(cam.z-1)*d,cx=W/2+(cam.x-W/2)*d,cy=H/2+(cam.y-H/2)*d;c.setTransform(z,0,0,z,W/2-cx*z,H/2-cy*z+(cam.gy||0)*d);}
function reset(c){c.setTransform(1,0,0,1,0,0);}

/* ---------- EFEK ---------- */
// gelembung pop ("HAHA", "!!", "?"): k 0..1 = kemunculan (E.back)
function gelembung(c,x,y,teks,k,o={}){if(k<=0)return;const s=E.back(clamp(k)),uk=o.ukuran||46,warna=o.warna||'#FFD23F',rot=o.rot??-.07;
  c.save();c.translate(x,y);c.scale(s,s);c.rotate(rot);c.font=`800 ${uk}px Poppins,sans-serif`;
  const w=c.measureText(teks).width+50,h=uk+36;
  isi(c,[[-16,h/2-6],[14,h/2-6],[-6,h/2+34]],warna,6);
  c.beginPath();c.roundRect(-w/2,-h/2,w,h,h/2);c.fillStyle=warna;c.fill();c.lineWidth=7;c.strokeStyle=TINTA;c.stroke();
  c.fillStyle=TINTA;c.textAlign='center';c.textBaseline='middle';c.fillText(teks,0,3);c.restore();}
// tanda seru / tanya di atas kepala
function tanda(c,x,y,jenis,k,t){if(k<=0)return;const s=E.back(clamp(k));c.save();c.translate(x,y+Math.sin(t*9)*3);c.scale(s,s);
  c.font='800 120px Poppins,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=14;c.strokeStyle=TINTA;c.lineJoin='round';
  c.strokeText(jenis,0,0);c.fillStyle='#FFD23F';c.fillText(jenis,0,0);c.restore();}
// garis kecepatan horizontal (whip) — a 0..1 kekuatan
function garisKecepatan(c,a,benih=3){if(a<=.01)return;const r=rng(benih);c.save();c.globalAlpha=Math.min(1,a);c.fillStyle='#FFFFFF';
  for(let i=0;i<22;i++){const y=r()*H,h=3+r()*7,x=r()*W*.6,w=W*(.3+r()*.5);c.fillRect(x,y,w,h);}c.restore();}
function vinyet(c,kuat=.28,warna='20,16,50'){const g=c.createRadialGradient(W/2,H*.5,H*.28,W/2,H*.5,H*.78);g.addColorStop(0,`rgba(${warna},0)`);g.addColorStop(1,`rgba(${warna},${kuat})`);
  reset(c);c.fillStyle=g;c.fillRect(0,0,W,H);}
function cahaya(c,x,y,r,warna='255,230,150',a=.8){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${warna},${a})`);g.addColorStop(.35,`rgba(${warna},${a*.35})`);g.addColorStop(1,`rgba(${warna},0)`);
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
