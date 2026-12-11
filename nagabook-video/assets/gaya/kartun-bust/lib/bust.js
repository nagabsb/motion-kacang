/* =====================================================================================
   KARTUN BUST · lib/bust.js — tokoh close-up (kepala besar + badan terpotong layar), garis putih ala stiker
   Memakai: alat.js, tokoh.js (EKSPRESI, kunci, bukaMulut) dari gaya kartun-kacang.  Mendaftarkan MODE.bust.
   ad.mode='bust' → ad.bust=[{tokoh,x,y,s,arah,hp,pose:[[detik,'nama',lama]],ekspresi:[[detik,'nama',lama]]}]
   Latar: ad.lokasi (dari LOKASI) atau ad.bg={warna:[atas,bawah],titik:true} (layar warna penuh).
   ===================================================================================== */
const bufC=kanvas(W,H),XC=bufC.getContext('2d'),bufS=kanvas(W,H),XS=bufS.getContext('2d');
const HRX=300,HRY=285,HCY=-290;   // kepala: setengah lebar, setengah tinggi, pusat y (anchor = pangkal leher)
const TOKOHB={
  raka:{tipe:'cowok',nama:'RAKA',kulit:['#E9B07F','#CF8F5E','#A96B3E'],rambut:['#2B2540','#1C1830','#110E20'],garis:'#FF8A3D',
        baju:['#37D5C6','#1FA89B','#127A70'],tali:'#FFFFFF'},
  sinta:{tipe:'cewek',nama:'SINTA',kulit:['#FAD3B0','#EBB48A','#CC9068'],rambut:['#7F4E36','#5F3825','#42271A'],klip:'#FFC93C',
        baju:['#CDB2FF','#A483F2','#7B58D2'],dalam:['#FFFFFF','#F1EAFB','#CFC3E6']},
  dimas:{tipe:'cowok',nama:'DIMAS',kulit:['#F2C7A0','#DDA77C','#B98558'],rambut:['#3B2A1E','#281C14','#190F0A'],garis:'#7CC0FF',
        baju:['#FFB05A','#F0872A','#B85F12'],tali:'#FFFFFF'},
  nadia:{tipe:'cewek',nama:'NADIA',kulit:['#F7CBA5','#E3A981','#C28460'],rambut:['#2B2540','#1C1830','#110E20'],klip:'#FF6FAE',
        baju:['#FF9EC4','#F06BA0','#BB3F78'],dalam:['#FFFFFF','#F1EAFB','#CFC3E6']}};
/* Pose: J = tujuan tangan kanan-layar, D = kiri-layar (koordinat lokal, pangkal leher 0,0; ke atas negatif). kJ/kD = sisi siku. */
const POSEB={
  hp:      {J:[170,250],D:[-170,250],miring:0,tunduk:0,tengok:0,kJ:-1,kD:1},
  santai:  {J:[470,560],D:[-470,560],miring:0,tunduk:0,tengok:0,kJ:-1,kD:1},
  tunjuk:  {J:[860,70],D:[-470,560],miring:-.02,tunduk:0,tengok:-.05,kJ:1,kD:1},
  lambai:  {J:[600,-330],D:[-470,560],miring:-.02,tunduk:0,tengok:-.05,kJ:-1,kD:1},
  tangan2: {J:[700,150],D:[-700,150],miring:0,tunduk:0,tengok:0,kJ:1,kD:-1},
  garuk:   {J:[250,-470],D:[-470,560],miring:.03,tunduk:0,tengok:.08,kJ:-1,kD:1},
  pipi:    {J:[260,-250],D:[-260,-250],miring:0,tunduk:10,tengok:.04,kJ:-1,kD:1},
  dada:    {J:[130,140],D:[-470,560],miring:0,tunduk:0,tengok:0,kJ:-1,kD:1}};

function lenganB(c,S,T,tk,wr){const r=ik(S,T,330,300,tk),k=wr.baju;c.lineJoin='round';c.lineCap='round';
  kapsul(c,S,r.e,74,62,k,8);kapsul(c,r.e,r.h,58,52,k,8);bulat(c,r.h[0],r.h[1],54,52,wr.kulit,7,.3,.8);}
function ponselB(c){c.save();c.translate(0,270);c.beginPath();c.roundRect(-110,-190,220,380,34);c.fillStyle='#14142B';c.fill();c.lineWidth=8;c.strokeStyle=TINTA;c.stroke();
  c.beginPath();c.roundRect(-94,-174,188,348,24);c.fillStyle='#232346';c.fill();c.fillStyle='rgba(255,255,255,.1)';c.fillRect(-94,-174,50,348);c.restore();}

function wajahB(c,wr,e,t,bc,b0){const R=HRX,ox=(e.tengok||0)*R*.12,cew=wr.tipe==='cewek',kd=kedip(t,b0+1),buka=1-kd*.92;c.lineCap='round';c.lineJoin='round';
  if(e.pipi>0){c.globalAlpha=e.pipi*.6;c.fillStyle='#FF6F8E';elips(c,-R*.64+ox,R*.38,R*.14,R*.075);c.fill();elips(c,R*.64+ox,R*.38,R*.14,R*.075);c.fill();c.globalAlpha=1;}
  for(const sd of[-1,1]){const ex=sd*R*.36+ox,ey=R*.04;c.strokeStyle=TINTA;c.fillStyle=TINTA;
    if(e.mata==='dot'){const rx=R*.062,ry=R*.088*buka;elips(c,ex+e.lx*8,ey+e.ly*8,rx,ry);c.fill();c.fillStyle='#FFF';elips(c,ex+e.lx*8-rx*.3,ey+e.ly*8-ry*.35,rx*.28,rx*.28);c.fill();
      if(cew){c.lineWidth=8;c.beginPath();c.moveTo(ex+sd*rx*.8,ey-ry*.6);c.lineTo(ex+sd*rx*2,ey-ry*1.1);c.stroke();}}
    else if(e.mata==='lebar'){elips(c,ex,ey,R*.125,R*.14);c.fillStyle='#FFF';c.fill();c.lineWidth=8;c.stroke();c.fillStyle=TINTA;elips(c,ex+e.lx*10,ey+e.ly*10,R*.04,R*.045);c.fill();}
    else if(e.mata==='spiral'){c.lineWidth=7;c.beginPath();for(let a=0;a<=PI*5.5;a+=.25){const r=a/(PI*5.5)*R*.12,an=a*sd+t*5*sd;c.lineTo(ex+Math.cos(an)*r,ey+Math.sin(an)*r);}c.stroke();}
    else if(e.mata==='senyum'){c.lineWidth=10;c.beginPath();c.moveTo(ex-R*.1,ey+R*.04);c.quadraticCurveTo(ex,ey-R*.12,ex+R*.1,ey+R*.04);c.stroke();}
    else if(e.mata==='tutup'){c.lineWidth=10;c.beginPath();c.moveTo(ex-R*.09,ey);c.quadraticCurveTo(ex,ey+R*.06,ex+R*.09,ey);c.stroke();}
    else if(e.mata==='sinis'){elips(c,ex,ey+R*.02,R*.1,R*.09);c.fillStyle='#FFF';c.fill();c.lineWidth=8;c.stroke();c.fillStyle=TINTA;elips(c,ex+e.lx*10,ey+R*.05,R*.04,R*.04);c.fill();
      c.fillStyle=wr.kulit[1];c.beginPath();c.rect(ex-R*.13,ey-R*.1,R*.26,R*.1+(1-buka)*R*.06);c.fill();c.lineWidth=10;c.beginPath();c.moveTo(ex-R*.12,ey);c.lineTo(ex+R*.12,ey);c.stroke();}
    if(e.mata==='dot'||e.mata==='lebar'||e.mata==='sinis'){const ay=ey-R*(e.mata==='lebar'?.2:.15)-Math.max(0,e.alis)*R*.05,drop=-Math.min(0,e.alis)*R*.04;
      c.lineWidth=9;c.beginPath();c.moveTo(ex+sd*R*.09,ay-drop*.3);c.lineTo(ex-sd*R*.09,ay+drop);c.stroke();}}
  const mx=ox,my=R*.5,mo=bc;c.strokeStyle=TINTA;c.lineWidth=9;
  if(mo>.08&&e.mulut!=='tawa'){const h=R*.04+mo*R*.12;elips(c,mx,my+h*.3,R*.1+mo*R*.03,h);c.fillStyle='#5E1A2E';c.fill();c.save();elips(c,mx,my+h*.3,R*.1+mo*R*.03,h);c.clip();c.fillStyle='#F07A86';elips(c,mx,my+h*1.2,R*.09,h*.55);c.fill();c.restore();c.lineWidth=8;elips(c,mx,my+h*.3,R*.1+mo*R*.03,h);c.stroke();}
  else if(e.mulut==='tawa'){c.beginPath();c.moveTo(mx-R*.2,my-R*.02);c.quadraticCurveTo(mx,my+R*.05,mx+R*.2,my-R*.02);c.quadraticCurveTo(mx+R*.16,my+R*.22,mx,my+R*.23);c.quadraticCurveTo(mx-R*.16,my+R*.22,mx-R*.2,my-R*.02);c.closePath();
    c.fillStyle='#5E1A2E';c.fill();c.save();c.clip();c.fillStyle='#FFF';c.fillRect(mx-R*.22,my-R*.04,R*.44,R*.07);c.fillStyle='#F07A86';elips(c,mx,my+R*.24,R*.12,R*.07);c.fill();c.restore();c.lineWidth=8;c.stroke();}
  else if(e.mulut==='O'){elips(c,mx,my+R*.05,R*.07,R*.1);c.fillStyle='#5E1A2E';c.fill();c.lineWidth=8;c.stroke();}
  else if(e.mulut==='senyum'){c.beginPath();c.moveTo(mx-R*.16,my);c.quadraticCurveTo(mx,my+R*.17,mx+R*.16,my);c.stroke();}
  else if(e.mulut==='sedih'){c.beginPath();c.moveTo(mx-R*.12,my+R*.08);c.quadraticCurveTo(mx,my-R*.06,mx+R*.12,my+R*.08);c.stroke();}
  else if(e.mulut==='lemas'){c.beginPath();for(let i=0;i<=24;i++){const u=i/24;c.lineTo(mx-R*.17+u*R*.34,my+R*.04+Math.sin(u*PI*3+t*7)*R*.025);}c.stroke();}
  else{c.beginPath();c.moveTo(mx-R*.1,my+R*.02);c.lineTo(mx+R*.1,my+R*.02);c.stroke();}
  if(e.keringat>.02){const a=e.keringat;for(let i=0;i<2;i++){const f=(t*.9+i*.5)%1,x=(i?-1:1)*R*.82,y=-R*.3+f*R*.35;c.globalAlpha=Math.min(1,a*1.3)*(1-f*.5);
    c.beginPath();c.moveTo(x,y-R*.1);c.quadraticCurveTo(x+R*.07,y+R*.03,x,y+R*.08);c.quadraticCurveTo(x-R*.07,y+R*.03,x,y-R*.1);c.closePath();c.fillStyle='#9ADFFF';c.fill();c.lineWidth=7;c.strokeStyle=TINTA;c.stroke();c.globalAlpha=1;}}}

function rambutDepan(c,wr){const R=HRX,y0=HCY,cew=wr.tipe==='cewek';
  if(cew){isi(c,[[-1.12*R,y0-.05*R],[-1.12*R,y0-.85*R],[-.6*R,y0-1.22*R],[0,y0-1.3*R],[.62*R,y0-1.22*R],[1.12*R,y0-.85*R],[1.1*R,y0-.05*R],[.95*R,y0-.42*R],[.55*R,y0-.62*R],[.1*R,y0-.7*R],[-.35*R,y0-.62*R],[-.8*R,y0-.42*R]],wr.rambut,8);
    c.fillStyle='rgba(255,255,255,.22)';jalur(c,[[-.55*R,y0-1.05*R],[.1*R,y0-1.15*R],[.45*R,y0-1.05*R],[0,y0-.97*R]]);c.fill();
    c.save();c.translate(.66*R,y0-.86*R);c.rotate(.2);isi(c,(()=>{const p=[];for(let i=0;i<10;i++){const r=i%2?.075*R:.18*R,a=i*PI/5-PI/2;p.push([Math.cos(a)*r,Math.sin(a)*r]);}return p;})(),wr.klip,7);c.restore();}
  else{const pts=[[-1.02*R,y0-.02*R],[-1.06*R,y0-.62*R],[-.78*R,y0-1.02*R],[0,y0-1.16*R],[.78*R,y0-1.02*R],[1.06*R,y0-.62*R],[1.02*R,y0-.02*R],[.8*R,y0-.34*R],[.58*R,y0-.16*R],[.36*R,y0-.4*R],[.14*R,y0-.14*R],[-.08*R,y0-.4*R],[-.3*R,y0-.16*R],[-.54*R,y0-.38*R],[-.8*R,y0-.16*R]];
    isi(c,pts,wr.rambut,8);c.save();jalur(c,pts);c.clip();c.fillStyle=wr.garis;jalur(c,[[-.18*R,y0-1.3*R],[.2*R,y0-1.3*R],[.46*R,y0-.1*R],[.08*R,y0-.12*R]]);c.fill();c.restore();
    c.fillStyle='rgba(255,255,255,.2)';jalur(c,[[-.6*R,y0-.95*R],[.05*R,y0-1.08*R],[.4*R,y0-1.0*R],[0,y0-.9*R]]);c.fill();}}

function bustRaw(c,o,t){const wr=TOKOHB[o.tokoh];if(!wr)throw new Error('tokoh bust tidak dikenal: '+o.tokoh+' (ada: '+Object.keys(TOKOHB).join(', ')+')');
  const p=o.pose,e=o.ekspresi,bc=clamp(o.bicara||0),b0=o.biji||0,cew=wr.tipe==='cewek',bob=Math.sin(t*2.2+b0)*5-bc*5,R=HRX;
  c.save();c.translate(o.x,o.y);c.scale(o.s*(o.arah||1),o.s);c.lineJoin='round';c.lineCap='round';c.translate(0,bob);c.rotate(p.miring||0);
  if(cew)isi(c,[[-1.18*R,-.4*R],[-1.2*R,HCY-.7*R],[-.6*R,HCY-1.2*R],[0,HCY-1.28*R],[.6*R,HCY-1.2*R],[1.2*R,HCY-.7*R],[1.18*R,.02*R],[.9*R,.15*R],[-.9*R,.15*R]],wr.rambut,8);
  else{c.fillStyle=wr.baju[2];elips(c,0,-30,R*1.1,R*.4);warnai(c,wr.baju[2],[-R*1.1,-30-R*.4,R*2.2,R*.8],8);}
  // badan
  if(cew){isi(c,[[-.9*R,-20],[.9*R,-20],[1.5*R,200],[1.7*R,900],[-1.7*R,900],[-1.5*R,200]],wr.baju,8,.3,.72);
    isi(c,[[-.42*R,-10],[.42*R,-10],[.5*R,360],[-.5*R,360]],wr.dalam,7);
    isi(c,[[-.42*R,-10],[0,150],[-.2*R,-30]],wr.baju,6);isi(c,[[.42*R,-10],[0,150],[.2*R,-30]],wr.baju,6);}
  else{isi(c,[[-.95*R,-20],[.95*R,-20],[1.55*R,220],[1.75*R,900],[-1.75*R,900],[-1.55*R,220]],wr.baju,8,.3,.72);
    for(const sd of[-1,1]){c.strokeStyle=TINTA;c.lineWidth=20;c.beginPath();c.moveTo(sd*.22*R,30);c.lineTo(sd*.26*R,.62*R);c.stroke();c.strokeStyle=wr.tali;c.lineWidth=11;c.stroke();bulat(c,sd*.26*R,.66*R,15,15,wr.tali,5);}
    isi(c,[[-1.0*R,.98*R],[1.0*R,.98*R],[1.18*R,1.55*R],[-1.18*R,1.55*R]],[wr.baju[1],wr.baju[1],wr.baju[2]],7);}
  // kepala
  c.save();c.translate(0,(p.tunduk||0));c.rotate(p.tengok||0);
  if(!cew){bulat(c,-HRX*.98,HCY+HRY*.1,.1*R,.14*R,wr.kulit,7);bulat(c,HRX*.98,HCY+HRY*.1,.1*R,.14*R,wr.kulit,7);}
  c.save();c.translate(0,HCY);bulat(c,0,0,HRX,HRY,wr.kulit,9,.1,.86);wajahB(c,wr,e,t,bc,b0);c.restore();rambutDepan(c,wr);c.restore();
  // ponsel + lengan
  if(o.hp)ponselB(c);
  const S1=[.98*R,90],S2=[-.98*R,90];lenganB(c,S1,p.J,p.kJ,wr);lenganB(c,S2,p.D,p.kD,wr);
  c.restore();}

// bust(c,cam,o): gambar tokoh + garis putih (stiker) di c. o={tokoh,x,y,s,arah,pose,ekspresi,bicara,biji,hp,t}
function bust(c,cam,o){const t=o.t||0,r=o.garis??13;XC.setTransform(1,0,0,1,0,0);XC.clearRect(0,0,W,H);pasang(XC,cam,1);bustRaw(XC,o,t);
  XS.setTransform(1,0,0,1,0,0);XS.globalCompositeOperation='source-over';XS.clearRect(0,0,W,H);XS.drawImage(bufC,0,0);XS.globalCompositeOperation='source-in';XS.fillStyle='#FFFFFF';XS.fillRect(0,0,W,H);XS.globalCompositeOperation='source-over';
  reset(c);for(let i=0;i<16;i++){const a=i/16*PI*2;c.drawImage(bufS,Math.cos(a)*r,Math.sin(a)*r);}c.drawImage(bufC,0,0);}

MODE.bust=function(c,ad,tl,t){const cam=kameraAdegan(ad,tl);
  if(ad.bg)latarWarna(c,ad.bg,t);else{const L=LOKASI[ad.lokasi];if(!L)throw new Error('lokasi tidak dikenal: '+ad.lokasi+' (ada: '+Object.keys(LOKASI).join(', ')+')');L.gambar(c,cam,t);}
  for(const a of ad.bust||[]){const pose=kunci(tl,a.pose||[[0,'santai']],POSEB),eks=kunci(tl,a.ekspresi||[[0,'netral']],EKSPRESI);
    bust(c,cam,{tokoh:a.tokoh,x:a.x??W/2,y:a.y??1390,s:a.s||1,arah:a.arah||1,pose,ekspresi:eks,bicara:(a.bicara===true&&!a.bisu)?bukaMulut(t,a.tokoh):0,biji:a.biji||0,hp:a.hp,t:tl,garis:a.garis});}
  reset(c);lapisKartu(c,ad,tl,t);vinyet(c,ad.vinyet??.14);};
