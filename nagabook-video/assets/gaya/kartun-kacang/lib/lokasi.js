/* =====================================================================================
   KARTUN KACANG · lib/lokasi.js — PUSTAKA LOKASI (kode bersama)
   Tiap lokasi = { lantai, gambar(c,cam,t) }.
     lantai  = y tempat kaki tokoh berpijak
     gambar  = menggambar dunia berlapis: langit d.05 → gedung/dinding jauh (kabur) d.25 → dinding d.6 → lantai + benda depan d1
   Aturan gaya: latar TANPA garis tinta (bidang 3 nada + kabut), hanya tokoh & benda yang disentuh tokoh yang bergaris.
   LOKASI BARU: tambah entri di adegan.js:  LOKASI['nama']={lantai:1500,gambar(c,cam,t){...}}  lalu pakai  lokasi:'nama'  di ADEGAN.
   Lokasi bawaan: gang-malam · kamar · kafe · taman-sore · kelas · atap-senja · kamar-malam · kamar-siang · kamar-cewek
   ===================================================================================== */
const LOKASI={};
const gradV=(c,y0,y1,stops)=>{const g=c.createLinearGradient(0,y0,0,y1);stops.forEach(([o,k])=>g.addColorStop(o,k));return g;};
// lantai berpetak: y0 = tepi atas lantai
function petakLantai(c,y0,k,garis,tinggi=74,lebar=150){kotak(c,-900,y0,3400,2200,k,0,.12,.55);c.strokeStyle=garis;c.lineWidth=5;c.beginPath();
  for(let y=y0,i=0;y<y0+1500;y+=tinggi*(1+i*.12),i++){c.moveTo(-900,y);c.lineTo(2500,y);const g=lebar*(1+i*.12),off=(i%2)*g/2;for(let x=-900+off;x<2500;x+=g){c.moveTo(x,y);c.lineTo(x,y+tinggi*(1+i*.12));}}c.stroke();}
function jendelaKota(c,x,y,w,h,aktif,benih){for(let r=0;r<h/84;r++)for(let q=0;q<w/70;q++){const on=hash(benih*31+r*7+q)>aktif;
  c.fillStyle=on?'#FFD66B':'rgba(20,24,70,.55)';c.fillRect(x+16+q*70,y+22+r*84,40,52);}}

/* ---------- 1. GANG MALAM: gang kota, dinding krem, pintu bercahaya, langit biru-ungu ---------- */
LOKASI['gang-malam']={lantai:1500,gambar(c,cam,t){
  pasang(c,cam,.05);c.fillStyle=gradV(c,-400,1100,[[0,'#14173F'],[.6,'#2F3585'],[1,'#5B5FB8']]);c.fillRect(-1200,-800,4400,2600);
  pasang(c,cam,.08);cahaya(c,820,260,300,'255,246,214',.85);c.fillStyle='#FFF6D6';elips(c,820,260,62,62);c.fill();
  pasang(c,cam,.25);tempelKabur(c,'gang-jauh',-720,60,2650,1750,7,g=>{for(let i=0;i<11;i++){const x=-700+i*230,h=620+hash(i)*520;g.fillStyle=i%2?'#2B3076':'#23286A';g.fillRect(x,1250-h,212,h+500);jendelaKota(g,x,1250-h,200,h-40,.42,i+1);}});
  pasang(c,cam,.6);
  kotak(c,-900,300,1120,1500,['#3A4090','#2C3278','#212663']);jendelaKota(c,-880,420,1060,700,.5,31);          // gedung kiri
  kotak(c,1010,260,1200,1540,['#3A4090','#2C3278','#212663']);jendelaKota(c,1040,380,1120,720,.55,47);         // gedung kanan
  kotak(c,220,420,790,1380,['#F6E8C4','#E6D3A6','#C7B27F'],0,.22,.6);                                         // dinding krem
  c.fillStyle='rgba(255,255,255,.2)';c.fillRect(220,420,790,30);
  cahaya(c,590,1000,520,'255,251,225',.95);kotak(c,420,760,400,1040,['#FFFFFF','#FFF8E2','#F2E6BF']);          // pintu bercahaya
  kotak(c,396,736,448,34,['#D9C79A','#C0AB7A','#9C8858']);kotak(c,380,1760,480,40,['#D9C79A','#C0AB7A','#9C8858']);
  c.fillStyle='rgba(120,100,60,.18)';for(let i=0;i<6;i++)c.fillRect(250,520+i*210,730,6);
  pasang(c,cam,1);petakLantai(c,1440,['#8A8DD0','#6D70B8','#53569B'],'rgba(40,40,100,.45)');
  c.fillStyle='rgba(255,252,225,.35)';jalur(c,[[420,1440],[820,1440],[1020,1800],[240,1800]]);c.fill();           // sorot cahaya pintu di tanah
  // tiang lampu depan
  kotak(c,918,330,28,1130,['#4B4F8F','#383C78','#2A2D60']);kotak(c,860,300,150,36,['#4B4F8F','#383C78','#2A2D60']);cahaya(c,935,350,420,'255,224,140',.8);
  // tong sampah kecil
  isi(c,[[1010,1380],[1110,1380],[1096,1498],[1024,1498]],['#7FD0B4','#4FAF92','#2F8A70'],0);kotak(c,1000,1362,120,26,['#9BE0C8','#6CC3A5','#3F9D84']);}};

/* ---------- 2. KAMAR: dinding peach, jendela bulan, kasur biru, lampu meja hangat ---------- */
LOKASI['kamar']={lantai:1500,gambar(c,cam,t){
  pasang(c,cam,.6);kotak(c,-900,-200,3400,1700,['#FFD9C7','#F7B9A0','#DB977F']);c.fillStyle='rgba(255,255,255,.28)';for(let x=-880;x<2500;x+=120)c.fillRect(x,-200,40,1700);
  // jendela + langit malam
  kotak(c,560,330,430,520,gradV(c,330,850,[[0,'#202B6B'],[1,'#5560B5']]));c.fillStyle='#FFF7DA';elips(c,860,470,46,46);c.fill();cahaya(c,860,470,200,'255,246,214',.6);
  for(let i=0;i<9;i++){c.fillStyle='#FFFFFF';elips(c,600+hash(i)*340,370+hash(i+9)*300,3+hash(i+4)*3,3+hash(i+4)*3);c.fill();}
  kotak(c,540,310,470,26,['#FFFFFF','#E9E4F2','#BDB3D4']);kotak(c,540,850,470,34,['#FFFFFF','#E9E4F2','#BDB3D4']);kotak(c,540,310,24,570,['#FFFFFF','#E9E4F2','#BDB3D4']);kotak(c,986,310,24,570,['#FFFFFF','#E9E4F2','#BDB3D4']);kotak(c,764,310,18,570,['#FFFFFF','#E9E4F2','#BDB3D4']);
  // poster & bingkai
  kotak(c,100,420,250,330,['#FFFFFF','#EDEAF7','#C9C3E0']);kotak(c,124,444,202,210,['#7FD6C2','#4EB8A3','#2E8E7C']);bulat(c,225,520,44,44,'#FFE27A',0);kotak(c,124,672,160,16,'#8E88B8');kotak(c,124,704,110,14,'#B5B0D2');
  kotak(c,1130,520,200,150,['#FFFFFF','#EDEAF7','#C9C3E0']);bulat(c,1230,596,52,40,['#FF9AA8','#F2667B','#C2405A'],0);
  // lemari kecil + lampu meja
  pasang(c,cam,.9);kotak(c,1190,1180,330,320,['#C98F5B','#A9703F','#7C4D26']);kotak(c,1190,1180,330,30,['#E3AE7B','#C98F5B','#A9703F']);
  kotak(c,1330,1090,30,92,['#7E7AA8','#5E5A88','#46426C']);isi(c,[[1290,1000],[1400,1000],[1428,1096],[1262,1096]],['#FFE9A8','#FFD472','#F0B03B'],0);cahaya(c,1345,1050,300,'255,222,140',.7);
  pasang(c,cam,1);
  // lantai kayu
  kotak(c,-900,1440,3400,1400,['#D9A06B','#BC834F','#92612F'],0,.15,.55);c.strokeStyle='rgba(90,50,20,.35)';c.lineWidth=5;c.beginPath();for(let y=1440;y<2400;y+=88){c.moveTo(-900,y);c.lineTo(2500,y);}for(let x=-900;x<2500;x+=300){c.moveTo(x,1440);c.lineTo(x-80,2400);}c.stroke();
  // kasur kiri
  isi(c,[[-300,1230],[430,1230],[430,1490],[-300,1490]],['#F4F1FF','#DAD3F2','#AFA5D6'],0);isi(c,[[-300,1300],[430,1300],[430,1500],[-300,1500]],['#7FB6FF','#4F8CEB','#335FC0'],0,.25,.6);
  bulat(c,330,1250,110,56,['#FFFFFF','#E9E4F2','#BDB3D4'],0);kotak(c,-320,1180,60,330,['#B9754A','#935729','#6B3C18']);
  c.fillStyle='rgba(20,16,50,.28)';c.fillRect(-300,1490,730,26);}};

/* ---------- 3. KAFE: dinding kayu hangat, lampu gantung, konter, lantai papan catur ---------- */
LOKASI['kafe']={lantai:1500,gambar(c,cam,t){
  pasang(c,cam,.6);kotak(c,-900,-200,3400,1100,['#FFEFD2','#F6D9A5','#DFB57A']);kotak(c,-900,860,3400,640,['#9A6A45','#7C5030','#573518'],0,.2,.6);
  c.strokeStyle='rgba(40,20,5,.3)';c.lineWidth=5;c.beginPath();for(let x=-900;x<2500;x+=110){c.moveTo(x,860);c.lineTo(x,1500);}c.stroke();kotak(c,-900,846,3400,30,['#D9A56B','#B98450','#8F6030']);
  // jendela ke jalan
  kotak(c,120,300,520,470,gradV(c,300,770,[[0,'#8FD3FF'],[1,'#E3F6FF']]));kotak(c,100,280,560,24,['#FFFFFF','#EAE0CF','#C9B79A']);kotak(c,100,770,560,30,['#FFFFFF','#EAE0CF','#C9B79A']);kotak(c,370,300,20,470,['#FFFFFF','#EAE0CF','#C9B79A']);
  tempelKabur(c,'kafe-luar',60,480,640,360,5,g=>{g.fillStyle='#BFE3C9';elips(g,220,720,120,80);g.fill();g.fillStyle='#E7B7A0';g.fillRect(470,560,140,210);});
  // papan menu
  kotak(c,760,300,360,440,['#3C4A4F','#2E3A3F','#1F292D']);kotak(c,750,290,380,20,['#C58A53','#A56C3A','#7C4C22']);c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<5;i++){c.fillRect(800,360+i*66,i%2?200:250,10);c.fillRect(1040,360+i*66,50,10);}
  c.fillStyle='#FFD66B';c.font='800 44px Poppins,sans-serif';c.textAlign='left';c.fillText('MENU',800,350);
  // lampu gantung
  pasang(c,cam,.8);for(const x of[260,640,1020,1400]){c.fillStyle='#3A2A1E';c.fillRect(x-4,-300,8,520);isi(c,[[x-70,300],[x+70,300],[x+36,220],[x-36,220]],['#FFD47A','#F2A93B','#C97B1E'],0);cahaya(c,x,330,360,'255,220,140',.65);}
  pasang(c,cam,1);
  // lantai catur
  kotak(c,-900,1440,3400,1200,'#EFE4CF');c.fillStyle='#CDB791';for(let r=0;r<10;r++)for(let q=-8;q<24;q++)if((r+q)%2===0){const y=1440+r*82*(1+r*.05);c.fillRect(q*140,y,140,82*(1+r*.05));}
  // konter kanan + mesin kopi
  kotak(c,1180,1130,620,380,['#B8794A','#955A30','#6C3E1B']);kotak(c,1160,1096,660,50,['#E3B07E','#C98F5B','#A56F3F']);
  isi(c,[[1260,1010],[1420,1010],[1420,1096],[1260,1096]],['#CFD6E0','#9EA9BA','#6E7A90'],0);bulat(c,1340,1016,42,30,['#F3F5FA','#C9D0DD','#98A3B8'],0);
  kotak(c,1500,1020,50,76,['#FFFFFF','#E2E6F0','#B5BCCF']);kotak(c,1580,1040,50,56,['#FFD2DA','#F29AA9','#C86377']);
  // tanaman pot
  isi(c,[[-120,1380],[-30,1380],[-44,1500],[-106,1500]],['#FFB59A','#F07E5E','#C0563F'],0);for(let i=0;i<5;i++){c.fillStyle=['#8FD66E','#5CC35B','#3A9A45'][i%3];elips(c,-75+(i-2)*26,1300-(i%2)*30+Math.sin(t*1.4+i)*3,34,70,(i-2)*.25);c.fill();}}};

/* ---------- 4. TAMAN SORE: langit oranye, pohon, pagar, bangku ---------- */
LOKASI['taman-sore']={lantai:1520,gambar(c,cam,t){
  pasang(c,cam,.05);c.fillStyle=gradV(c,-400,1200,[[0,'#FF8A5C'],[.5,'#FFC48A'],[1,'#FFE9C2']]);c.fillRect(-1200,-800,4400,2800);
  pasang(c,cam,.08);cahaya(c,360,880,520,'255,236,170',.9);c.fillStyle='#FFF4C9';elips(c,360,880,110,110);c.fill();
  pasang(c,cam,.12);for(const[x,y,s]of[[200,420,1.0],[820,300,.8],[1300,520,1.2],[-300,560,.9]]){const ox=(x+t*8)%1900-300;c.fillStyle='rgba(255,246,230,.92)';[[0,0,110],[-90,24,76],[96,22,84],[-36,-30,70],[44,-34,76]].forEach(([u,v,r])=>{elips(c,ox+u*s,y+v*s,r*s,r*.7*s);c.fill();});}
  pasang(c,cam,.25);tempelKabur(c,'taman-bukit1',-940,780,3500,460,5,g=>{g.fillStyle='#B07AA6';g.beginPath();g.moveTo(-900,1200);for(let i=0;i<=20;i++)g.lineTo(-900+i*160,1000-Math.sin(i*.7)*90-Math.sin(i*1.9)*30);g.lineTo(2500,1200);g.fill();});
  pasang(c,cam,.4);tempelKabur(c,'taman-bukit2',-940,1000,3500,340,5,g=>{g.fillStyle='#8D5E97';g.beginPath();g.moveTo(-900,1300);for(let i=0;i<=20;i++)g.lineTo(-900+i*160,1130-Math.sin(i*.9+1)*60);g.lineTo(2500,1300);g.fill();});
  pasang(c,cam,.7);for(const[x,s]of[[-80,1.1],[560,.9],[1180,1.2],[1700,1]]){kotak(c,x-26*s,880,52*s,700,['#9A5E3B','#7A4426','#552B14']);
    [[0,720,230],[-150,820,170],[150,800,180],[-60,640,170],[80,610,190]].forEach(([u,v,r])=>{c.fillStyle='#6E3F7F';elips(c,x+u*s,v*s*.95+10,r*s,r*.85*s);c.fill();});
    [[0,720,230],[-150,820,170],[150,800,180],[-60,640,170],[80,610,190]].forEach(([u,v,r])=>{c.fillStyle='#E4793F';elips(c,x+u*s-14,v*s*.95-8,r*s*.92,r*.78*s);c.fill();});
    [[-60,640,150],[80,610,160],[0,720,190]].forEach(([u,v,r])=>{c.fillStyle='#FFB561';elips(c,x+u*s-30,v*s*.95-34,r*s*.6,r*.5*s);c.fill();});}
  pasang(c,cam,1);kotak(c,-900,1470,3400,1400,['#B7D86A','#86BF55','#5C9A3E'],0,.15,.55);
  kotak(c,-900,1500,3400,90,['#F2D9A0','#D9B878','#B08F52']);   // jalan setapak
  // pagar
  for(let x=-900;x<2500;x+=96){kotak(c,x,1330,52,170,['#F7EBD3','#E1CDA5','#BCA375']);}kotak(c,-900,1370,3400,26,['#F7EBD3','#E1CDA5','#BCA375']);kotak(c,-900,1450,3400,26,['#F7EBD3','#E1CDA5','#BCA375']);
  // bangku
  kotak(c,720,1360,420,40,['#C98F5B','#A9703F','#7C4D26'],0);kotak(c,720,1420,420,34,['#C98F5B','#A9703F','#7C4D26'],0);kotak(c,740,1456,34,110,['#4B4F6F','#383B58','#272941']);kotak(c,1086,1456,34,110,['#4B4F6F','#383B58','#272941']);kotak(c,720,1290,420,30,['#C98F5B','#A9703F','#7C4D26'],0);
  // daun jatuh
  const r=rng(11);c.fillStyle='#FF9A4D';for(let i=0;i<14;i++){const bx=r()*1500-200,sp=60+r()*60,x=(bx+t*20+Math.sin(t*2+i)*30)%1700-200,y=((r()*1800+t*sp)%1900)-100;c.save();c.translate(x,y);c.rotate(t*2+i);elips(c,0,0,14,7);c.fill();c.restore();}}};

/* ---------- 5. KELAS: dinding mint, papan tulis hijau, meja-bangku, jendela siang ---------- */
LOKASI['kelas']={lantai:1500,gambar(c,cam,t){
  pasang(c,cam,.6);kotak(c,-900,-200,3400,1700,['#DFF7EC','#BDE9D6','#92CDB5']);kotak(c,-900,1000,3400,500,['#8FBFA8','#6FA58B','#4F8269'],0);
  kotak(c,200,300,860,520,['#4F8F78','#3A735E','#285746']);kotak(c,180,280,900,24,['#D8B27A','#B98F55','#8F6B38']);kotak(c,180,800,900,28,['#D8B27A','#B98F55','#8F6B38']);
  c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(260,400);c.lineTo(520,380);c.moveTo(260,470);c.lineTo(700,450);c.moveTo(260,540);c.lineTo(440,530);c.stroke();
  kotak(c,1240,330,330,470,gradV(c,330,800,[[0,'#9CDCFF'],[1,'#E8F8FF']]));kotak(c,1220,310,370,22,['#FFFFFF','#E2EAE6','#B9C7BF']);kotak(c,1220,800,370,26,['#FFFFFF','#E2EAE6','#B9C7BF']);kotak(c,1395,330,20,470,['#FFFFFF','#E2EAE6','#B9C7BF']);
  bulat(c,1090,980,52,52,['#FFFFFF','#E2EAE6','#B9C7BF'],0);c.strokeStyle='#4F8269';c.lineWidth=6;c.beginPath();c.moveTo(1090,980);c.lineTo(1090,946);c.moveTo(1090,980);c.lineTo(1112,988);c.stroke();   // jam
  pasang(c,cam,1);kotak(c,-900,1440,3400,1200,['#E7C99A','#CFA96F','#A98046'],0,.15,.55);c.strokeStyle='rgba(90,55,20,.28)';c.lineWidth=5;c.beginPath();for(let y=1440;y<2300;y+=100){c.moveTo(-900,y);c.lineTo(2500,y);}c.stroke();
  for(const[x,s]of[[1180,1],[1550,1]]){kotak(c,x-100*s,1290,200*s,26,['#E3B07E','#C98F5B','#A56F3F'],0);kotak(c,x-84*s,1316,16,184,['#5E6A8F','#46517A','#323B5D']);kotak(c,x+68*s,1316,16,184,['#5E6A8F','#46517A','#323B5D']);}}};

/* ---------- 6. ATAP SENJA: langit magenta-oranye, siluet kota, pagar atap ---------- */
LOKASI['atap-senja']={lantai:1500,gambar(c,cam,t){
  pasang(c,cam,.05);c.fillStyle=gradV(c,-400,1200,[[0,'#3E2A7A'],[.45,'#C4507E'],[.8,'#FF9A6B'],[1,'#FFD39A']]);c.fillRect(-1200,-800,4400,2800);
  pasang(c,cam,.1);cahaya(c,540,1000,620,'255,214,150',.9);for(let i=0;i<14;i++){c.fillStyle='rgba(255,255,255,.8)';elips(c,hash(i)*1500-200,hash(i+5)*500,2.5,2.5);c.fill();}
  pasang(c,cam,.25);tempelKabur(c,'atap-jauh',-830,380,2700,1350,6,g=>{for(let i=0;i<14;i++){const x=-800+i*190,h=300+hash(i)*520;g.fillStyle=i%2?'#5B3A86':'#4A2F78';g.fillRect(x,1250-h,170,h+400);}});
  pasang(c,cam,.55);for(let i=0;i<9;i++){const x=-800+i*290,h=200+hash(i+20)*420;c.fillStyle='#33215F';c.fillRect(x,1400-h,250,h+300);jendelaKota(c,x,1400-h,250,h-40,.6,i+60);}
  pasang(c,cam,1);kotak(c,-900,1450,3400,1400,['#8E88B8','#6C6798','#4D4876'],0,.15,.55);c.strokeStyle='rgba(30,20,70,.4)';c.lineWidth=5;c.beginPath();for(let x=-900;x<2500;x+=260){c.moveTo(x,1450);c.lineTo(x-120,2500);}c.stroke();
  kotak(c,-900,1250,3400,28,['#C9C4E8','#A29CCB','#7A74A8']);for(let x=-900;x<2500;x+=140)kotak(c,x,1278,18,180,['#C9C4E8','#A29CCB','#7A74A8']);kotak(c,-900,1370,3400,18,['#C9C4E8','#A29CCB','#7A74A8']);}};

/* ---------- 7. KAMAR-MALAM: dinding navy, jendela bulan, rak buku, lampu meja (cocok untuk close-up bust) ---------- */
LOKASI['kamar-malam']={lantai:1500,gambar(c,cam,t){
  pasang(c,cam,.6);kotak(c,-900,-300,3400,1750,gradV(c,-300,1450,[[0,'#232C5E'],[1,'#313B78']]));
  kotak(c,60,260,380,470,gradV(c,260,730,[[0,'#10153A'],[1,'#27306B']]));c.fillStyle='#FFF4D1';elips(c,300,420,44,44);c.fill();cahaya(c,300,420,180,'255,240,190',.5);
  for(let i=0;i<7;i++){c.fillStyle='#FFFFFF';elips(c,100+hash(i)*300,300+hash(i+9)*360,3,3);c.fill();}
  kotak(c,40,240,420,24,['#E7A8C0','#D17D9F','#A85478']);kotak(c,40,730,420,30,['#E7A8C0','#D17D9F','#A85478']);kotak(c,40,240,24,520,['#E7A8C0','#D17D9F','#A85478']);kotak(c,436,240,24,520,['#E7A8C0','#D17D9F','#A85478']);
  kotak(c,720,520,420,26,['#C98F5B','#A9703F','#7C4D26']);const kol=['#FF6F6F','#FFC93C','#4CC38C','#6C8CFF'];for(let i=0;i<6;i++){kotak(c,740+i*60,420+hash(i)*20,46,100-hash(i)*20,kol[i%4],0);}
  bulat(c,1020,430,38,38,['#FFFFFF','#E6E6F5','#B8B8D8'],0);
  pasang(c,cam,.9);kotak(c,1150,1020,260,520,['#7C5A44','#5E4130','#43291B']);kotak(c,1250,880,24,150,['#8E88B8','#6C6798','#4D4876']);isi(c,[[1190,780],[1330,780],[1362,886],[1158,886]],['#FFE9A8','#FFD472','#F0B03B'],0);cahaya(c,1260,820,320,'255,222,140',.7);
  pasang(c,cam,1);kotak(c,-900,1380,3400,1400,['#4B4577','#393362','#2A2548'],0,.15,.55);c.strokeStyle='rgba(20,15,50,.4)';c.lineWidth=5;c.beginPath();for(let y=1380;y<2300;y+=96){c.moveTo(-900,y);c.lineTo(2500,y);}c.stroke();}};

/* ---------- 8. KAMAR-SIANG: dinding biru muda, jendela + tirai pink, lampu, lantai kayu ---------- */
LOKASI['kamar-siang']={lantai:1500,gambar(c,cam,t){
  pasang(c,cam,.6);kotak(c,-900,-300,3400,1750,['#B9D2EA','#A5C1DD','#8EAFCE']);
  kotak(c,70,240,420,500,gradV(c,240,740,[[0,'#9ED8FF'],[1,'#E6F7FF']]));c.fillStyle='#FFF1B8';elips(c,170,340,46,46);c.fill();
  kotak(c,48,214,464,26,['#FFFFFF','#E6ECF4','#BCC8D8']);kotak(c,48,740,464,30,['#FFFFFF','#E6ECF4','#BCC8D8']);kotak(c,265,240,18,500,['#FFFFFF','#E6ECF4','#BCC8D8']);
  kotak(c,-20,200,70,620,['#E88BA5','#D2627F','#A8405C']);kotak(c,1180,380,260,26,['#C98F5B','#A9703F','#7C4D26']);bulat(c,1310,330,48,40,['#7ED957','#4FB243','#2F8A30'],0);
  pasang(c,cam,.9);kotak(c,1000,1100,240,420,['#7C5A44','#5E4130','#43291B']);kotak(c,1110,950,22,160,['#8E88B8','#6C6798','#4D4876']);isi(c,[[1052,860],[1190,860],[1220,960],[1022,960]],['#FFFFFF','#EDEAF7','#C9C3E0'],0);cahaya(c,1120,900,260,'255,246,214',.45);
  pasang(c,cam,1);kotak(c,-900,1380,3400,1400,['#D9B890','#BC9467','#92703F'],0,.15,.55);c.strokeStyle='rgba(90,50,20,.3)';c.lineWidth=5;c.beginPath();for(let y=1380;y<2300;y+=100){c.moveTo(-900,y);c.lineTo(2500,y);}c.stroke();}};

/* ---------- 9. KAMAR-CEWEK: dinding peach, lampu hias, bingkai polaroid, rak tanaman ---------- */
LOKASI['kamar-cewek']={lantai:1500,gambar(c,cam,t){
  pasang(c,cam,.6);kotak(c,-900,-300,3400,1750,['#F7DACD','#EEC3B2','#D9A18E']);
  c.strokeStyle='#6E4B3A';c.lineWidth=4;c.beginPath();c.moveTo(-100,150);c.quadraticCurveTo(540,260,1200,140);c.stroke();
  for(let i=0;i<15;i++){const u=i/14,x=-100+u*1300,y=150+Math.sin(u*PI)*92-(1-u)*u*0+(u*u*-10);c.fillStyle='#FFE9A8';elips(c,x,y+14,10,13);c.fill();cahaya(c,x,y+14,46,'255,230,150',.55);}
  kotak(c,90,330,250,330,['#FFFFFF','#EDEAF7','#C9C3E0']);kotak(c,114,354,202,230,['#FFC2D6','#FF9CB8','#E0678A']);bulat(c,215,460,46,46,['#FFFFFF','#F3E8F8','#D9C8E6'],0);
  kotak(c,720,520,420,26,['#C98F5B','#A9703F','#7C4D26']);isi(c,[[800,430],[880,430],[870,520],[810,520]],['#FFB59A','#F07E5E','#C0563F'],0);for(let i=0;i<4;i++){c.fillStyle=['#8FD66E','#5CC35B','#3A9A45'][i%3];elips(c,840+(i-1.5)*18,380-(i%2)*18,14,48,(i-1.5)*.25);c.fill();}
  const kol=['#FF6F6F','#6C8CFF','#FFC93C'];for(let i=0;i<3;i++)kotak(c,950+i*42,420-i*8,36,100+i*8,kol[i],0);
  pasang(c,cam,1);kotak(c,-900,1380,3400,1400,['#E2B48F','#C99669','#9E7345'],0,.15,.55);c.strokeStyle='rgba(90,50,20,.3)';c.lineWidth=5;c.beginPath();for(let y=1380;y<2300;y+=100){c.moveTo(-900,y);c.lineTo(2500,y);}c.stroke();}};
