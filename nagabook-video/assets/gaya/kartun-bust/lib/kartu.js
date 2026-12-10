/* =====================================================================================
   KARTUN BUST · lib/kartu.js — latar warna penuh, plakat miring, kartu UI (DM, grid postingan, story, chat, ebook),
   chip reaksi, diagram tangga. Semua digambar di koordinat LAYAR (1080×1920), muncul dengan pop.
   ad.kartu = [{j:'dm'|'grid'|'story'|'chat'|'ebook'|'plakat'|'chip', x, y, a:muncul, b:hilang, ...opsi}]
   ===================================================================================== */
const _tex={};
function latarWarna(c,bg,t){reset(c);const w=bg.warna||['#FF2E93','#D61C7A'];c.fillStyle=gradV(c,0,H,[[0,w[0]],[1,w[1]]]);c.fillRect(0,0,W,H);
  if(bg.titik!==false){const kunciTex='titik'+w[1];let tx=_tex[kunciTex];if(!tx){tx=_tex[kunciTex]=kanvas(W,H);const g=tx.getContext('2d');g.fillStyle='rgba(0,0,0,.10)';
    for(let y=0;y<H;y+=34)for(let x=((y/34)%2)*17;x<W;x+=34){const r=1.5+4.5*(y/H);g.beginPath();g.arc(x,y,r,0,7);g.fill();}}
    c.drawImage(tx,0,Math.sin(t*.5)*6);}}
function hati(c,x,y,r,warna,lw=0){c.beginPath();c.moveTo(x,y+r*.9);c.bezierCurveTo(x-r*1.5,y-r*.1,x-r*.8,y-r*1.2,x,y-r*.4);c.bezierCurveTo(x+r*.8,y-r*1.2,x+r*1.5,y-r*.1,x,y+r*.9);c.closePath();c.fillStyle=warna;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=TINTA;c.stroke();}}
function kartuDasar(c,x,y,w,h,k,rot=0,fn){const s=E.back(clamp(k));c.save();c.translate(x,y);c.rotate(rot*PI/180);c.scale(s,s);
  c.shadowColor='rgba(10,10,40,.35)';c.shadowBlur=36;c.shadowOffsetY=14;c.beginPath();c.roundRect(-w/2,-h/2,w,h,38);c.fillStyle='#FFFFFF';c.fill();c.shadowColor='transparent';
  c.save();c.beginPath();c.roundRect(-w/2,-h/2,w,h,38);c.clip();fn(w,h);c.restore();c.restore();}
function barisStatus(c,w,h,jam){c.fillStyle='#1D1B3A';c.font='600 24px Poppins,sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillText(jam||'20.01',-w/2+34,-h/2+36);
  for(let i=0;i<3;i++){c.beginPath();c.arc(w/2-72+i*16,-h/2+36,4,0,7);c.fill();}}
function kepalaKartu(c,w,y,nama,ket){c.fillStyle='#1D1B3A';c.font='800 34px Poppins,sans-serif';c.textAlign='left';c.textBaseline='middle';
  c.fillText('‹',-w/2+30,y);bulat(c,-w/2+104,y,30,30,['#FFC2D6','#FF8FB5','#E0568A'],0);c.fillStyle='#FFF';elips(c,-w/2+104,y-6,10,10);c.fill();elips(c,-w/2+104,y+14,18,11);c.fill();
  c.fillStyle='#1D1B3A';c.font='800 32px Poppins,sans-serif';c.fillText(nama||'sinta',-w/2+152,y-12);c.fillStyle='#8A8DA8';c.font='600 22px Poppins,sans-serif';c.fillText(ket||'Active now',-w/2+152,y+16);}
function bubble(c,xKanan,y,teks,warna,teksWarna,maks=520,uk=34,kiri=false){c.font=`600 ${uk}px Poppins,sans-serif`;const L=bungkus(c,teks,maks),bw=Math.min(maks+60,Math.max(...L.map(l=>c.measureText(l).width))+60),bh=L.length*(uk+14)+34;
  const x0=kiri?xKanan:xKanan-bw;c.beginPath();c.roundRect(x0,y,bw,bh,30);c.fillStyle=warna;c.fill();c.fillStyle=teksWarna;c.textAlign='left';c.textBaseline='alphabetic';L.forEach((l,i)=>c.fillText(l,x0+30,y+uk+14+i*(uk+14)-2));return bh;}
function kolomKetik(c,w,y,teks='Message...'){c.beginPath();c.roundRect(-w/2+30,y,w-60,64,32);c.fillStyle='#F1F2F8';c.fill();c.fillStyle='#A8ABC8';c.font='600 24px Poppins,sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillText(teks,-w/2+60,y+33);}

function kartuDM(c,x,y,o,k){const w=o.w||780;c.font='600 34px Poppins,sans-serif';const L=bungkus(c,o.pesan||'',440),h=330+L.length*48;
  kartuDasar(c,x,y,w,h,k,o.rot||0,(w,h)=>{barisStatus(c,w,h,o.jam);kepalaKartu(c,w,-h/2+104,o.nama,o.ket);
    (o.dari==='dia'?bubble(c,-w/2+34,-h/2+158,o.pesan||'','#E4E6F4','#1D1B3A',440,34,true):bubble(c,w/2-34,-h/2+158,o.pesan||'',o.warna||'#3D5BFF','#FFFFFF',440));kolomKetik(c,w,h/2-96);});}
function kartuGrid(c,x,y,o,k){const w=o.w||640,pas=['#FBD3C6','#CFE1F2','#EFE0D2','#C9E4CF','#F8D4E4','#DDD6F3','#F6E0C5','#D5ECEF','#E8F4D0'],n=o.baris||3,h=130+n*(w/3-2)+20;
  kartuDasar(c,x,y,w,h,k,o.rot||0,(w,h)=>{barisStatus(c,w,h,o.jam||'02.13');c.fillStyle='#1D1B3A';c.font='800 26px Poppins,sans-serif';c.textAlign='left';c.fillText('‹  '+(o.judul||'Posts · 2019'),-w/2+34,-h/2+84);
    const s=w/3;for(let r=0;r<n;r++)for(let q=0;q<3;q++){const i=r*3+q,gx=-w/2+q*s,gy=-h/2+124+r*(s-2);c.fillStyle=pas[i%pas.length];c.fillRect(gx,gy,s-4,s-6);if(i<(o.isi??8))hati(c,gx+s/2-2,gy+s/2-4,40,i===4?'#FF2E7A':'#FF3B6B');}});}
function gambarKopi(c,w,h){c.fillStyle='#CFE8F2';c.fillRect(-w/2,-h/2,w,h);c.fillStyle='#E9D2B0';c.fillRect(-w/2,h*.12,w,h);
  c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.roundRect(-w*.3,-h*.34,w*.6,h*.62,10);c.fill();
  isi(c,[[-w*.2,-h*.2],[w*.2,-h*.2],[w*.15,h*.3],[-w*.15,h*.3]],['#F5E6D2','#E3C6A0','#B8895E'],4);
  isi(c,[[-w*.19,-h*.02],[w*.19,-h*.02],[w*.15,h*.3],[-w*.15,h*.3]],['#B0724A','#8E5435','#643A22'],0);
  for(let i=0;i<3;i++){c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.roundRect(-w*.12+i*w*.09,-h*.14+i*8,w*.07,w*.07,8);c.fill();}
  c.strokeStyle='#3D5BFF';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(w*.05,h*.25);c.lineTo(w*.1,-h*.34);c.stroke();
  c.fillStyle='#1D1B3A';c.beginPath();c.roundRect(-w*.12,h*.02,w*.24,34,10);c.fill();c.fillStyle='#fff';c.font='800 20px Poppins,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('kopi susu',0,h*.02+18);}
function gambarRak(c,w,h){c.fillStyle='#F0DCC4';c.fillRect(-w/2,-h/2,w,h);const kol=['#E5584A','#3D5BFF','#FFC93C','#4CC38C','#A07BF0','#FF8A3D','#2FC7B8'];
  for(let r=0;r<3;r++){const y0=-h*.3+r*h*.27;let x=-w*.36;for(let i=0;i<9;i++){const bw=24+hash(r*9+i)*20,bh=h*.17+hash(r*9+i+40)*h*.05;c.fillStyle=kol[(r*3+i)%kol.length];c.fillRect(x,y0-bh,bw,bh);c.strokeStyle=TINTA;c.lineWidth=3;c.strokeRect(x,y0-bh,bw,bh);x+=bw+4;if(x>w*.34)break;}
    c.fillStyle='#9A6A45';c.fillRect(-w*.4,y0,w*.8,14);}
  c.strokeStyle='#9A6A45';c.lineWidth=14;c.strokeRect(-w*.4,-h*.4,w*.8,h*.84);}
function kartuStory(c,x,y,o,k){const w=o.w||620,h=o.h||880;
  kartuDasar(c,x,y,w,h,k,o.rot||0,(w,h)=>{const gw=w,gh=h-210;c.save();c.translate(0,-h/2+110+gh/2);c.beginPath();c.rect(-gw/2,-gh/2,gw,gh);c.clip();
    (o.gambar==='rak-buku'?gambarRak:gambarKopi)(c,gw,gh);c.restore();
    c.fillStyle='rgba(30,30,60,.25)';c.fillRect(-w/2+24,-h/2+24,w-48,6);c.fillStyle='#FFF';c.fillRect(-w/2+24,-h/2+24,(w-48)*(.4+.2*Math.sin(k)),6);
    bulat(c,-w/2+62,-h/2+72,26,26,['#FFC2D6','#FF8FB5','#E0568A'],0);c.fillStyle='#1D1B3A';c.font='800 28px Poppins,sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillText(o.nama||'sinta',-w/2+104,-h/2+72);
    kolomKetik(c,w,h/2-92,'Kirim pesan');});}
function kartuChat(c,x,y,o,k){const w=o.w||760;c.font='600 32px Poppins,sans-serif';const L=bungkus(c,o.pesan||'',440),h=300+L.length*46+(o.gambar?180:0);
  kartuDasar(c,x,y,w,h,k,o.rot||0,(w,h)=>{kepalaKartu(c,w,-h/2+70,o.nama,o.ket);let yy=-h/2+130;
    if(o.gambar){c.save();c.translate(w/2-130,yy+80);c.beginPath();c.roundRect(-70,-80,140,160,18);c.clip();(o.gambar==='rak-buku'?gambarRak:gambarKopi)(c,140,160);c.restore();yy+=176;}
    (o.dari==='dia'?bubble(c,-w/2+34,yy,o.pesan||'','#E4E6F4','#1D1B3A',440,32,true):bubble(c,w/2-34,yy,o.pesan||'',o.warna||'#3D5BFF','#FFFFFF',440,32));kolomKetik(c,w,h/2-96);});}
function kartuEbook(c,x,y,o,k){const w=o.w||600,h=o.h||780,s=E.back(clamp(k));c.save();c.translate(x,y);c.rotate((o.rot??-4)*PI/180);c.scale(s,s);
  c.shadowColor='rgba(10,10,40,.4)';c.shadowBlur=30;c.shadowOffsetY=14;c.fillStyle='#FFFFFF';c.fillRect(-w/2,-h/2,w,h);c.shadowColor='transparent';
  c.fillStyle='#8A8DA8';c.font='600 22px "DejaVu Sans Mono",monospace';c.textAlign='left';c.textBaseline='middle';c.fillText(o.atas||'EBOOK · NAGABOOK.ID',-w/2+44,-h/2+54);
  const baris=(o.judul||'judul|ebook').split('|');let yy=-h/2+170;c.font='800 56px Poppins,sans-serif';
  for(const b of baris){const hl=b[0]==='*',tx=hl?b.slice(1):b,lw=c.measureText(tx).width;if(hl){c.fillStyle='#FF2E93';c.fillRect(-w/2+36,yy-34,lw+16,68);c.fillStyle='#FFF';}else c.fillStyle='#111118';c.fillText(tx,-w/2+44,yy+2);yy+=76;}
  c.fillStyle='#111118';c.beginPath();c.roundRect(-w/2+44,h/2-130,70,56,12);c.fill();c.fillStyle='#FFF';for(let i=0;i<3;i++){c.beginPath();c.arc(-w/2+64+i*16,h/2-102,5,0,7);c.fill();}
  c.restore();}
function chipTeks(c,x,y,teks,k,o={}){if(k<=0)return;const s=E.back(clamp(k));c.save();c.translate(x,y);c.scale(s,s);c.font=`600 ${o.ukuran||34}px Poppins,sans-serif`;const w=c.measureText(teks).width+60,h=(o.ukuran||34)+36;
  c.beginPath();c.roundRect(-w/2,-h/2,w,h,h/2);c.fillStyle=o.warna||'#EEF0F7';c.fill();c.lineWidth=3;c.strokeStyle='rgba(29,27,58,.5)';c.stroke();c.fillStyle='#1D1B3A';c.textAlign='center';c.textBaseline='middle';c.fillText(teks,0,2);c.restore();}
function plakat(c,x,y,teks,o={}){const k=o.k??1;if(k<=0)return;const g={hitam:['#111118','#FFFFFF'],putih:['#FFFFFF','#111118'],pink:['#FF2E93','#111118'],biru:['#2D5BFF','#FFFFFF'],kuning:['#FFD23F','#111118'],garis:['rgba(255,255,255,.88)','#FF2E93']}[o.gaya||'hitam'],uk=o.ukuran||92;
  c.save();c.translate(x,y);c.rotate((o.rot??-4)*PI/180);const s=E.back(clamp(k));c.scale(s,s);c.font=`800 ${uk}px Poppins,sans-serif`;const w=c.measureText(teks).width+uk*.9,h=uk*1.42;
  c.fillStyle='rgba(10,10,40,.3)';c.beginPath();c.roundRect(-w/2+9,-h/2+11,w,h,8);c.fill();c.beginPath();c.roundRect(-w/2,-h/2,w,h,8);c.fillStyle=g[0];c.fill();
  if(o.gaya==='garis'){c.lineWidth=8;c.strokeStyle='#FF2E93';c.stroke();}
  c.fillStyle=g[1];c.textAlign='center';c.textBaseline='middle';c.fillText(teks,0,uk*.05);c.restore();}

function lapisKartu(c,ad,tl,t){for(const f of ad.kartu||[]){const k=seg(tl,f.a,f.a+.32)*(1-seg(tl,f.b??1e9,(f.b??1e9)+.2));if(k<=0)continue;const x=f.x??W/2,y=f.y??420;
  if(f.j==='dm')kartuDM(c,x,y,f,k);else if(f.j==='grid')kartuGrid(c,x,y,f,k);else if(f.j==='story')kartuStory(c,x,y,f,k);else if(f.j==='chat')kartuChat(c,x,y,f,k);
  else if(f.j==='ebook')kartuEbook(c,x,y,f,k);else if(f.j==='chip')chipTeks(c,x,y,f.teks||'',k,f);else if(f.j==='plakat')plakat(c,x,y,f.teks||'',Object.assign({},f,{k}));
  else throw new Error('kartu tidak dikenal: '+f.j+' (ada: dm grid story chat ebook chip plakat)');}}

/* ---------- MODE.tangga: diagram tangga + tokoh mini naik tiap langkah ----------
   ad.tangga={langkah:5, anak:[{tokoh:'raka',pos:[[detik,langkahKe],...]}]}   langkahKe 0..langkah-1 */
function mini(c,x,y,s,wr,hadap=1,t=0,nunjuk=false){c.save();c.translate(x,y);c.scale(s*hadap,s);c.lineJoin='round';c.lineCap='round';const bob=Math.sin(t*3)*2;
  c.strokeStyle=TINTA;c.lineWidth=11;for(const sd of[-1,1]){c.beginPath();c.moveTo(sd*16,-70);c.lineTo(sd*18,-6);c.stroke();}
  isi(c,[[-40,-70+bob],[40,-70+bob],[46,-150+bob],[-46,-150+bob]],wr.baju,6);
  c.strokeStyle=TINTA;c.lineWidth=10;c.beginPath();c.moveTo(-44,-140+bob);c.lineTo(-70,-92+bob);c.moveTo(44,-140+bob);c.lineTo(nunjuk?96:70,nunjuk?-150+bob:-92+bob);c.stroke();
  bulat(c,0,-205+bob,52,50,wr.kulit,6,.1,.86);c.fillStyle=TINTA;elips(c,-17,-203+bob,5,7);c.fill();elips(c,17,-203+bob,5,7);c.fill();c.lineWidth=5;c.strokeStyle=TINTA;c.beginPath();c.arc(0,-190+bob,13,.2,PI-.2);c.stroke();
  const R=wr.rambut;isi(c,[[-54,-205+bob],[-52,-236+bob],[0,-262+bob],[52,-236+bob],[54,-205+bob],[36,-224+bob],[0,-218+bob],[-34,-224+bob]],R,5);c.restore();}
MODE.tangga=function(c,ad,tl,t){const cam=kameraAdegan(ad,tl),L=LOKASI[ad.lokasi];if(!L)throw new Error('lokasi tidak dikenal: '+ad.lokasi);L.gambar(c,cam,t);
  const T=ad.tangga||{langkah:5,anak:[]},n=T.langkah||5,lebar=170,x0=W/2-(n*lebar)/2,dasar=1500,tinggi=i=>200+i*130;pasang(c,cam,1);
  for(let i=0;i<n;i++){const k=E.back(seg(tl,.1+i*.12,.5+i*.12));if(k<=0)continue;const h=tinggi(i)*k,x=x0+i*lebar;
    kotak(c,x,dasar-h,lebar,h,i%2?['#E3B98C','#C9976A','#A87848']:['#FFF3DC','#F0DDB5','#D5BF90'],6,.2,.7);}
  for(const a of T.anak||[]){const wr=TOKOHB[a.tokoh],P=a.pos||[[0,0]];let l=P[0][1];for(let i=1;i<P.length;i++){const[t0,v]=P[i];if(tl<t0)break;l=lerp(l,v,E.io(seg(tl,t0,t0+.5)));}
    const x=x0+l*lebar+lebar/2+(a.dx||0),y=dasar-tinggi(l)-(Math.abs(Math.sin(tl*8))*(l%1?14:0));mini(c,x,y,a.s||1.1,wr,a.arah||1,tl,a.nunjuk&&tl>=a.nunjuk);}
  reset(c);lapisKartu(c,ad,tl,t);vinyet(c,ad.vinyet??.14);};
