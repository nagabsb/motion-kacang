/* =====================================================================================
   adegan.js — "LO SUKA TEMEN KANTOR" (58.25 dtk, 8 beat, 7 lokasi + layar pink)
   Brand nagabook · gaya kartun-bust · VO ElevenLabs (Alqis · XotCjwyXKZut9iYp5lQ8 · eleven_v3)
   Intonasi: AUDIO TAG BAHASA INDONESIA, SATU tag per kalimat di AWAL kalimat.
             Tag = arahan emosi eleven_v3, BUKAN diucapkan; tidak ikut ke subtitle.
   voice_settings TIDAK dipakai (aturan owner).

   HOOK = JUDUL = SATU KALIMAT UTUH: "Lo suka temen kantor, tapi lo nggak berani chat."
   Diucapkan apa adanya di kalimat pertama VO dan tampil sebagai SATU blok teks
   (dibungkus mesin jadi 2 baris, bukan 3 baris desain terpisah).

   Waktu DIBANGKITKAN dari durasi klip VO terukur (timing.py), bukan diketik manual.

   ZONA AMAN (diukur dari potret 1080x1920):
     bust y=820 s=0.90  -> puncak kepala y≈303 · badan berakhir y≈1635
     kartu: pita ATAS y 160–270  atau  pita DADA y 1150–1520   (y 300–1100 = wajah, dilarang)
     subtitle y 1770 (.9219) · watermark y 1870 (.9740)
   ===================================================================================== */
const WATERMARK='nagabook.id';
const WM_Y=.9740;
const SUB_OPSI={aksen:'#FF2E93',y:.9219,font:"800 48px 'Poppins',sans-serif",maks:3};

/* posisi bust seragam — diukur, bukan ditebak */
const BY=820, BS=0.90;

/* teks VO bersih (tag dibuang). kata.js dari alignment ElevenLabs yang dipakai subtitle. */
const NASKAH=
[
  {t:0.15,  teks:"Lo suka temen kantor, tapi lo nggak berani chat.",s:'raka'},
  {t:3.59,  teks:"Tiap hari lo buka chat-nya.",s:'raka'},
  {t:5.40,  teks:"Tiap hari lo tutup lagi.",s:'raka'},
  {t:7.30,  teks:"Lo hafal jadwal istirahatnya.",s:'raka'},
  {t:9.60,  teks:"Lo tahu dia suka kopi apa.",s:'raka'},
  {t:11.90, teks:"Tapi obrolan lo cuma soal deadline.",s:'raka'},
  {t:14.47, teks:"Ini cara buka obrolan tanpa kelihatan nembak.",s:'raka'},
  {t:16.90, teks:"Cuma butuh satu kalimat.",s:'raka'},
  {t:19.11, teks:"Kirim gini.",s:'raka'},
  {t:20.10, teks:"Lo masih di kantor?",s:'raka'},
  {t:21.20, teks:"Gue mau turun bentar, mau nitip beli kopi nggak?",s:'raka'},
  {t:24.30, teks:"Perhatiin tiga hal.",s:'raka'},
  {t:26.10, teks:"Dia bilang mau?",s:'raka'},
  {t:27.30, teks:"Dia nyari alasan buat ketemu.",s:'raka'},
  {t:29.60, teks:"Dia bilang nggak usah tapi makasih?",s:'raka'},
  {t:31.90, teks:"Dia sopan, bukan tertarik.",s:'raka'},
  {t:33.80, teks:"Dia diem aja?",s:'raka'},
  {t:35.20, teks:"Lo udah dapat jawaban tanpa harus nanya.",s:'raka'},
  {t:38.94, teks:"Dan ini yang paling penting.",s:'raka'},
  {t:40.70, teks:"Jangan langsung bilang suka.",s:'raka'},
  {t:43.10, teks:"Kantor itu tempat lo ketemu dia tiap hari.",s:'raka'},
  {t:45.60, teks:"Kalau lo salah langkah, lo yang susah sendiri.",s:'raka'},
  {t:48.94, teks:"Yang bikin orang nyaman bukan lo berani nembak.",s:'raka'},
  {t:52.00, teks:"Tapi lo bikin obrolan biasa jadi nggak canggung.",s:'raka'},
  {t:54.62, teks:"Simpen kalimat tadi.",s:'raka'},
  {t:56.10, teks:"Buat besok pagi di kantor.",s:'raka'}];
const KUNCI=["suka","temen","kantor","chat","berani","hafal","kopi","deadline","satu","kalimat","kirim","tiga","sopan","diem","penting","jangan","simpen"];

/* ---- AUDIO: VO ElevenLabs, satu klip per beat ---- */
const AUDIO={vo:[
  {src:'assets/audio/vo-01.mp3',at:0.15,teks:"Lo suka temen kantor, tapi lo nggak berani chat."},
  {src:'assets/audio/vo-02.mp3',at:3.59,teks:"Tiap hari lo buka chat-nya. Tiap hari lo tutup lagi. Lo hafal jadwal istirahatnya. Lo tahu dia suka kopi apa. Tapi obrolan lo cuma soal deadline."},
  {src:'assets/audio/vo-03.mp3',at:14.47,teks:"Ini cara buka obrolan tanpa kelihatan nembak. Cuma butuh satu kalimat."},
  {src:'assets/audio/vo-04.mp3',at:19.11,teks:"Kirim gini. Lo masih di kantor? Gue mau turun bentar, mau nitip beli kopi nggak?"},
  {src:'assets/audio/vo-05.mp3',at:24.30,teks:"Perhatiin tiga hal. Dia bilang mau? Dia nyari alasan buat ketemu. Dia bilang nggak usah tapi makasih? Dia sopan, bukan tertarik. Dia diem aja? Lo udah dapat jawaban tanpa harus nanya."},
  {src:'assets/audio/vo-06.mp3',at:38.94,teks:"Dan ini yang paling penting. Jangan langsung bilang suka. Kantor itu tempat lo ketemu dia tiap hari. Kalau lo salah langkah, lo yang susah sendiri."},
  {src:'assets/audio/vo-07.mp3',at:48.94,teks:"Yang bikin orang nyaman bukan lo berani nembak. Tapi lo bikin obrolan biasa jadi nggak canggung."},
  {src:'assets/audio/vo-08.mp3',at:54.62,teks:"Simpen kalimat tadi. Buat besok pagi di kantor."}],
  music:null};

/* ---------- kartu HOOK: SATU kalimat utuh dalam satu blok ---------- */
function hookKotak(c,x,y,teks,k,o={}){
  if(k<=0)return;
  const s=E.back(clamp(k));
  c.save();c.translate(x,y);c.scale(s,s);c.rotate((o.rot??0)*PI/180);
  c.font="800 52px 'Poppins',sans-serif";
  const L=bungkus(c,teks,o.lebar||700);
  const lh=62,pad=28,w=Math.max(...L.map(l=>c.measureText(l).width))+pad*2,h=L.length*lh+pad*1.5;
  c.shadowColor='rgba(8,6,30,.45)';c.shadowBlur=34;c.shadowOffsetY=12;
  c.beginPath();c.roundRect(-w/2,-h/2,w,h,26);c.fillStyle='#FFFFFF';c.fill();
  c.shadowColor='transparent';
  c.fillStyle=TINTA;c.textAlign='center';c.textBaseline='middle';
  L.forEach((l,i)=>c.fillText(l,0,-h/2+pad*0.8+lh*0.55+i*lh));
  c.restore();}

/* mode beat 1: latar + tokoh (MODE.bust) lalu kartu hook satu kalimat di atasnya */
MODE.hookCover=function(c,ad,tl,t){
  MODE.bust(c,ad,tl,t);
  const hk=ad.hook;
  if(hk){const k=seg(tl,hk.a,hk.a+.42)*(1-seg(tl,hk.b??1e9,(hk.b??1e9)+.22));
    hookKotak(c,hk.x??W/2,hk.y??250,hk.teks,k,{lebar:hk.lebar||880,rot:hk.rot});}};

const ADEGAN=[
  /* 1 · 0.000–3.528 · kamar-malam · HOOK satu kalimat */
  {t0:0.0,
   t1:3.528,
   mode:'hookCover',
   lokasi:'kamar-malam',
   masuk:'potong',
   kam:[[0.0,540,960,1.0],[3.528,540,960,1.0]],
   bust:[{tokoh:'raka',y:1000,s:0.74,hp:true,pose:[[0.0,"hp"]],ekspresi:[[0.0,"malu"],[1.6,"kaget",0.3]]}],
   hook:{teks:"Lo suka temen kantor, tapi lo nggak berani chat.",x:540,y:330,a:0.25,b:3.30,lebar:700,rot:-1.5},
   kartu:[{j:'plakat',x:540,y:1270,a:0.9,teks:"SUKA",gaya:'pink',rot:-4,ukuran:92},
          {j:'chip',x:540,y:1440,a:2.0,teks:"temen kantor",ukuran:34,warna:'#FFE0E8'}]},

  /* 2 · 3.528–14.410 · kamar-siang · GEJALA */
  {t0:3.528,
   t1:14.410,
   mode:'bust',
   lokasi:'kamar-siang',
   masuk:'whip',
   kam:[[0.0,520,1000,1.05],[10.882,540,960,1.15]],
   bust:[{tokoh:'raka',y:BY,s:BS,hp:true,pose:[[0.0,"hp"],[8.0,"pipi",0.5]],ekspresi:[[0.0,"jengkel"],[1.8,"sedih",0.4],[9.9,"lemas",0.4]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.4,b:4.4,teks:"tiap hari buka chat",ukuran:34,warna:'#D5F5DC'},
          {j:'chip',x:540,y:262,a:2.0,b:6.4,teks:"tiap hari tutup lagi",ukuran:34,warna:'#FFE0E8'},
          {j:'chip',x:540,y:1170,a:3.9,b:8.2,teks:"hafal jadwal istirahatnya",ukuran:32,warna:'#E6E1FF'},
          {j:'chip',x:540,y:1300,a:5.9,b:10.6,teks:"tahu dia suka kopi apa",ukuran:32,warna:'#FFE27A'},
          {j:'plakat',x:540,y:1450,a:8.6,teks:"cuma soal deadline",gaya:'hitam',rot:2,ukuran:54}]},

  /* 3 · 14.410–19.049 · kafe · JANJI */
  {t0:14.410,
   t1:19.049,
   mode:'bust',
   lokasi:'kafe',
   masuk:'whip',
   kam:[[0.0,535,1005,1.08],[4.639,540,960,1.14]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[1.5,"dada",0.4]],ekspresi:[[0.0,"netral"],[1.6,"senang",0.35]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.3,b:4.2,teks:"tanpa kelihatan nembak",ukuran:34,warna:'#D5F5DC'},
          {j:'plakat',x:540,y:1290,a:2.6,teks:"satu kalimat",gaya:'biru',rot:-3,ukuran:70}]},

  /* 4 · 19.049–24.237 · kamar-malam · ALAT */
  {t0:19.049,
   t1:24.237,
   mode:'bust',
   lokasi:'kamar-malam',
   masuk:'whip',
   kam:[[0.0,530,1000,1.06],[5.188,540,960,1.13]],
   bust:[{tokoh:'raka',y:BY,s:BS,hp:true,pose:[[0.0,"hp"]],ekspresi:[[0.0,"netral"],[1.2,"senang",0.3]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.3,b:5.1,teks:"kirim gini",ukuran:36,warna:'#FFE27A'},
          {j:'dm',x:540,y:1300,a:1.5,w:760,nama:'dina',ket:'Active now',jam:'16.42',
           pesan:"Lo masih di kantor? Gue mau turun bentar, mau nitip beli kopi nggak?",dari:'aku',warna:'#3D5BFF'}]},

  /* 5 · 24.237–38.881 · taman-sore · CARA BACA */
  {t0:24.237,
   t1:38.881,
   mode:'bust',
   lokasi:'taman-sore',
   masuk:'whip',
   kam:[[0.0,535,1000,1.06],[14.644,540,960,1.14]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[1.6,"dada",0.4]],ekspresi:[[0.0,"netral"],[1.6,"senang",0.3]]}],
   kartu:[{j:'plakat',x:540,y:200,a:0.3,b:2.6,teks:"tiga hal",gaya:'pink',rot:-3,ukuran:66},
          {j:'chip',x:540,y:1160,a:2.2,teks:"mau? · nyari alasan ketemu",ukuran:30,warna:'#D5F5DC'},
          {j:'chip',x:540,y:1290,a:6.6,teks:"nggak usah? · sopan, bukan tertarik",ukuran:30,warna:'#FFE0E8'},
          {j:'chip',x:540,y:1420,a:10.4,teks:"diem aja? · udah dijawab",ukuran:30,warna:'#E6E1FF'}]},

  /* 6 · 38.881–48.875 · atap-senja · LARANGAN */
  {t0:38.881,
   t1:48.875,
   mode:'bust',
   lokasi:'atap-senja',
   masuk:'whip',
   kam:[[0.0,535,1005,1.07],[9.994,540,960,1.13]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[2.0,"dada",0.4]],ekspresi:[[0.0,"jengkel"],[2.0,"jengkel",0.35],[7.5,"sedih",0.5]]}],
   kartu:[{j:'chip',x:540,y:195,a:0.3,b:2.4,teks:"paling penting",ukuran:38,warna:'#FFE27A'},
          {j:'plakat',x:540,y:1200,a:2.3,teks:"jangan langsung",gaya:'hitam',rot:-3,ukuran:62},
          {j:'plakat',x:540,y:1330,a:3.2,teks:"bilang suka",gaya:'hitam',rot:2,ukuran:62},
          {j:'chip',x:540,y:1470,a:5.4,teks:"kantor: ketemu dia tiap hari",ukuran:30,warna:'#FFE0E8'}]},

  /* 7 · 48.875–54.559 · kelas · INSIGHT */
  {t0:48.875,
   t1:54.559,
   mode:'bust',
   lokasi:'kelas',
   masuk:'whip',
   kam:[[0.0,540,1000,1.14],[5.684,540,960,1.04]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"]],ekspresi:[[0.0,"netral"],[3.0,"senang",0.4]]}],
   kartu:[{j:'plakat',x:540,y:1210,a:0.3,teks:"bukan berani nembak",gaya:'putih',rot:-2,ukuran:48},
          {j:'plakat',x:540,y:1370,a:3.1,teks:"nggak canggung",gaya:'pink',rot:2,ukuran:56}]},

  /* 8 · 54.559–58.251 · layar-pink · CTA */
  {t0:54.559,
   t1:58.251,
   mode:'bust',
   bg:{warna:['#FF2E93','#D61C7A']},
   masuk:'zoom',
   kam:[[0.0,540,995,1.10],[3.692,540,960,1.0]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[0.4,"dada",0.4]],ekspresi:[[0.0,"senang"]]}],
   kartu:[{j:'plakat',x:540,y:1250,a:0.5,teks:"simpan",gaya:'biru',rot:-5,ukuran:96},
          {j:'chip',x:540,y:1410,a:1.6,teks:"buat besok pagi di kantor",ukuran:32}]}
];
