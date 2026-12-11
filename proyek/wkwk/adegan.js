/* =====================================================================================
   adegan.js — "DIBALES WKWK 12 KALI" (60.29 dtk, 8 beat, 7 lokasi + layar pink).
   Brand nagabook · gaya kartun-bust · VO ElevenLabs (voice Alqis · XotCjwyXKZut9iYp5lQ8 · eleven_v3)
   Intonasi: AUDIO TAG BAHASA INDONESIA, SATU tag per kalimat di AWAL kalimat.
             Tag = arahan emosi eleven_v3, BUKAN diucapkan; tidak ikut ke subtitle.
   voice_settings TIDAK dipakai (aturan owner).

   File ini DIBANGKITKAN dari timing_final.json (layout.py + tulis_adegan.py).
   Waktu tidak pernah diketik manual — subtitle, audio, dan batas adegan memakai satu sumber.

   ZONA AMAN (diukur dari potret 1080x1920):
     bust y=820 s=0.90  -> puncak kepala y≈303 · badan berakhir y≈1635
     kartu: pita ATAS y 160–270  atau  pita DADA y 1150–1520   (y 300–1100 = wajah, dilarang)
     subtitle y 1734–1806 (.9219) · watermark y 1870–1905 (.9740)
   ===================================================================================== */
const WATERMARK='nagabook.id';
const WM_Y=.9740;
const SUB_OPSI={aksen:'#FF2E93',y:.9219,font:"800 48px 'Poppins',sans-serif",maks:2};

/* posisi bust seragam — diukur, bukan ditebak */
const BY=820, BS=0.90;

/* teks VO bersih (tag dibuang) — subtitle & gerak mulut memakai kata.js dari alignment */
const NASKAH=
[
  {t:0.216, teks:"Lo ngetik tiga paragraf.",s:'raka'},
  {t:1.842, teks:"Dia bales dua huruf.",s:'raka'},
  {t:3.649, teks:"WKWK.",s:'raka'},
  {t:5.671, teks:"Terus lo baca ulang lima kali nyari artinya.",s:'raka'},
  {t:8.479, teks:"Pasti lo pernah ngalamin.",s:'raka'},
  {t:9.857, teks:"Lo cerita hal yang lo tungguin seminggu.",s:'raka'},
  {t:12.104, teks:"Lo tanya pendapat.",s:'raka'},
  {t:13.301, teks:"Lo kirim voice note empat puluh detik.",s:'raka'},
  {t:15.373, teks:"Dibales WKWK.",s:'raka'},
  {t:18.299, teks:"Ini cara ngetes obrolan lo masih hidup atau udah selesai.",s:'raka'},
  {t:21.712, teks:"Cuma butuh satu kalimat.",s:'raka'},
  {t:23.468, teks:"Kirim gini.",s:'raka'},
  {t:24.598, teks:"Kayaknya lo lagi sibuk.",s:'raka'},
  {t:26.098, teks:"Nanti gue kabarin kalau udah senggang.",s:'raka'},
  {t:28.621, teks:"Terus lo diem.",s:'raka'},
  {t:30.002, teks:"Perhatiin tiga hal.",s:'raka'},
  {t:31.468, teks:"Dia bales panjang?",s:'raka'},
  {t:32.994, teks:"Obrolan masih ada.",s:'raka'},
  {t:34.486, teks:"Dia cuma kasih emoji?",s:'raka'},
  {t:35.993, teks:"Selesai.",s:'raka'},
  {t:37.178, teks:"Dia nanya balik?",s:'raka'},
  {t:38.598, teks:"Berarti lo masih dianggap.",s:'raka'},
  {t:40.612, teks:"Dan ini yang paling penting.",s:'raka'},
  {t:42.353, teks:"Jangan kirim pesan kedua buat nanya kok cuma WKWK.",s:'raka'},
  {t:45.779, teks:"Itu satu-satunya cara lo kelihatan nunggu.",s:'raka'},
  {t:48.42, teks:"Orang yang pengen ngobrol sama lo, nanya balik.",s:'raka'},
  {t:51.418, teks:"Orang yang nggak, cuma bales cukup biar nggak dianggap kasar.",s:'raka'},
  {t:55.159, teks:"Simpen kalimat tadi.",s:'raka'},
  {t:56.379, teks:"Biar lo nggak ngetik tiga paragraf ke orang yang balesnya dua huruf.",s:'raka'}];
const KUNCI=["tiga", "paragraf", "dua", "huruf", "WKWK", "lima", "kali", "voice", "note", "sibuk", "diem", "panjang", "emoji", "nanya", "balik", "dianggap", "penting", "jangan", "kedua", "nunggu", "simpen"];
/* ---- AUDIO: VO ElevenLabs, satu klip per adegan ---- */
const AUDIO={vo:[
  {src:'assets/audio/vo-01.mp3',at:0.15,teks:"Lo ngetik tiga paragraf. Dia bales dua huruf. WKWK. Terus lo baca ulang lima kali nyari artinya."},
  {src:'assets/audio/vo-02.mp3',at:8.267,teks:"Pasti lo pernah ngalamin. Lo cerita hal yang lo tungguin seminggu. Lo tanya pendapat. Lo kirim voice note empat puluh detik. Dibales WKWK."},
  {src:'assets/audio/vo-03.mp3',at:18.056,teks:"Ini cara ngetes obrolan lo masih hidup atau udah selesai. Cuma butuh satu kalimat."},
  {src:'assets/audio/vo-04.mp3',at:23.378,teks:"Kirim gini. Kayaknya lo lagi sibuk. Nanti gue kabarin kalau udah senggang. Terus lo diem."},
  {src:'assets/audio/vo-05.mp3',at:29.875,teks:"Perhatiin tiga hal. Dia bales panjang? Obrolan masih ada. Dia cuma kasih emoji? Selesai. Dia nanya balik? Berarti lo masih dianggap."},
  {src:'assets/audio/vo-06.mp3',at:40.421,teks:"Dan ini yang paling penting. Jangan kirim pesan kedua buat nanya kok cuma WKWK. Itu satu-satunya cara lo kelihatan nunggu."},
  {src:'assets/audio/vo-07.mp3',at:48.329,teks:"Orang yang pengen ngobrol sama lo, nanya balik. Orang yang nggak, cuma bales cukup biar nggak dianggap kasar."},
  {src:'assets/audio/vo-08.mp3',at:54.905,teks:"Simpen kalimat tadi. Biar lo nggak ngetik tiga paragraf ke orang yang balesnya dua huruf."}],
  music:null};
const ADEGAN=[
  /* 1 · 0.000–8.127 · kamar-malam */
  {t0:0.0,
   t1:8.127,
   mode:'bust',
   lokasi:'kamar-malam',
   masuk:'potong',
   kam:[[0.0,540,1015,1.13],[8.127,540,960,1.0]],
   bust:[{tokoh:'raka',y:BY,s:BS,hp:true,pose:[[0.0,"hp"]],ekspresi:[[0.0,"senang"],[3.4,"kaget",0.3],[5.1,"lemas",0.4]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.5,b:3.2,teks:"lo ngetik 3 paragraf",ukuran:36,warna:'#FFE27A'},
          {j:'chip',x:540,y:262,a:1.9,b:3.2,teks:"dia bales: wkwk",ukuran:36,warna:'#FFE0E8'},
          {j:'plakat',x:540,y:1270,a:3.5,teks:"WKWK",gaya:'hitam',rot:-4,ukuran:86},
          {j:'chip',x:540,y:1420,a:5.2,teks:"dibaca 5 kali",ukuran:36,warna:'#E6E1FF'}]},

  /* 2 · 8.127–17.916 · kamar-siang */
  {t0:8.127,
   t1:17.916,
   mode:'bust',
   lokasi:'kamar-siang',
   masuk:'whip',
   kam:[[0.0,520,1000,1.05],[9.789,540,960,1.16]],
   bust:[{tokoh:'raka',y:BY,s:BS,hp:true,pose:[[0.0,"hp"]],ekspresi:[[0.0,"jengkel"],[1.9,"sedih",0.4],[7.6,"lemas",0.4]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.4,b:3.2,teks:"lo tungguin seminggu",ukuran:34,warna:'#D5F5DC'},
          {j:'chip',x:540,y:262,a:2.2,b:4.0,teks:"lo tanya pendapat",ukuran:34,warna:'#FFE27A'},
          {j:'chip',x:540,y:1210,a:4.0,b:6.9,teks:"voice note 40 detik",ukuran:34,warna:'#FFE0E8'},
          {j:'plakat',x:540,y:1370,a:7.2,teks:"dibales wkwk",gaya:'hitam',rot:3,ukuran:62}]},

  /* 3 · 17.916–23.238 · kafe */
  {t0:17.916,
   t1:23.238,
   mode:'bust',
   lokasi:'kafe',
   masuk:'whip',
   kam:[[0.0,535,1005,1.08],[5.322,540,960,1.14]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"]],ekspresi:[[0.0,"netral"],[2.6,"senang",0.35]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.4,b:3.5,teks:"masih hidup?",ukuran:38,warna:'#D5F5DC'},
          {j:'chip',x:540,y:262,a:1.6,b:4.6,teks:"udah selesai?",ukuran:38,warna:'#FFE0E8'},
          {j:'plakat',x:540,y:1300,a:3.8,teks:"satu kalimat",gaya:'biru',rot:-3,ukuran:66}]},

  /* 4 · 23.238–29.735 · kamar-cewek */
  {t0:23.238,
   t1:29.735,
   mode:'bust',
   lokasi:'kamar-cewek',
   masuk:'whip',
   kam:[[0.0,530,1000,1.06],[6.357,540,960,1.14]],
   bust:[{tokoh:'sinta',y:BY,s:BS,hp:true,pose:[[0.0,"hp"]],ekspresi:[[0.0,"netral"],[1.2,"senang",0.3]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.4,b:5.2,teks:"kayaknya lo lagi sibuk",ukuran:34,warna:'#E6E1FF'},
          {j:'chip',x:540,y:262,a:1.7,b:5.6,teks:"nanti gue kabarin",ukuran:34,warna:'#E6E1FF'},
          {j:'chip',x:540,y:1180,a:3.0,b:6.0,teks:"kalau udah senggang",ukuran:34,warna:'#E6E1FF'},
          {j:'plakat',x:540,y:1340,a:5.2,teks:"terus diem",gaya:'hitam',rot:3,ukuran:64}]},

  /* 5 · 29.735–40.281 · taman-sore */
  {t0:29.735,
   t1:40.281,
   mode:'bust',
   lokasi:'taman-sore',
   masuk:'whip',
   kam:[[0.0,535,1000,1.06],[10.546,540,960,1.14]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[1.6,"dada"]],ekspresi:[[0.0,"netral"],[1.6,"senang",0.3],[8.1,"senang",0.3]]}],
   kartu:[{j:'plakat',x:540,y:200,a:0.4,b:1.7,teks:"tiga hal",gaya:'pink',rot:-3,ukuran:68},
          {j:'chip',x:540,y:1170,a:1.7,teks:"panjang? · masih ada",ukuran:32,warna:'#D5F5DC'},
          {j:'chip',x:540,y:1300,a:4.4,teks:"emoji? · selesai",ukuran:32,warna:'#FFE0E8'},
          {j:'chip',x:540,y:1430,a:6.6,teks:"nanya balik? · dianggap",ukuran:32,warna:'#E6E1FF'}]},

  /* 6 · 40.281–48.189 · atap-senja */
  {t0:40.281,
   t1:48.189,
   mode:'bust',
   lokasi:'atap-senja',
   masuk:'whip',
   kam:[[0.0,535,1005,1.07],[7.908,540,960,1.13]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[2.0,"dada"]],ekspresi:[[0.0,"jengkel"],[2.0,"jengkel",0.35]]}],
   kartu:[{j:'chip',x:540,y:195,a:0.4,b:2.2,teks:"paling penting",ukuran:38,warna:'#FFE27A'},
          {j:'plakat',x:540,y:1230,a:2.2,teks:"jangan kirim",gaya:'hitam',rot:-3,ukuran:68},
          {j:'plakat',x:540,y:1390,a:3.4,teks:"pesan kedua",gaya:'hitam',rot:3,ukuran:68},
          {j:'chip',x:540,y:1520,a:5.8,teks:"itu bikin lo kelihatan nunggu",ukuran:30,warna:'#FFE0E8'}]},

  /* 7 · 48.189–54.765 · kelas */
  {t0:48.189,
   t1:54.765,
   mode:'bust',
   lokasi:'kelas',
   masuk:'whip',
   kam:[[0.0,540,1000,1.16],[6.576,540,960,1.04]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"]],ekspresi:[[0.0,"netral"],[3.2,"senang",0.4]]}],
   kartu:[{j:'plakat',x:540,y:1230,a:0.4,teks:"yang pengen, nanya balik",gaya:'putih',rot:-2,ukuran:46},
          {j:'plakat',x:540,y:1400,a:3.3,teks:"yang nggak, bales cukup",gaya:'hitam',rot:2,ukuran:44}]},

  /* 8 · 54.765–60.288 · layar-pink */
  {t0:54.765,
   t1:60.288,
   mode:'bust',
   bg:{warna:['#FF2E93','#D61C7A']},
   masuk:'zoom',
   kam:[[0.0,540,995,1.11],[5.523,540,960,1.0]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,"santai"],[0.5,"dada"]],ekspresi:[[0.0,"senang"]]}],
   kartu:[{j:'plakat',x:540,y:1270,a:0.6,teks:"simpan",gaya:'biru',rot:-5,ukuran:100},
          {j:'chip',x:540,y:1430,a:1.8,teks:"buat lo yang ngetik panjang",ukuran:32}]}
];
