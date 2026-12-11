/* =====================================================================================
   adegan.js — "LO MUJI 10 KALI DIA BILANG MAKASIH 10 KALI" (58,24 dtk · 8 beat · 7 lokasi + layar pink)
   Brand nagabook · gaya kartun-bust · VO ElevenLabs (Alqis · XotCjwyXKZut9iYp5lQ8 · eleven_v3)
   Intonasi: AUDIO TAG BAHASA INDONESIA, SATU tag per kalimat di AWAL kalimat.
             Tag = arahan emosi eleven_v3, BUKAN diucapkan; tidak ikut ke subtitle.
   voice_settings TIDAK dipakai (aturan owner).

   COVER 3 lapis (baris_atas / MAKASIH / baris_bawah) = teks THUMBNAIL (cover.jpg), BUKAN VO.
   Kartu hook di adegan 1 memakai SATU kalimat utuh mengalir, bukan 3 baris desain.
   VO detik 0-6 tidak mengulang hook — kalimatnya beda: "Lo udah hafal semua pujian..."

   Waktu DIBANGKITKAN dari durasi klip VO terukur (timing.py), bukan diketik manual.
   VO dipotong sunyi ekornya + atempo 1.155; tiap waktu di kata.js sudah dibagi tempo itu.

   Transisi: brief menulis fade/slide/cut, mesin hanya punya zoom/whip/potong.
             fade -> zoom · slide -> whip · cut -> potong.

   ZONA AMAN (1080x1920, diukur dari potret — bukan ditebak):
     bust y=820 s=0.88   -> puncak kepala y≈250-300 · badan berakhir y≈1690
     subtitle y 1770 (.9219) · watermark y 1870 (.9740)
     kartu: pita ATAS y 130-270  atau  pita DADA y 1150-1560   (y 300-1100 = wajah, dilarang)
   ===================================================================================== */
const WATERMARK='nagabook.id';
const WM_Y=.9740;
const SUB_OPSI={aksen:'#FF2E93',y:.9219,font:"800 48px 'Poppins',sans-serif",maks:3};

/* posisi bust seragam — diukur, bukan ditebak */
const BY=820, BS=0.88;

/* ---------- TAMBAHAN LOKAL PROYEK (tidak mengubah kode bersama) ----------
   'pantry' belum ada di lib/lokasi.js. Ditambah di sini sesuai aturan skill
   ("LOKASI BARU: tambah entri di adegan.js"), supaya push tidak menyentuh
   nagabook-video/** dan tidak memicu render ulang semua proyek. */
LOKASI['pantry']={lantai:1500,gambar(c,cam,t){
  pasang(c,cam,.6);kotak(c,-900,-300,3400,1750,['#FBF3E4','#F1E3CA','#DCC5A4']);
  kotak(c,-900,820,3400,200,['#EAF5F1','#D3E8E1','#B6D3CA']);
  c.strokeStyle='rgba(120,160,150,.32)';c.lineWidth=4;c.beginPath();
  for(let x=-900;x<2500;x+=110){c.moveTo(x,820);c.lineTo(x,1020);}
  for(let y=820;y<1020;y+=100){c.moveTo(-900,y);c.lineTo(2500,y);}c.stroke();
  kotak(c,-880,250,900,470,['#FFFFFF','#EDEFF2','#D3D8DF']);
  kotak(c,120,250,900,470,['#FFFFFF','#EDEFF2','#D3D8DF']);
  c.strokeStyle='#C6CDD6';c.lineWidth=5;c.beginPath();
  for(const x of[-860,-560,-260,140,440,740]){c.moveTo(x+130,310);c.lineTo(x+130,660);}c.stroke();
  kotak(c,-880,712,1900,26,['#DCE2E9','#C2CAD4','#A6AFBC']);
  bulat(c,300,1060,120,44,['#FFFFFF','#E6EAF2','#C3CBD8'],7);
  bulat(c,300,1042,96,30,['#F7F2E4','#E8DFC6','#CBBE9B'],6);
  c.fillStyle='rgba(255,255,255,.9)';elips(c,300,1040,80,20);c.fill();
  kotak(c,470,1020,150,96,['#F4E7CE','#E4D2AE','#C6AF85'],6);
  c.fillStyle='#8A6A45';c.font='800 26px Poppins,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText('TEPUNG',545,1068);
  kotak(c,180,320,520,400,gradV(c,320,720,[[0,'#9ED8FF'],[1,'#E9F8FF']]));
  kotak(c,160,300,560,24,['#FFFFFF','#E4EBF4','#BCC9D8']);
  kotak(c,160,720,560,26,['#FFFFFF','#E4EBF4','#BCC9D8']);
  kotak(c,450,320,18,400,['#FFFFFF','#E4EBF4','#BCC9D8']);
  pasang(c,cam,.8);
  for(const x of[380,900]){c.fillStyle='#8A7355';c.fillRect(x-4,-260,8,420);
    isi(c,[[x-64,180],[x+64,180],[x+34,110],[x-34,110]],['#FFE9A8','#FFD472','#F0B03B'],0);
    cahaya(c,x,200,320,'255,230,160',.55);}
  pasang(c,cam,1);
  petakLantai(c,1440,['#E4E9EE','#CDD5DE','#AFB9C6'],'rgba(120,135,155,.3)',84,160);
  kotak(c,640,1180,700,42,['#C98F5B','#A9703F','#7C4D26'],0);
  kotak(c,700,1222,30,250,['#5E6A8F','#46517A','#323B5D']);
  kotak(c,1250,1222,30,250,['#5E6A8F','#46517A','#323B5D']);
  for(const x of[790,1180]){bulat(c,x,1420,62,26,['#E2657C','#C24A60','#9A3549'],0);
    kotak(c,x-8,1390,16,60,['#5E6A8F','#46517A','#323B5D']);}
}};

/* ---------- TAMBAHAN TOKOH LOKAL PROYEK ----------
   bima & arya belum ada di TOKOHB (lib/bust.js hanya punya raka/sinta/dimas/nadia).
   Ditambah di sini, bukan di kode bersama, supaya tidak memicu render ulang semua proyek. */
TOKOHB.bima={tipe:'cowok',nama:'BIMA',kulit:['#C98B5E','#A96C42','#7E4B29'],
  rambut:['#1B1B22','#101018','#08080D'],garis:'#4CC3FF',
  baju:['#5B8CFF','#3B6BE0','#274BA8'],tali:'#FFFFFF'};
TOKOHB.arya={tipe:'cowok',nama:'ARYA',kulit:['#F0D2B4','#D9B492','#B78E6C'],
  rambut:['#4A3324','#332214','#1F140B'],garis:'#FFC93C',
  baju:['#FFD05E','#E8AE2C','#B88213'],tali:'#FFFFFF'};

/* ---------- kartu HOOK: SATU kalimat utuh, "MAKASIH" diwarnai ---------- */
const HOOK_TEKS="LO MUJI 10 KALI DIA BILANG MAKASIH 10 KALI";
const HOOK_AKSEN=["MAKASIH"];

function hookKotak(c,x,y,teks,k,o={}){
  if(k<=0)return;
  const s=E.back(clamp(k));
  c.save();c.translate(x,y);c.scale(s,s);c.rotate((o.rot??0)*PI/180);
  const px=38;
  c.font=`800 ${px}px 'Poppins',sans-serif`;
  const L=bungkus(c,teks,o.lebar||700);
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
    hookKotak(c,hk.x??W/2,hk.y??196,hk.teks,k,{lebar:hk.lebar||760,rot:hk.rot});}};

/* teks VO bersih (tag dibuang). kata.js dari alignment ElevenLabs yang dipakai subtitle. */
const NASKAH=
[
  {t:0.15, teks:"Lo udah hafal semua pujian yang pernah lo kirim."},
  {t:2.182, teks:"Dan lo masih bingung kenapa dia nggak pernah nanya balik."},
  {t:6.258, teks:"Lo bilang dia cantik."},
  {t:6.978, teks:"Dibales makasih."},
  {t:8.339, teks:"Lo bilang suaranya enak didengar."},
  {t:10.186, teks:"Dibales makasih."},
  {t:11.041, teks:"Lo bilang dia beda dari yang lain."},
  {t:13.835, teks:"Dibales makasih."},
  {t:14.452, teks:"Habis itu garing."},
  {t:19.811, teks:"Ada satu kalimat yang bikin dia inget lo lama."},
  {t:21.658, teks:"Dan itu bukan pujian."},
  {t:24.117, teks:"Cek dulu dia jago apa."},
  {t:24.948, teks:"Masak, foto, main gitar."},
  {t:27.071, teks:"Terus kirim gini."},
  {t:28.64, teks:"Punyaku selalu lembek, rahasianya apa sih?"},
  {t:32.628, teks:"Perhatiin tiga hal."},
  {t:33.228, teks:"Dia jelasin panjang?"},
  {t:34.501, teks:"Dia seneng diajarin."},
  {t:35.921, teks:"Dia bales singkat?"},
  {t:36.694, teks:"Dia sopan, bukan tertarik."},
  {t:38.116, teks:"Dia nggak bales?"},
  {t:39.176, teks:"Jangan kirim lagi."},
  {t:43.595, teks:"Dan ini yang paling penting."},
  {t:44.44, teks:"Jangan pura-pura bodoh soal hal yang udah lo bisa."},
  {t:47.308, teks:"Dia bakal tahu, dan lo kelihatan ngejar pujian."},
  {t:50.931, teks:"Orang lebih inget murid yang dia ajarin, daripada fans yang muji dia."},
  {t:54.479, teks:"Simpen kalimat tadi."},
  {t:55.12, teks:"Buat dia yang jago sesuatu."}];
const KUNCI=["makasih","cantik","garing","pujian","diajarin","lembek","murid","fans","simpen","rahasia","sopan","tertarik","bodoh"];

/* ---- AUDIO: VO ElevenLabs, satu klip per beat ---- */
const AUDIO={vo:[
  {src:'assets/audio/vo-01.mp3',at:0.15,tempo:1.155,teks:"Lo udah hafal semua pujian yang pernah lo kirim. Dan lo masih bingung kenapa dia nggak pernah nanya balik."},
  {src:'assets/audio/vo-02.mp3',at:6.258,tempo:1.155,teks:"Lo bilang dia cantik. Dibales makasih. Lo bilang suaranya enak didengar. Dibales makasih. Lo bilang dia beda dari yang lain. Dibales makasih. Habis itu garing."},
  {src:'assets/audio/vo-03.mp3',at:19.811,tempo:1.155,teks:"Ada satu kalimat yang bikin dia inget lo lama. Dan itu bukan pujian."},
  {src:'assets/audio/vo-04.mp3',at:24.117,tempo:1.155,teks:"Cek dulu dia jago apa. Masak, foto, main gitar. Terus kirim gini. Punyaku selalu lembek, rahasianya apa sih?"},
  {src:'assets/audio/vo-05.mp3',at:32.628,tempo:1.155,teks:"Perhatiin tiga hal. Dia jelasin panjang? Dia seneng diajarin. Dia bales singkat? Dia sopan, bukan tertarik. Dia nggak bales? Jangan kirim lagi."},
  {src:'assets/audio/vo-06.mp3',at:43.595,tempo:1.155,teks:"Dan ini yang paling penting. Jangan pura-pura bodoh soal hal yang udah lo bisa. Dia bakal tahu, dan lo kelihatan ngejar pujian."},
  {src:'assets/audio/vo-07.mp3',at:50.931,tempo:1.155,teks:"Orang lebih inget murid yang dia ajarin, daripada fans yang muji dia."},
  {src:'assets/audio/vo-08.mp3',at:54.479,tempo:1.155,teks:"Simpen kalimat tadi. Buat dia yang jago sesuatu."}],
  music:null};

const ADEGAN=[
  /* 1 · 0.000-6.208 · kamar-malam · HOOK (kartu satu kalimat utuh) */
  {t0:0.0,
   t1:6.208,
   mode:'hookCover',
   lokasi:'kamar-malam',
   masuk:'potong',
   kam:[[0.0,540,1010,1.02],[6.208,540,975,1.06]],
   bust:[{tokoh:'raka',y:1000,s:0.76,hp:true,
          pose:[[0.0,"hp"],[3.4,"pipi",0.5]],
          ekspresi:[[0.0,"netral"],[2.6,"jengkel",0.4]]}],
   hook:{teks:HOOK_TEKS,x:540,y:318,a:0.22,b:5.5,lebar:700,rot:-1.2},
   kartu:[{j:'chip',x:540,y:1230,a:1.4,teks:"hafal semua pujiannya",ukuran:32,warna:'#FFE0E8'},
          {j:'chip',x:540,y:1345,a:2.8,teks:"dia cuma jawab makasih",ukuran:32,warna:'#E6E1FF'}]},

  /* 2 · 6.208-19.761 · kamar-siang · GEJALA (chat dibales makasih berulang) */
  {t0:6.208,
   t1:19.761,
   mode:'bust',
   lokasi:'kamar-siang',
   masuk:'whip',
   kam:[[0.0,530,1000,1.02],[13.553,540,970,1.09]],
   bust:[{tokoh:'raka',y:BY,s:BS,hp:true,
          pose:[[0.0,"hp"],[7.2,"garuk",0.5]],
          ekspresi:[[0.0,"jengkel"],[1.0,"sedih",0.4],[9.4,"jengkel",0.4]]}],
   kartu:[{j:'chip',x:540,y:1150,a:0.3,b:3.0,teks:"kamu cantik",ukuran:32,warna:'#D5F5DC'},
          {j:'chip',x:540,y:1250,a:0.9,b:3.0,teks:"makasih",ukuran:32,warna:'#EEF0F7'},
          {j:'chip',x:540,y:1150,a:3.0,b:6.6,teks:"suaranya enak",ukuran:32,warna:'#D5F5DC'},
          {j:'chip',x:540,y:1250,a:3.6,b:6.6,teks:"makasih",ukuran:32,warna:'#EEF0F7'},
          {j:'chip',x:540,y:1150,a:6.6,b:10.0,teks:"beda dari yang lain",ukuran:32,warna:'#D5F5DC'},
          {j:'chip',x:540,y:1250,a:7.2,b:10.0,teks:"makasih",ukuran:32,warna:'#EEF0F7'},
          {j:'plakat',x:540,y:1420,a:8.6,teks:"HABIS ITU GARING",gaya:'hitam',rot:-3,ukuran:50}]},

  /* 3 · 19.761-24.067 · kafe · JANJI */
  {t0:19.761,
   t1:24.067,
   mode:'bust',
   lokasi:'kafe',
   masuk:'zoom',
   kam:[[0.0,540,1005,1.03],[4.306,540,975,1.10]],
   bust:[{tokoh:'sinta',y:BY,s:BS,
          pose:[[0.0,"santai"],[1.6,"dada",0.4]],
          ekspresi:[[0.0,"netral"],[2.4,"senang",0.35]]}],
   kartu:[{j:'chip',x:540,y:1170,a:0.3,b:2.6,teks:"bukan pujian",ukuran:34,warna:'#FFE27A'},
          {j:'plakat',x:540,y:1350,a:2.0,teks:"INGET LO LAMA",gaya:'pink',rot:-3,ukuran:58}]},

  /* 4 · 24.067-32.578 · pantry · ALAT (dapur, tangan belepotan tepung) */
  {t0:24.067,
   t1:32.578,
   mode:'bust',
   lokasi:'pantry',
   masuk:'whip',
   kam:[[0.0,530,1005,1.02],[8.511,540,975,1.10]],
   bust:[{tokoh:'raka',y:BY,s:BS,
          pose:[[0.0,"tangan2"],[1.4,"dada",0.4]],
          ekspresi:[[0.0,"netral"],[0.8,"senang",0.3],[4.6,"senang",0.4]]}],
   kartu:[{j:'chip',x:540,y:1130,a:0.3,b:3.4,teks:"masak · foto · gitar",ukuran:31,warna:'#D5F5DC'},
          {j:'plakat',x:540,y:1230,a:3.0,b:4.5,teks:"KIRIM KALIMAT INI",gaya:'pink',rot:-3,ukuran:50},
          {j:'dm',x:540,y:1450,a:4.6,w:770,nama:'sinta',ket:'Active now',jam:'16.42',
           pesan:"Punyaku selalu lembek, rahasianya apa sih?",dari:'aku',warna:'#3D5BFF'}]},

  /* 5 · 32.578-43.545 · kamar-malam · CARA BACA (tiga chip) */
  {t0:32.578,
   t1:43.545,
   mode:'bust',
   lokasi:'kamar-malam',
   masuk:'potong',
   kam:[[0.0,535,1000,1.05],[10.967,540,970,1.12]],
   bust:[{tokoh:'dimas',y:BY,s:BS,hp:true,
          pose:[[0.0,"hp"],[2.0,"dada",0.4]],
          ekspresi:[[0.0,"netral"],[0.7,"jengkel",0.3],[4.0,"senang",0.4]]}],
   kartu:[{j:'plakat',x:540,y:196,a:0.3,b:3.0,teks:"TIGA CARA BACA",gaya:'biru',rot:-2,ukuran:46},
          {j:'chip',x:540,y:1150,a:0.8,b:2.6,teks:"jelasin panjang = seneng",ukuran:30,warna:'#D5F5DC'},
          {j:'chip',x:540,y:1265,a:3.4,b:6.0,teks:"bales singkat = sopan",ukuran:30,warna:'#FFE27A'},
          {j:'chip',x:540,y:1380,a:6.4,b:9.6,teks:"nggak bales = berhenti",ukuran:30,warna:'#FFE0E8'},
          {j:'plakat',x:540,y:1500,a:8.2,teks:"JANGAN KIRIM LAGI",gaya:'hitam',rot:2,ukuran:44}]},

  /* 6 · 43.545-50.881 · taman-sore · LARANGAN */
  {t0:43.545,
   t1:50.881,
   mode:'bust',
   lokasi:'taman-sore',
   masuk:'zoom',
   kam:[[0.0,540,1010,1.06],[7.336,540,975,1.00]],
   bust:[{tokoh:'bima',y:BY,s:BS,
          pose:[[0.0,"dada"],[3.4,"santai",0.5]],
          ekspresi:[[0.0,"jengkel"],[0.9,"jengkel",0.4],[4.6,"sedih",0.5]]}],
   kartu:[{j:'chip',x:540,y:1160,a:0.3,b:4.0,teks:"paling penting",ukuran:33,warna:'#FFE27A'},
          {j:'plakat',x:540,y:1320,a:1.6,teks:"JANGAN PURA BODOH",gaya:'hitam',rot:-3,ukuran:48},
          {j:'chip',x:540,y:1470,a:4.4,teks:"lo kelihatan ngejar pujian",ukuran:29,warna:'#FFE0E8'}]},

  /* 7 · 50.881-54.429 · atap-senja · INSIGHT */
  {t0:50.881,
   t1:54.429,
   mode:'bust',
   lokasi:'atap-senja',
   masuk:'zoom',
   kam:[[0.0,540,1005,1.03],[3.548,540,975,1.09]],
   bust:[{tokoh:'arya',y:BY,s:BS,
          pose:[[0.0,"santai"],[1.2,"dada",0.5]],
          ekspresi:[[0.0,"pejam"],[2.0,"senang",0.5]]}],
   kartu:[{j:'plakat',x:540,y:1180,a:0.4,teks:"MURID > FANS",gaya:'putih',rot:-2,ukuran:66},
          {j:'chip',x:540,y:1370,a:1.8,teks:"yang diajarin lebih diinget",ukuran:29,warna:'#FFE0E8'}]},

  /* 8 · 54.429-58.242 · layar-pink · CTA */
  {t0:54.429,
   t1:58.242,
   mode:'bust',
   bg:{warna:['#FF2E93','#D61C7A']},
   masuk:'zoom',
   kam:[[0.0,540,995,1.04],[3.813,540,965,1.10]],
   bust:[{tokoh:'raka',y:BY,s:BS,
          pose:[[0.0,"santai"],[0.4,"tunjuk",0.4]],
          ekspresi:[[0.0,"senang"]]}],
   kartu:[{j:'plakat',x:540,y:1200,a:0.4,teks:"SIMPEN",gaya:'biru',rot:-5,ukuran:92},
          {j:'chip',x:540,y:1390,a:1.2,teks:"buat dia yang jago sesuatu",ukuran:31}]}
];
