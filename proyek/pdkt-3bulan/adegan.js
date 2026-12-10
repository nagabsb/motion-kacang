/* =====================================================================================
   adegan.js — "PDKT 3 bulan nggak pernah ketemu" (±46,3 dtk, 8 adegan, 6 lokasi + 2 layar pink).
   Gaya kartun-bust. Bersuara: VO ElevenLabs (Alqis) per adegan + subtitle dari kata.js.
   CTA: follow.
   ===================================================================================== */
const WATERMARK='nagabook.id';
const WM_Y=.795;
const SUB_OPSI={aksen:'#FF2E93',y:.745,font:"800 62px 'Poppins',sans-serif",maks:4};

const NASKAH=[
  {t:.3,   teks:'Lo udah PDKT tiga bulan. Tapi belum pernah ketemu sekali pun.'},
  {t:5.21, teks:'Tiap lo ajak, selalu ada alasan. Lagi sibuk. Belum siap. Nanti aja.'},
  {t:11.24,teks:'Ini cara ngetes dia serius atau nggak. Cuma butuh satu kalimat.'},
  {t:15.35,teks:'Kirim gini. Sabtu pagi aku ke coffee shop deket kantor kamu. Ikut nggak? Nggak usah lama, satu jam aja.'},
  {t:22.18,teks:'Perhatiin tiga hal. Dia nawarin waktu lain? Serius. Dia jawab nanti aja lagi? Nggak. Dia diem aja? Jawabannya udah jelas.'},
  {t:31.57,teks:'Dan ini yang paling penting. Jangan ajak dua kali. Satu kali cukup.'},
  {t:36.64,teks:'Orang yang mau, nyari waktu. Orang yang nggak, nyari alasan.'},
  {t:41.47,teks:'Follow buat tips PDKT lain yang nggak bikin lo nunggu terus.'}];
const KUNCI=['ketemu','alasan','sibuk','kalimat','sabtu','serius','jelas','dua','waktu','follow'];

/* ---- AUDIO: VO ElevenLabs (voice Alqis · XotCjwyXKZut9iYp5lQ8 · eleven_v3) ---- */
const AUDIO={vo:[
  {src:'assets/audio/vo-01.mp3',at:.3,   teks:'Lo udah PDKT tiga bulan. Tapi belum pernah ketemu sekali pun.'},
  {src:'assets/audio/vo-02.mp3',at:5.21, teks:'Tiap lo ajak, selalu ada alasan. Lagi sibuk. Belum siap. Nanti aja.'},
  {src:'assets/audio/vo-03.mp3',at:11.24,teks:'Ini cara ngetes dia serius atau nggak. Cuma butuh satu kalimat.'},
  {src:'assets/audio/vo-04.mp3',at:15.35,teks:'Kirim gini. Sabtu pagi aku ke coffee shop deket kantor kamu. Ikut nggak? Nggak usah lama, satu jam aja.'},
  {src:'assets/audio/vo-05.mp3',at:22.18,teks:'Perhatiin tiga hal. Dia nawarin waktu lain? Serius. Dia jawab nanti aja lagi? Nggak. Dia diem aja? Jawabannya udah jelas.'},
  {src:'assets/audio/vo-06.mp3',at:31.57,teks:'Dan ini yang paling penting. Jangan ajak dua kali. Satu kali cukup.'},
  {src:'assets/audio/vo-07.mp3',at:36.64,teks:'Orang yang mau, nyari waktu. Orang yang nggak, nyari alasan.'},
  {src:'assets/audio/vo-08.mp3',at:41.47,teks:'Follow buat tips PDKT lain yang nggak bikin lo nunggu terus.'}],
  music:null};

const ADEGAN=[
  /* 1 · 0–5.21 · kamar malam: tiga bulan chat, nol ketemuan */
  {t0:0,t1:5.21,mode:'bust',lokasi:'kamar-malam',masuk:'potong',
   kam:[[0,540,1015,1.14],[5.21,540,960,1.0]],
   bust:[{tokoh:'raka',hp:true,pose:[[0,'hp']],ekspresi:[[0,'senang'],[2.95,'lemas',.3]]}],
   kartu:[{j:'dm',x:540,y:420,a:.52,b:4.95,dari:'aku',nama:'sinta',ket:'Active now',pesan:'kita ketemu kapan nih?',jam:'21.14'},
          {j:'chip',x:540,y:670,a:3.13,teks:'3 bulan - 0 ketemuan',ukuran:38,warna:'#FFE27A'}]},

  /* 2 · 5.21–11.24 · kamar cewek: alasan datang terus */
  {t0:5.21,t1:11.24,mode:'bust',lokasi:'kamar-cewek',masuk:'whip',
   kam:[[0,520,1000,1.06],[5.63,540,960,1.18]],
   bust:[{tokoh:'sinta',hp:true,pose:[[0,'hp']],ekspresi:[[0,'netral'],[1.21,'jengkel',.25]]}],
   kartu:[{j:'plakat',x:540,y:312,a:.4,teks:'lagi sibuk.',gaya:'hitam',rot:-4,ukuran:96},
          {j:'chip',x:540,y:470,a:2.21,teks:'nanti aja',ukuran:44}]},

  /* 3 · 11.24–15.35 · layar pink: cuma butuh satu kalimat */
  {t0:11.24,t1:15.35,mode:'bust',bg:{warna:['#FF2E93','#D61C7A']},masuk:'whip',
   kam:[[0,540,985,1.12],[4.11,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[.36,'tunjuk',.4]],ekspresi:[[0,'netral'],[.36,'senang',.25]]}],
   kartu:[{j:'plakat',x:530,y:370,a:.5,teks:'cuma 1 kalimat',gaya:'hitam',rot:-4,ukuran:92}]},

  /* 4 · 15.35–22.18 · kafe: kalimat ajakannya */
  {t0:15.35,t1:22.18,mode:'bust',lokasi:'kafe',masuk:'zoom',
   kam:[[0,540,1010,1.10],[6.83,540,960,1.0]],
   bust:[{tokoh:'raka',hp:true,pose:[[0,'hp']],ekspresi:[[0,'senang'],[3.54,'tawa',.25]]}],
   kartu:[{j:'chat',x:540,y:430,a:.42,b:6.41,dari:'aku',nama:'sinta',ket:'Active now',
           pesan:'Sabtu pagi aku ke coffee shop deket kantor kamu. Ikut nggak? Satu jam aja.',w:780,rot:-2}]},

  /* 5 · 22.18–31.57 · kelas: tiga kemungkinan jawaban */
  {t0:22.18,t1:31.57,mode:'bust',lokasi:'kelas',masuk:'whip',
   kam:[[0,540,1000,1.08],[9.39,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[4.7,'garuk',.35]],ekspresi:[[0,'netral'],[4.7,'lemas',.25]]}],
   kartu:[{j:'plakat',x:540,y:286,a:.2,teks:'tiga hal',gaya:'pink',rot:-3,ukuran:64},
          {j:'chip',x:540,y:390,a:.71,b:3.27,teks:'nawarin waktu lain? serius',ukuran:38,warna:'#D5F5DC'},
          {j:'chip',x:540,y:500,a:3.06,b:6.02,teks:'nanti aja lagi? nggak',ukuran:38,warna:'#FFE0E8'},
          {j:'chip',x:540,y:610,a:5.72,teks:'diem aja? udah jelas',ukuran:38,warna:'#E6E1FF'}]},

  /* 6 · 31.57–36.64 · gang malam: jangan ajak dua kali */
  {t0:31.57,t1:36.64,mode:'bust',lokasi:'gang-malam',masuk:'whip',
   kam:[[0,530,1000,1.10],[5.07,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[.48,'tunjuk',.4]],ekspresi:[[0,'netral'],[.48,'jengkel',.2]]}],
   kartu:[{j:'plakat',x:540,y:296,a:.29,teks:'jangan ajak 2x',gaya:'kuning',rot:-4,ukuran:76},
          {j:'chip',x:540,y:470,a:1.91,teks:'satu kali cukup',ukuran:44}]},

  /* 7 · 36.64–41.47 · atap senja: nyari waktu vs nyari alasan */
  {t0:36.64,t1:41.47,mode:'bust',lokasi:'atap-senja',masuk:'whip',
   kam:[[0,540,1000,1.06],[4.83,540,960,1.0]],
   bust:[{tokoh:'raka',x:300,y:1420,s:.66,pose:[[0,'santai']],ekspresi:[[0,'netral'],[1.81,'senang',.3]]},
         {tokoh:'sinta',x:790,y:1420,s:.66,arah:-1,pose:[[0,'santai']],ekspresi:[[0,'senang'],[1.41,'tawa',.25]],biji:2}],
   kartu:[{j:'plakat',x:530,y:300,a:.4,teks:'nyari waktu',gaya:'putih',rot:-3,ukuran:82},
          {j:'plakat',x:550,y:430,a:2.01,teks:'nyari alasan',gaya:'hitam',rot:3,ukuran:82}]},

  /* 8 · 41.47–46.29 · layar pink: CTA follow */
  {t0:41.47,t1:46.29,mode:'bust',bg:{warna:['#FF2E93','#D61C7A']},masuk:'zoom',
   kam:[[0,540,990,1.10],[4.82,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[.52,'tunjuk',.4]],ekspresi:[[0,'senang']]}],
   kartu:[{j:'plakat',x:540,y:370,a:.34,teks:'follow',gaya:'biru',rot:-5,ukuran:116},
          {j:'chip',x:540,y:560,a:1.55,teks:'tips PDKT lain',ukuran:44}]}
];
