/* =====================================================================================
   adegan.js — "DIBALES WKWK 12 KALI" (59.59 dtk, 8 beat, 7 lokasi + layar pink).
   Brand nagabook · gaya kartun-bust · VO ElevenLabs (voice Alqis · XotCjwyXKZut9iYp5lQ8 · eleven_v3)
   Intonasi: AUDIO TAG BAHASA INDONESIA, SATU tag per kalimat di AWAL kalimat.
             Tag = arahan emosi eleven_v3, BUKAN diucapkan; tidak ikut ke subtitle.
   voice_settings TIDAK dipakai (aturan owner).

   ZONA AMAN (diukur, bukan ditebak):
     bust y=830, s=0.95 -> puncak kepala y≈284 · pusat wajah y≈555 · badan berakhir y≈1685
     kartu: pita ATAS y 160–270  ATAU  pita DADA y 1150–1500   (y 300–1100 = area wajah, dilarang)
     subtitle y≈1770 (.9219) · watermark y≈1870 (.9740)
   ===================================================================================== */
const WATERMARK='nagabook.id';
const WM_Y=.9740;
const SUB_OPSI={aksen:'#FF2E93',y:.9219,font:"800 48px 'Poppins',sans-serif",maks:2};

/* posisi bust seragam untuk semua adegan.
   Diukur dari potret: anchor y=820 s=0.90 -> puncak kepala y≈303 · badan berakhir y≈1635,
   jadi subtitle (mulai y≈1676) benar-benar di BAWAH badan. */
const BY=820, BS=0.90;

/* teks VO bersih (tag dibuang) — subtitle & gerak mulut memakai kata.js dari alignment */
const NASKAH=[
  {t:0.0, teks:'Lo ngetik tiga paragraf.',s:'raka'},
  {t:1.692, teks:'Dia bales dua huruf.',s:'raka'},
  {t:3.397, teks:'WKWK.',s:'raka'},
  {t:4.766, teks:'Terus lo baca ulang lima kali nyari artinya.',s:'raka'},
  {t:8.117, teks:'Pasti lo pernah ngalamin.',s:'raka'},
  {t:10.216, teks:'Lo cerita hal yang lo tungguin seminggu.',s:'raka'},
  {t:13.0, teks:'Lo tanya pendapat.',s:'raka'},
  {t:14.5, teks:'Lo kirim voice note empat puluh detik.',s:'raka'},
  {t:16.5, teks:'Dibales WKWK.',s:'raka'},
  {t:17.906, teks:'Ini cara ngetes obrolan lo masih hidup atau udah selesai.',s:'raka'},
  {t:21.2, teks:'Cuma butuh satu kalimat.',s:'raka'},
  {t:23.228, teks:'Kirim gini.',s:'raka'},
  {t:24.3, teks:'Kayaknya lo lagi sibuk.',s:'raka'},
  {t:25.8, teks:'Nanti gue kabarin kalau udah senggang.',s:'raka'},
  {t:28.2, teks:'Terus lo diem.',s:'raka'},
  {t:29.725, teks:'Perhatiin tiga hal.',s:'raka'},
  {t:31.3, teks:'Dia bales panjang?',s:'raka'},
  {t:32.6, teks:'Obrolan masih ada.',s:'raka'},
  {t:34.0, teks:'Dia cuma kasih emoji?',s:'raka'},
  {t:35.4, teks:'Selesai.',s:'raka'},
  {t:36.2, teks:'Dia nanya balik?',s:'raka'},
  {t:37.5, teks:'Berarti lo masih dianggap.',s:'raka'},
  {t:40.271, teks:'Dan ini yang paling penting.',s:'raka'},
  {t:42.3, teks:'Jangan kirim pesan kedua buat nanya kok cuma WKWK.',s:'raka'},
  {t:45.9, teks:'Itu satu-satunya cara lo kelihatan nunggu.',s:'raka'},
  {t:48.179, teks:'Orang yang pengen ngobrol sama lo, nanya balik.',s:'raka'},
  {t:51.4, teks:'Orang yang nggak, cuma bales cukup biar nggak dianggap kasar.',s:'raka'},
  {t:54.755, teks:'Simpen kalimat tadi.',s:'raka'},
  {t:56.3, teks:'Biar lo nggak ngetik tiga paragraf ke orang yang balesnya dua huruf.',s:'raka'}];
const KUNCI=['tiga','paragraf','dua','huruf','WKWK','lima','kali','voice','note','sibuk','diem',
             'panjang','emoji','nanya','balik','dianggap','penting','jangan','kedua','nunggu','simpen'];

/* ---- AUDIO: VO ElevenLabs, satu klip per adegan ---- */
const AUDIO={vo:[
  {src:'assets/audio/vo-01.mp3',at:0.0,teks:'Lo ngetik tiga paragraf. Dia bales dua huruf. WKWK. Terus lo baca ulang lima kali nyari artinya.'},
  {src:'assets/audio/vo-02.mp3',at:8.117,teks:'Pasti lo pernah ngalamin. Lo cerita hal yang lo tungguin seminggu. Lo tanya pendapat. Lo kirim voice note empat puluh detik. Dibales WKWK.'},
  {src:'assets/audio/vo-03.mp3',at:17.906,teks:'Ini cara ngetes obrolan lo masih hidup atau udah selesai. Cuma butuh satu kalimat.'},
  {src:'assets/audio/vo-04.mp3',at:23.228,teks:'Kirim gini. Kayaknya lo lagi sibuk. Nanti gue kabarin kalau udah senggang. Terus lo diem.'},
  {src:'assets/audio/vo-05.mp3',at:29.725,teks:'Perhatiin tiga hal. Dia bales panjang? Obrolan masih ada. Dia cuma kasih emoji? Selesai. Dia nanya balik? Berarti lo masih dianggap.'},
  {src:'assets/audio/vo-06.mp3',at:40.271,teks:'Dan ini yang paling penting. Jangan kirim pesan kedua buat nanya kok cuma WKWK. Itu satu-satunya cara lo kelihatan nunggu.'},
  {src:'assets/audio/vo-07.mp3',at:48.179,teks:'Orang yang pengen ngobrol sama lo, nanya balik. Orang yang nggak, cuma bales cukup biar nggak dianggap kasar.'},
  {src:'assets/audio/vo-08.mp3',at:54.755,teks:'Simpen kalimat tadi. Biar lo nggak ngetik tiga paragraf ke orang yang balesnya dua huruf.'}],
  music:null};

const ADEGAN=[
  /* 1 · 0.000–7.837 · HOOK · kamar-malam */
  {t0:0.0,
   t1:7.837,
   mode:'bust',
   lokasi:'kamar-malam',
   masuk:'potong',
   kam:[[0.0,540,1015,1.13],[7.837,540,960,1.0]],
   bust:[{tokoh:'raka',y:BY,s:BS,hp:true,pose:[[0.0,'hp']],ekspresi:[[0.0,'senang'],[3.397,'kaget',0.3],[4.766,'lemas',0.4]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.35,b:3.30,teks:'lo ngetik 3 paragraf',ukuran:36,warna:'#FFE27A'},
          {j:'chip',x:540,y:262,a:1.75,b:3.30,teks:'dia bales: wkwk',ukuran:36,warna:'#FFE0E8'},
          {j:'plakat',x:540,y:1270,a:3.45,teks:'WKWK',gaya:'hitam',rot:-4,ukuran:86},
          {j:'chip',x:540,y:1420,a:4.90,teks:'dibaca 5 kali',ukuran:36,warna:'#E6E1FF'}]},

  /* 2 · 8.117–17.626 · GEJALA · kamar-siang */
  {t0:7.837,
   t1:17.626,
   mode:'bust',
   lokasi:'kamar-siang',
   masuk:'whip',
   kam:[[0.0,520,1000,1.05],[9.509,540,960,1.16]],
   bust:[{tokoh:'raka',y:BY,s:BS,hp:true,pose:[[0.0,'hp']],ekspresi:[[0.0,'jengkel'],[1.9,'sedih',0.4],[7.6,'lemas',0.4]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.30,b:3.2,teks:'lo tungguin seminggu',ukuran:34,warna:'#D5F5DC'},
          {j:'chip',x:540,y:262,a:2.10,b:5.0,teks:'lo tanya pendapat',ukuran:34,warna:'#FFE27A'},
          {j:'chip',x:540,y:1210,a:3.90,b:7.0,teks:'voice note 40 detik',ukuran:34,warna:'#FFE0E8'},
          {j:'plakat',x:540,y:1370,a:7.20,teks:'dibales wkwk',gaya:'hitam',rot:3,ukuran:62}]},

  /* 3 · 17.906–22.948 · JANJI · kafe */
  {t0:17.626,
   t1:22.948,
   mode:'bust',
   lokasi:'kafe',
   masuk:'whip',
   kam:[[0.0,535,1005,1.08],[5.322,540,960,1.14]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,'santai']],ekspresi:[[0.0,'netral'],[2.6,'senang',0.35]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.28,b:3.5,teks:'masih hidup?',ukuran:38,warna:'#D5F5DC'},
          {j:'chip',x:540,y:262,a:1.40,b:4.6,teks:'udah selesai?',ukuran:38,warna:'#FFE0E8'},
          {j:'plakat',x:540,y:1300,a:3.60,teks:'satu kalimat',gaya:'biru',rot:-3,ukuran:66}]},

  /* 4 · 23.228–29.445 · ALAT · kamar-cewek */
  {t0:22.948,
   t1:29.445,
   mode:'bust',
   lokasi:'kamar-cewek',
   masuk:'whip',
   kam:[[0.0,530,1000,1.06],[6.497,540,960,1.14]],
   bust:[{tokoh:'sinta',y:BY,s:BS,hp:true,pose:[[0.0,'hp']],ekspresi:[[0.0,'netral'],[1.1,'senang',0.3]]}],
   kartu:[{j:'chip',x:540,y:190,a:0.28,b:5.2,teks:'kayaknya lo lagi sibuk',ukuran:34,warna:'#E6E1FF'},
          {j:'chip',x:540,y:262,a:1.55,b:5.6,teks:'nanti gue kabarin',ukuran:34,warna:'#E6E1FF'},
          {j:'chip',x:540,y:1180,a:2.80,b:6.0,teks:'kalau udah senggang',ukuran:34,warna:'#E6E1FF'},
          {j:'plakat',x:540,y:1340,a:5.10,teks:'terus diem',gaya:'hitam',rot:3,ukuran:64}]},

  /* 5 · 29.725–39.991 · CARA BACA · taman-sore */
  {t0:29.445,
   t1:39.991,
   mode:'bust',
   lokasi:'taman-sore',
   masuk:'whip',
   kam:[[0.0,535,1000,1.06],[10.546,540,960,1.14]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,'santai'],[1.6,'dada']],ekspresi:[[0.0,'netral'],[1.6,'senang',0.3],[8.1,'senang',0.3]]}],
   kartu:[{j:'plakat',x:540,y:200,a:0.28,b:1.7,teks:'tiga hal',gaya:'pink',rot:-3,ukuran:68},
          {j:'chip',x:540,y:1170,a:1.55,teks:'panjang? · masih ada',ukuran:32,warna:'#D5F5DC'},
          {j:'chip',x:540,y:1300,a:4.27,teks:'emoji? · selesai',ukuran:32,warna:'#FFE0E8'},
          {j:'chip',x:540,y:1430,a:6.47,teks:'nanya balik? · dianggap',ukuran:32,warna:'#E6E1FF'}]},

  /* 6 · 40.271–47.899 · LARANGAN · atap-senja */
  {t0:39.991,
   t1:47.899,
   mode:'bust',
   lokasi:'atap-senja',
   masuk:'whip',
   kam:[[0.0,535,1005,1.07],[7.908,540,960,1.13]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,'santai'],[2.0,'dada']],ekspresi:[[0.0,'jengkel'],[2.0,'jengkel',0.35]]}],
   kartu:[{j:'chip',x:540,y:195,a:0.28,b:2.2,teks:'paling penting',ukuran:38,warna:'#FFE27A'},
          {j:'plakat',x:540,y:1230,a:2.03,teks:'jangan kirim',gaya:'hitam',rot:-3,ukuran:68},
          {j:'plakat',x:540,y:1390,a:3.20,teks:'pesan kedua',gaya:'hitam',rot:3,ukuran:68},
          {j:'chip',x:540,y:1520,a:5.60,teks:'itu bikin lo kelihatan nunggu',ukuran:30,warna:'#FFE0E8'}]},

  /* 7 · 48.179–54.475 · INSIGHT · kelas */
  {t0:47.899,
   t1:54.475,
   mode:'bust',
   lokasi:'kelas',
   masuk:'whip',
   kam:[[0.0,540,1000,1.16],[6.576,540,960,1.04]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,'santai']],ekspresi:[[0.0,'netral'],[3.2,'senang',0.4]]}],
   kartu:[{j:'plakat',x:540,y:1230,a:0.28,teks:'yang pengen, nanya balik',gaya:'putih',rot:-2,ukuran:46},
          {j:'plakat',x:540,y:1400,a:3.20,teks:'yang nggak, bales cukup',gaya:'hitam',rot:2,ukuran:44}]},

  /* 8 · 54.755–59.588 · CTA · layar pink */
  {t0:54.475,
   t1:59.588,
   mode:'bust',
   bg:{warna:['#FF2E93','#D61C7A']},
   masuk:'zoom',
   kam:[[0.0,540,995,1.11],[5.113,540,960,1.0]],
   bust:[{tokoh:'raka',y:BY,s:BS,pose:[[0.0,'santai'],[0.5,'dada']],ekspresi:[[0.0,'senang']]}],
   kartu:[{j:'plakat',x:540,y:1270,a:0.45,teks:'simpan',gaya:'biru',rot:-5,ukuran:100},
          {j:'chip',x:540,y:1430,a:1.60,teks:'buat lo yang ngetik panjang',ukuran:32}]}
];
