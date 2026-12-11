/* =====================================================================================
   adegan.js — "SETIAP HARI LO DUDUK 3 METER DARI DIA" (57.15 dtk, 8 beat, 7 lokasi + layar pink)
   Brand nagabook · gaya kartun-bust · VO ElevenLabs (Alqis · XotCjwyXKZut9iYp5lQ8 · eleven_v3)
   Intonasi: AUDIO TAG BAHASA INDONESIA, SATU tag per kalimat di AWAL kalimat.
             Tag = arahan emosi eleven_v3, BUKAN diucapkan; tidak ikut ke subtitle.
   voice_settings TIDAK dipakai (aturan owner).

   HOOK = COVER = SATU KALIMAT UTUH, 2 baris hasil bungkus mesin (bukan 3 baris desain).
   VO detik 0–5 TIDAK mengulang hook — kalimatnya beda: "Delapan bulan satu tim..."

   Waktu DIBANGKITKAN dari durasi klip VO terukur (timing_duduk.py), bukan diketik manual.
   VO dipotong sunyi ekornya + atempo 1.10; tiap waktu di kata.js sudah dibagi tempo itu.

   ZONA AMAN (diukur dari potret 1080x1920):
     bust y=820 s=0.90     -> puncak kepala y≈208 · badan berakhir y≈1630
     bust hook y=920 s=0.80 -> puncak kepala y≈376 (kartu hook 2 baris y 193–323)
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
  {t:0.15, teks:"Delapan bulan satu tim.",s:'raka'},
  {t:1.132, teks:"Yang lo tau dari dia cuma jam deadline-nya.",s:'raka'},
  {t:6.049, teks:"Lo hafal dia pesan kopi apa.",s:'raka'},
  {t:7.043, teks:"Lo tau dia paling males meeting pagi.",s:'raka'},
  {t:9.043, teks:"Lo ngeh dia sering pulang paling akhir.",s:'raka'},
  {t:10.801, teks:"Tapi tiap buka chat, lo ngetik udah kirim file-nya belum.",s:'raka'},
  {t:15.213, teks:"Obrolan pertama nggak harus pintar.",s:'raka'},
  {t:16.711, teks:"Cuma butuh satu kalimat yang bukan soal kerjaan.",s:'raka'},
  {t:20.146, teks:"Kirim gini.",s:'raka'},
  {t:20.291, teks:"Lo masih di kantor?",s:'raka'},
  {t:21.564, teks:"Gue mau ke pantry, mau sekalian gue ambilin kopi?",s:'raka'},
  {t:25.523, teks:"Baca balasannya.",s:'raka'},
  {t:26.178, teks:"Dia bilang mau, dan nyebut pesanannya?",s:'raka'},
  {t:28.723, teks:"Dia mau lanjut.",s:'raka'},
  {t:29.832, teks:"Dia bilang nggak usah makasih?",s:'raka'},
  {t:31.345, teks:"Dia sopan, bukan nolak.",s:'raka'},
  {t:31.981, teks:"Dia diem aja sampai sore?",s:'raka'},
  {t:33.527, teks:"Berarti lo udah dapat jawabannya.",s:'raka'},
  {t:38.319, teks:"Jangan langsung pindah ke chat pribadi di hari pertama.",s:'raka'},
  {t:41.126, teks:"Kantor itu tempat lo ketemu dia tiap hari, kalau lo terlalu cepat lo yang susah sendiri.",s:'raka'},
  {t:46.752, teks:"Yang bikin dia inget lo bukan kalimat gombal.",s:'raka'},
  {t:48.825, teks:"Tapi lo jadi satu-satunya orang yang ngobrolin hal lain di kantor itu.",s:'raka'},
  {t:53.461, teks:"Simpen kalimat tadi.",s:'raka'},
  {t:54.206, teks:"Pakai besok pas jam istirahat.",s:'raka'}];
const KUNCI=["meter","duduk","deadline","kopi","pantry","kalimat","pindah","pribadi","sopan","nolak","diem","gombal","simpen","istirahat","kerjaan","sore"];

/* ---- AUDIO: VO ElevenLabs, satu klip per beat ---- */
const AUDIO={vo:[
  {src:'assets/audio/vo-01.mp3',at:0.15,tempo:1.1,teks:"Delapan bulan satu tim. Yang lo tau dari dia cuma jam deadline-nya."},
  {src:'assets/audio/vo-02.mp3',at:6.049,tempo:1.1,teks:"Lo hafal dia pesan kopi apa. Lo tau dia paling males meeting pagi. Lo ngeh dia sering pulang paling akhir. Tapi tiap buka chat, lo ngetik udah kirim file-nya belum."},
  {src:'assets/audio/vo-03.mp3',at:15.213,tempo:1.1,teks:"Obrolan pertama nggak harus pintar. Cuma butuh satu kalimat yang bukan soal kerjaan."},
  {src:'assets/audio/vo-04.mp3',at:20.146,tempo:1.1,teks:"Kirim gini. Lo masih di kantor? Gue mau ke pantry, mau sekalian gue ambilin kopi?"},
  {src:'assets/audio/vo-05.mp3',at:25.523,tempo:1.1,teks:"Baca balasannya. Dia bilang mau, dan nyebut pesanannya? Dia mau lanjut. Dia bilang nggak usah makasih? Dia sopan, bukan nolak. Dia diem aja sampai sore? Berarti lo udah dapat jawabannya."},
  {src:'assets/audio/vo-06.mp3',at:38.319,tempo:1.1,teks:"Jangan langsung pindah ke chat pribadi di hari pertama. Kantor itu tempat lo ketemu dia tiap hari, kalau lo terlalu cepat lo yang susah sendiri."},
  {src:'assets/audio/vo-07.mp3',at:46.752,tempo:1.1,teks:"Yang bikin dia inget lo bukan kalimat gombal. Tapi lo jadi satu-satunya orang yang ngobrolin hal lain di kantor itu."},
  {src:'assets/audio/vo-08.mp3',at:53.461,tempo:1.1,teks:"Simpen kalimat tadi. Pakai besok pas jam istirahat."}],
  music:null};

/* ---------- kartu HOOK/COVER: SATU kalimat utuh, "3 METER" diwarnai ---------- */
const HOOK_TEKS="SETIAP HARI LO DUDUK 3 METER DARI DIA TAPI NGOMONG CUMA SOAL KERJAAN";
const HOOK_AKSEN=["3","METER"];

function hookKotak(c,x,y,teks,k,o={}){
  if(k<=0)return;
  const s=E.back(clamp(k));
  c.save();c.translate(x,y);c.scale(s,s);c.rotate((o.rot??0)*PI/180);
  const px=36;
  c.font=`800 ${px}px 'Poppins',sans-serif`;
  const L=bungkus(c,teks,o.lebar||760);
  const lh=px*1.22,pad=28;
  let maks=0;L.forEach(l=>{maks=Math.max(maks,c.measureText(l).width);});
  const w=maks+pad*2,h=L.length*lh+pad*1.5;
  c.shadowColor='rgba(8,6,30,.45)';c.shadowBlur=34;c.shadowOffsetY=12;
  c.beginPath();c.roundRect(-w/2,-h/2,w,h,26);c.fillStyle='#FFFFFF';c.fill();
  c.shadowColor='transparent';
  c.textAlign='left';c.textBaseline='middle';
  const sp=c.measureText(' ').width;
  L.forEach((l,i)=>{
    const kata=l.split(' ');
    const total=kata.reduce((a,t)=>a+c.measureText(t).width+sp,0)-sp;
    let px0=-total/2;
    const yy=-h/2+pad*0.8+lh*0.55+i*lh;
    kata.forEach(t=>{
      const tw=c.measureText(t).width;
      c.fillStyle=(HOOK_AKSEN.indexOf(t.replace(/[^A-Z0-9]/gi,'').toUpperCase())>=0)?'#FF2E93':TINTA;
      c.fillText(t,px0,yy);
      px0+=tw+sp;
    });
  });
  c.restore();}

/* mode beat 1: latar + tokoh (MODE.bust) lalu kartu hook satu kalimat di atasnya */
MODE.hookCover=function(c,ad,tl,t){
  MODE.bust(c,ad,tl,t);
  const hk=ad.hook;
  if(hk){const k=seg(tl,hk.a,hk.a+.42)*(1-seg(tl,hk.b??1e9,(hk.b??1e9)+.22));
    hookKotak(c,hk.x??W/2,hk.y??258,hk.teks,k,{lebar:hk.lebar||760,rot:hk.rot});}};

const ADEGAN=[
  /* 1 · 0.000–5.999 · kamar-malam · HOOK (cover satu kalimat utuh) */
  {t0:0.0,
   t1:5.999,
   mode:'hookCover',
   lokasi:'kamar-malam',
   masuk:'potong',
   kam:[[0.0,540,1015,1.12],[5.999,540,960,1.0]],
   bust:[{tokoh:'raka',y:920,s:0.80,hp:true,pose:[[0.0,"hp"]],ekspresi:[[0.0,"lemas"],[2.2,"jengkel",0.35]]}],
   hook:{teks:HOOK_TEKS,x:540,y:258,a:0.22,b:5.55,lebar:760,rot:-1.2},
   kartu:[{j:'plakat',x:540,y:1270,a:1.2,teks:"3 METER",gaya:'pink',rot:-4,ukuran:86},
          {j:'chip',x:540,y:1430,a:2.4,teks:"ngomongnya soal kerjaan",ukuran:32,warna:'#FFE0E8'}]},

  /* 2 · 5.999–15.163 · kamar-siang · GEJALA */
  {t0:5.999,
   t1:15.163,
   mode:'bust',
   lokasi:'kamar-siang',
   masuk:'whip',
   kam:[[0.0,520,1000,1.05],[9.164,540,960,1.15]],
   bust:[{tokoh:'raka',y:BY,s:BS,hp:true,pose:[[0.0,"hp"],[6.0,"pipi",0.5]],ekspresi:[[0.0,"jengkel"],[1.6,"sedih",0.4],[7.4,"lemas",0.4]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.3,b:3.6,teks:"hafal pesanan kopinya",ukuran:33,warna:'#D5F5DC'},
          {j:'chip',x:540,y:262,a:1.6,b:5.2,teks:"tau dia males meeting pagi",ukuran:33,warna:'#FFE27A'},
          {j:'chip',x:540,y:1170,a:3.6,b:7.4,teks:"pulang paling akhir",ukuran:33,warna:'#E6E1FF'},
          {j:'plakat',x:540,y:1330,a:5.4,teks:"udah kirim file-nya belum?",gaya:'hitam',rot:2,ukuran:42},
          {j:'chip',x:540,y:1480,a:8.0,teks:"tiap hari, kalimat itu lagi",ukuran:30,warna:'#FFE0E8'}]},

  /* 3 · 15.163–20.096 · kafe · JANJI */
  {t0:15.163,
   t1:20.096,
   mode:'bust',
   lokasi:'kafe',
   masuk:'whip',
   kam:[[0.0,535,1005,1.08],[4.933,540,960,1.14]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[1.4,"dada",0.4]],ekspresi:[[0.0,"netral"],[1.6,"senang",0.35]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.3,b:4.4,teks:"nggak harus pintar",ukuran:36,warna:'#D5F5DC'},
          {j:'plakat',x:540,y:1290,a:2.6,teks:"bukan soal kerjaan",gaya:'biru',rot:-3,ukuran:52}]},

  /* 4 · 20.096–25.473 · kamar-malam · ALAT */
  {t0:20.096,
   t1:25.473,
   mode:'bust',
   lokasi:'kamar-malam',
   masuk:'whip',
   kam:[[0.0,530,1000,1.06],[5.377,540,960,1.13]],
   bust:[{tokoh:'raka',y:BY,s:BS,hp:true,pose:[[0.0,"hp"]],ekspresi:[[0.0,"netral"],[1.2,"senang",0.3]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.3,b:5.3,teks:"kirim gini",ukuran:38,warna:'#FFE27A'},
          {j:'dm',x:540,y:1290,a:1.4,w:770,nama:'dina',ket:'Active now',jam:'16.42',
           pesan:"Lo masih di kantor? Gue mau ke pantry, mau sekalian gue ambilin kopi?",dari:'aku',warna:'#3D5BFF'}]},

  /* 5 · 25.473–38.269 · taman-sore · CARA BACA */
  {t0:25.473,
   t1:38.269,
   mode:'bust',
   lokasi:'taman-sore',
   masuk:'whip',
   kam:[[0.0,535,1000,1.06],[12.796,540,960,1.14]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[1.5,"dada",0.4]],ekspresi:[[0.0,"netral"],[1.5,"senang",0.3],[9.0,"senang",0.3]]}],
   kartu:[{j:'plakat',x:540,y:200,a:0.3,b:2.4,teks:"baca balasannya",gaya:'pink',rot:-3,ukuran:52},
          {j:'chip',x:540,y:1150,a:2.2,teks:"mau + nyebut pesanan · lanjut",ukuran:29,warna:'#D5F5DC'},
          {j:'chip',x:540,y:1270,a:5.2,teks:"nggak usah makasih · sopan",ukuran:29,warna:'#FFE0E8'},
          {j:'chip',x:540,y:1390,a:7.4,teks:"diem sampai sore · udah dijawab",ukuran:29,warna:'#E6E1FF'},
          {j:'plakat',x:540,y:1500,a:10.4,teks:"lo udah dapat jawabannya",gaya:'hitam',rot:2,ukuran:38}]},

  /* 6 · 38.269–46.702 · atap-senja · LARANGAN */
  {t0:38.269,
   t1:46.702,
   mode:'bust',
   lokasi:'atap-senja',
   masuk:'whip',
   kam:[[0.0,535,1005,1.07],[8.433,540,960,1.13]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[1.8,"dada",0.4]],ekspresi:[[0.0,"jengkel"],[1.8,"jengkel",0.35],[6.6,"sedih",0.5]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.3,b:2.4,teks:"hari pertama",ukuran:36,warna:'#FFE27A'},
          {j:'plakat',x:540,y:1200,a:2.0,teks:"jangan pindah",gaya:'hitam',rot:-3,ukuran:60},
          {j:'plakat',x:540,y:1330,a:3.0,teks:"ke chat pribadi",gaya:'hitam',rot:2,ukuran:60},
          {j:'chip',x:540,y:1470,a:5.0,teks:"kantor: ketemu dia tiap hari",ukuran:30,warna:'#FFE0E8'}]},

  /* 7 · 46.702–53.411 · kelas · INSIGHT */
  {t0:46.702,
   t1:53.411,
   mode:'bust',
   lokasi:'kelas',
   masuk:'whip',
   kam:[[0.0,540,1000,1.14],[6.709,540,960,1.04]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"]],ekspresi:[[0.0,"netral"],[3.0,"senang",0.4]]}],
   kartu:[{j:'plakat',x:540,y:1210,a:0.3,teks:"bukan kalimat gombal",gaya:'putih',rot:-2,ukuran:44},
          {j:'plakat',x:540,y:1370,a:3.2,teks:"ngobrolin hal lain",gaya:'pink',rot:2,ukuran:52}]},

  /* 8 · 53.411–57.150 · layar-pink · CTA */
  {t0:53.411,
   t1:57.150,
   mode:'bust',
   bg:{warna:['#FF2E93','#D61C7A']},
   masuk:'zoom',
   kam:[[0.0,540,995,1.10],[3.739,540,960,1.0]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[0.4,"dada",0.4]],ekspresi:[[0.0,"senang"]]}],
   kartu:[{j:'plakat',x:540,y:1250,a:0.4,teks:"simpan",gaya:'biru',rot:-5,ukuran:96},
          {j:'chip',x:540,y:1410,a:1.4,teks:"pakai besok jam istirahat",ukuran:32}]}
];
