/* =====================================================================================
   KARTUN KACANG · lib/tokoh.js — tokoh, ekspresi, pose (kode bersama)
   figur(c,{x,y,s,arah,t,pose,ekspresi,warna,bicara,biji,jalan,hp})
     x,y  = titik KAKI di dunia · s = skala (1 = tinggi ±660 px) · arah 1 = hadap kanan, -1 = kiri
     pose / ekspresi = nama di POSE / EKSPRESI, atau objek hasil kunci()
     warna = entri TOKOH · bicara 0..1 = buka mulut · jalan = fase langkah (0 = diam) · hp = true → pegang ponsel
   Tokoh baru = tambah entri di TOKOH (di adegan.js juga boleh: TOKOH.fajar = {...}).
   ===================================================================================== */
const TOKOH={
  // tipe 'kacang': badan kapsul + kepala bulat + tangan-kaki seperti lidi
  reza:{tipe:'kacang',nama:'REZA',badan:['#FFD25E','#F2A93B','#C97B1E'],kancing:'#8A5410',kulit:['#FFE6C9','#F3C298','#CC9568'],
        rambut:['#33294A','#231B36','#150F22'],lengan:TINTA,kaki:TINTA,sepatu:['#FFFFFF','#E4E6F5','#AEB3D6'],potongan:'poni'},
  fajar:{tipe:'kacang',nama:'FAJAR',badan:['#9EA3B8','#767B94','#52566E'],kancing:'#3C3F55',kulit:['#FFE6C9','#F3C298','#CC9568'],
        rambut:['#33294A','#231B36','#150F22'],lengan:TINTA,kaki:TINTA,sepatu:['#FFFFFF','#E4E6F5','#AEB3D6'],potongan:'jabrik'},
  // tipe 'cewek': gaun + rambut panjang
  dina:{tipe:'cewek',nama:'DINA',badan:['#C7B0FF','#9C7BF0','#6944C0'],kulit:['#FFE9D2','#F5C8A2','#D39B72'],
        rambut:['#5A3A4C','#3F2535','#2A1623'],lengan:null,kaki:null,sepatu:['#FFFFFF','#E4E6F5','#AEB3D6'],iris:'#7B4A3B'},
  nisa:{tipe:'cewek',nama:'NISA',badan:['#8EE3B8','#4CC38C','#2A8C63'],kulit:['#FFE9D2','#F5C8A2','#D39B72'],
        rambut:['#2A2438','#1B1727','#100D18'],lengan:null,kaki:null,sepatu:['#FFFFFF','#E4E6F5','#AEB3D6'],iris:'#3B5B7A'},
  sasa:{tipe:'cewek',nama:'SASA',badan:['#FFC27A','#FF9A3D','#C9661B'],kulit:['#FFE9D2','#F5C8A2','#D39B72'],
        rambut:['#6B4A2B','#4C321C','#321F10'],lengan:null,kaki:null,sepatu:['#FFFFFF','#E4E6F5','#AEB3D6'],iris:'#4B6B3B'}};

/* Pose: J = tujuan tangan jauh, D = tangan dekat (koordinat lokal: kaki 0, ke atas negatif, bahu ≈ −420).
   miring = badan condong (rad), tunduk = kepala turun (px), tengok = kepala miring (rad), kJ/kD = sisi siku. */
const POSE={
  diri:   {J:[112,-250],D:[-112,-250],miring:0,tunduk:0,tengok:0,kJ:1,kD:-1},
  hp:     {J:[88,-340],D:[-52,-410],miring:0,tunduk:10,tengok:.04,kJ:1,kD:-1},
  baca:   {J:[96,-330],D:[-40,-396],miring:.03,tunduk:16,tengok:.08,kJ:1,kD:-1},
  lemas:  {J:[104,-190],D:[-104,-190],miring:.08,tunduk:26,tengok:.16,kJ:1,kD:-1},
  tunjuk: {J:[270,-560],D:[-112,-262],miring:-.03,tunduk:0,tengok:-.08,kJ:-1,kD:-1},
  kaget:  {J:[150,-640],D:[-150,-640],miring:-.05,tunduk:-8,tengok:-.1,kJ:1,kD:-1},
  tawa:   {J:[40,-318],D:[-40,-318],miring:-.1,tunduk:-10,tengok:-.12,kJ:1,kD:-1},
  pinggang:{J:[96,-330],D:[-96,-330],miring:0,tunduk:0,tengok:0,kJ:-1,kD:1},
  tutupMuka:{J:[34,-540],D:[-34,-530],miring:.04,tunduk:20,tengok:.1,kJ:1,kD:-1},
  lambai: {J:[200,-640],D:[-112,-250],miring:-.02,tunduk:0,tengok:-.06,kJ:1,kD:-1}};
/* Ekspresi: mata = dot|lebar|spiral|senyum|sinis|tutup · mulut = datar|senyum|lemas|tawa|O|sedih · alis -1..1 (turun..naik)
   pipi 0..1 (merona) · keringat 0..1 · tengok -1..1 (wajah menoleh) · lx,ly arah lirik */
const EKSPRESI={
  netral:{mata:'dot',mulut:'datar',alis:0,pipi:0,keringat:0,tengok:0,lx:0,ly:0},
  senang:{mata:'dot',mulut:'senyum',alis:.3,pipi:.4,keringat:0,tengok:0,lx:0,ly:0},
  tawa:  {mata:'senyum',mulut:'tawa',alis:.5,pipi:.8,keringat:0,tengok:0,lx:0,ly:0},
  lemas: {mata:'spiral',mulut:'lemas',alis:-.3,pipi:0,keringat:1,tengok:0,lx:0,ly:0},
  kaget: {mata:'lebar',mulut:'O',alis:1,pipi:0,keringat:.3,tengok:0,lx:0,ly:0},
  jengkel:{mata:'sinis',mulut:'datar',alis:-.5,pipi:0,keringat:0,tengok:0,lx:.4,ly:0},
  malu:  {mata:'dot',mulut:'lemas',alis:.2,pipi:1,keringat:.6,tengok:.4,lx:-.5,ly:.5},
  sedih: {mata:'dot',mulut:'sedih',alis:-.7,pipi:0,keringat:0,tengok:0,lx:0,ly:.4},
  pejam: {mata:'tutup',mulut:'senyum',alis:.2,pipi:.3,keringat:0,tengok:0,lx:0,ly:0}};
// campur dua objek (angka digeser halus, teks pindah di tengah)
function campur(a,b,k){const o={};for(const n in b){const u=a[n],v=b[n];o[n]=Array.isArray(v)?v.map((x,i)=>lerp(u[i],x,k)):typeof v==='number'?lerp(u??v,v,k):(k<.5&&u!=null?u:v);}return o;}
// kunci(t,[[detik,'nama'|objek,lama],...],kamus) -> objek yang bergeser halus. Sebelum kunci pertama = kunci pertama.
function kunci(t,daftar,kamus){const ambil=v=>typeof v==='string'?kamus[v]:v;let cur=ambil(daftar[0][1]);
  for(let i=1;i<daftar.length;i++){const[t0,v,d=.3]=daftar[i];if(t<t0)break;cur=campur(cur,ambil(v),E.io(seg(t,t0,t0+d)));}return cur;}
function kedip(t,b){const p=3.1+(b%3)*.5,f=(t+b*1.37)%p;return f<.13?Math.sin(f/.13*PI):0;}

/* mulut dari kata: KATA (kata.js bila ada suara asli, jika tidak perkiraan dari naskah). siapa = id tokoh = kolom `s` di NASKAH */
function bukaMulut(t,siapa){const tq=Math.floor(t*15)/15,K=(window.KATA&&window.KATA.length)?window.KATA:(window.KATA_PERKIRAAN||[]);
  for(const k of K)if(k.s===siapa&&tq>=k.t0&&tq<k.t1){const u=(tq-k.t0)/(k.t1-k.t0),n=(k.w.match(/[aiueo]/gi)||[1]).length;
    return clamp(.25+.75*Math.abs(Math.sin(u*PI*n)))*Math.min(1,Math.sin(PI*clamp(u))*3);}return 0;}

/* ---------- gambar ---------- */
function lenganGaris(c,S,T,tk,wr){const r=ik(S,T,108,108,tk);c.lineCap='round';c.lineJoin='round';
  c.strokeStyle=TINTA;c.lineWidth=wr.lengan?13:17;c.beginPath();c.moveTo(S[0],S[1]);c.lineTo(r.e[0],r.e[1]);c.lineTo(r.h[0],r.h[1]);c.stroke();
  if(!wr.lengan){c.strokeStyle=wr.kulit[1];c.lineWidth=8;c.beginPath();c.moveTo(S[0],S[1]);c.lineTo(r.e[0],r.e[1]);c.lineTo(r.h[0],r.h[1]);c.stroke();}
  bulat(c,r.h[0],r.h[1],19,19,wr.kulit,6,.4,.8);return r.h;}
function ponsel(c,h){c.save();c.translate(h[0]+4,h[1]-30);c.rotate(-.12);c.beginPath();c.roundRect(-30,-52,60,104,12);c.fillStyle='#12122B';c.fill();c.lineWidth=6;c.strokeStyle=TINTA;c.stroke();
  c.beginPath();c.roundRect(-24,-44,48,88,7);c.fillStyle='#5BC8FF';c.fill();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-24,-44,18,88);c.restore();
  bulat(c,h[0]-6,h[1]-8,19,19,'#F3C298',6);}

function figur(c,o){
  const t=o.t||0,s=o.s||1,ar=o.arah||1,wr=o.warna,bc=clamp(o.bicara||0),b0=o.biji||0,cew=wr.tipe==='cewek';
  const p=typeof o.pose==='string'?POSE[o.pose]:o.pose,e=typeof o.ekspresi==='string'?EKSPRESI[o.ekspresi]:o.ekspresi;
  const ph=o.jalan||0,bob=Math.sin(t*2.4+b0)*3-Math.abs(Math.sin(ph))*12;
  c.save();c.translate(o.x,o.y);c.scale(s*ar,s);c.lineJoin='round';c.lineCap='round';
  // bayangan di lantai
  c.fillStyle='rgba(20,16,50,.22)';elips(c,0,6,96,17);c.fill();
  // kaki (garis) + sepatu
  for(const sd of[1,-1]){const sw=Math.sin(ph+(sd>0?0:PI)),fx=sd*40+sw*46,fy=-Math.max(0,Math.cos(ph+(sd>0?0:PI)))*30*(ph?1:0),hx=sd*34,hy=-168+bob;
    const lk=cew?wr.kulit[1]:wr.kaki;c.strokeStyle=TINTA;c.lineWidth=cew?17:13;c.beginPath();c.moveTo(hx,hy);c.lineTo(fx,fy-14);c.stroke();
    if(cew){c.strokeStyle=lk;c.lineWidth=8;c.beginPath();c.moveTo(hx,hy);c.lineTo(fx,fy-14);c.stroke();}
    bulat(c,fx+10,fy-9,36,15,wr.sepatu,6,.4,.8);}
  c.translate(0,bob);c.translate(0,-165);c.rotate(p.miring||0);c.translate(0,165);
  const bahuJ=[66,-418],bahuD=[-66,-418],hx=0,hy=-566+(p.tunduk||0)-bc*3;
  // rambut belakang (cewek)
  if(cew)isi(c,[[-112,hy-8],[-108,hy-76],[-62,hy-118],[0,hy-126],[64,hy-118],[110,hy-76],[116,hy-4],[126,hy+148],[78,hy+196],[-80,hy+196],[-128,hy+148]],wr.rambut,7);
  // tangan jauh
  const tJ=[p.J[0],p.J[1]],hJ=lenganGaris(c,bahuJ,tJ,p.kJ,wr);
  // badan
  if(cew){isi(c,[[-72,-440],[72,-440],[84,-380],[126,-168],[-126,-168],[-84,-380]],wr.badan,7,.3,.72);
    c.strokeStyle=wr.badan[2];c.lineWidth=5;c.beginPath();c.moveTo(-70,-330);c.quadraticCurveTo(0,-296,70,-330);c.stroke();
    kapsul(c,[-60,-436],[60,-436],14,14,wr.badan,6);}
  else{kapsul(c,[0,-250],[0,-400],88,88,wr.badan,8,.3,.72);
    c.fillStyle=wr.kancing;for(let i=0;i<4;i++){elips(c,2,-228-i*52,9,9);c.fill();}
    c.strokeStyle=wr.badan[2];c.lineWidth=5;c.beginPath();c.moveTo(0,-470);c.lineTo(0,-170);c.stroke();}
  // kepala
  c.save();c.translate(hx,hy);c.rotate(p.tengok||0);kepalaFigur(c,wr,e,t,bc,b0,cew);c.restore();
  // tangan dekat (+ ponsel)
  const hD=lenganGaris(c,bahuD,p.D,p.kD,wr);if(o.hp)ponsel(c,hD);
  c.restore();}

function kepalaFigur(c,wr,e,t,bc,b0,cew){
  const K=wr.kulit,R=wr.rambut,rx=cew?92:100,ry=cew?100:96,ox=(e.tengok||0)*18;
  if(!cew){bulat(c,-rx+6,10,15,22,K,6,.4,.8);}
  bulat(c,0,0,rx,ry,K,8,.1,.86);
  // pipi merona
  if(e.pipi>0){c.globalAlpha=e.pipi*.65;c.fillStyle='#FF7B8E';elips(c,-58+ox,34,22,12);c.fill();elips(c,58+ox,34,22,12);c.fill();c.globalAlpha=1;}
  // mata
  const kd=kedip(t,b0+1),buka=1-kd*.92;c.lineCap='round';c.lineJoin='round';
  for(const sd of[-1,1]){const ex=sd*40+ox,ey=4;c.strokeStyle=TINTA;c.fillStyle=TINTA;
    if(e.mata==='dot'){const rr=cew?[15,21]:[11,16];
      if(cew){elips(c,ex,ey,rr[0]*1.15,rr[1]*buka);c.fillStyle='#FFFFFF';c.fill();c.lineWidth=5;c.stroke();
        c.save();elips(c,ex,ey,rr[0]*1.15,rr[1]*buka);c.clip();c.fillStyle=wr.iris;elips(c,ex+e.lx*5,ey+e.ly*6+2,rr[0]*.85,rr[1]*.95*buka);c.fill();c.fillStyle='#160C26';elips(c,ex+e.lx*5,ey+e.ly*6+2,rr[0]*.4,rr[1]*.5*buka);c.fill();
        c.fillStyle='#FFFFFF';elips(c,ex+e.lx*5-4,ey-6,5,5);c.fill();c.restore();
        c.lineWidth=5;c.beginPath();c.moveTo(ex-rr[0]*1.2,ey-rr[1]*.5);c.lineTo(ex-rr[0]*1.7,ey-rr[1]*.8);c.stroke();}
      else{elips(c,ex+e.lx*5,ey+e.ly*5,rr[0],rr[1]*buka);c.fill();c.fillStyle='#FFFFFF';elips(c,ex+e.lx*5-3,ey+e.ly*5-5*buka,4,4);c.fill();}}
    else if(e.mata==='lebar'){elips(c,ex,ey,27,31);c.fillStyle='#FFFFFF';c.fill();c.lineWidth=6;c.stroke();c.fillStyle=TINTA;elips(c,ex+e.lx*6,ey+e.ly*6,8,9);c.fill();}
    else if(e.mata==='spiral'){c.lineWidth=5;c.beginPath();for(let a=0;a<=PI*5.5;a+=.25){const r=a/(PI*5.5)*25,an=a*sd+t*5*sd;c.lineTo(ex+Math.cos(an)*r,ey+Math.sin(an)*r);}c.stroke();}
    else if(e.mata==='senyum'){c.lineWidth=8;c.beginPath();c.moveTo(ex-22,ey+10);c.quadraticCurveTo(ex,ey-24,ex+22,ey+10);c.stroke();}
    else if(e.mata==='tutup'){c.lineWidth=8;c.beginPath();c.moveTo(ex-20,ey);c.quadraticCurveTo(ex,ey+14,ex+20,ey);c.stroke();}
    else if(e.mata==='sinis'){elips(c,ex,ey+4,24,22);c.fillStyle='#FFFFFF';c.fill();c.lineWidth=6;c.stroke();c.fillStyle=TINTA;elips(c,ex+e.lx*8,ey+12,9,9);c.fill();
      c.fillStyle=K[1];c.beginPath();c.rect(ex-30,ey-22,60,24+(1-buka)*20);c.fill();c.lineWidth=7;c.beginPath();c.moveTo(ex-28,ey+2);c.lineTo(ex+28,ey+2);c.stroke();}
    // alis: alis > 0 naik, alis < 0 mengerut (ujung dalam turun)
    if(e.mata==='dot'||e.mata==='lebar'||e.mata==='sinis'){const ay=ey-(e.mata==='lebar'?50:40)-Math.max(0,e.alis)*12,drop=-Math.min(0,e.alis)*10;
      c.lineWidth=7;c.beginPath();c.moveTo(ex+sd*19,ay-drop*.3);c.lineTo(ex-sd*19,ay+drop);c.stroke();}
  }
  // hidung kecil
  c.strokeStyle=TINTA;c.lineWidth=5;c.beginPath();c.moveTo(ox+4,22);c.quadraticCurveTo(ox+14,32,ox+2,34);c.stroke();
  // mulut
  const mx=ox,my=64,mo=bc;c.lineWidth=7;c.strokeStyle=TINTA;
  if(mo>.08&&e.mulut!=='tawa'){const h=8+mo*30;elips(c,mx,my+h*.25,20+mo*8,h);c.fillStyle='#5E1A2E';c.fill();c.save();elips(c,mx,my+h*.25,20+mo*8,h);c.clip();c.fillStyle='#F07A86';elips(c,mx,my+h*1.1,18,h*.5);c.fill();c.restore();c.lineWidth=6;elips(c,mx,my+h*.25,20+mo*8,h);c.stroke();}
  else if(e.mulut==='tawa'){const m0=my-4;c.beginPath();c.moveTo(mx-38,m0-4);c.quadraticCurveTo(mx,m0+8,mx+38,m0-4);c.quadraticCurveTo(mx+32,m0+38,mx,m0+40);c.quadraticCurveTo(mx-32,m0+38,mx-38,m0-4);c.closePath();
    c.fillStyle='#5E1A2E';c.fill();c.save();c.clip();c.fillStyle='#FFFFFF';c.fillRect(mx-44,m0-6,88,14);c.fillStyle='#F07A86';elips(c,mx,m0+40,24,14);c.fill();c.restore();c.lineWidth=6;c.stroke();}
  else if(e.mulut==='O'){elips(c,mx,my+10,14,20);c.fillStyle='#5E1A2E';c.fill();c.lineWidth=6;c.stroke();}
  else if(e.mulut==='senyum'){c.beginPath();c.moveTo(mx-26,my);c.quadraticCurveTo(mx,my+30,mx+26,my);c.stroke();}
  else if(e.mulut==='sedih'){c.beginPath();c.moveTo(mx-24,my+16);c.quadraticCurveTo(mx,my-10,mx+24,my+16);c.stroke();}
  else if(e.mulut==='lemas'){c.beginPath();for(let i=0;i<=24;i++){const u=i/24;c.lineTo(mx-34+u*68,my+8+Math.sin(u*PI*3+t*7)*6);}c.stroke();}
  else{c.beginPath();c.moveTo(mx-22,my+4);c.lineTo(mx+22,my+4);c.stroke();}
  // keringat (tetes jatuh di dahi)
  if(e.keringat>.02){const a=e.keringat;for(let i=0;i<2;i++){const f=(t*.9+i*.5)%1,x=(i?-1:1)*(rx*.72)+(i?-8:10),y=-ry*.35+f*70;
    c.globalAlpha=Math.min(1,a*1.3)*(1-f*.5);c.beginPath();c.moveTo(x,y-22);c.quadraticCurveTo(x+16,y+6,x,y+16);c.quadraticCurveTo(x-16,y+6,x,y-22);c.closePath();c.fillStyle='#9ADFFF';c.fill();c.lineWidth=4.5;c.strokeStyle=TINTA;c.stroke();c.globalAlpha=1;}}
  // rambut depan
  if(cew){isi(c,[[-112,-16],[-112,-86],[-62,-130],[0,-138],[66,-130],[112,-84],[110,-6],[96,-40],[70,-64],[34,-92],[-6,-90],[-44,-74],[-82,-40]],R,7);
    c.fillStyle='rgba(255,255,255,.28)';jalur(c,[[-60,-110],[10,-122],[46,-112],[0,-104]]);c.fill();}
  else if(wr.potongan==='jabrik'){isi(c,[[-106,-6],[-112,-70],[-84,-96],[-96,-150],[-52,-112],[-34,-170],[-6,-118],[22,-176],[40,-116],[84,-150],[78,-96],[112,-70],[106,-6],[84,-40],[60,-60],[34,-40],[8,-70],[-18,-44],[-44,-66],[-70,-38]],R,7);}
  else{isi(c,[[-106,-4],[-110,-62],[-78,-102],[0,-116],[78,-102],[110,-62],[106,-4],[82,-34],[60,-16],[38,-38],[14,-14],[-8,-40],[-30,-16],[-54,-38],[-80,-16]],R,7);
    c.fillStyle='rgba(255,255,255,.22)';jalur(c,[[-60,-92],[10,-104],[44,-96],[0,-88]]);c.fill();}
}
