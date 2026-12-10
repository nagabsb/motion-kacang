/* =====================================================================================
   adegan.js — "PDKT 3 bulan nggak pernah ketemu" (±49 dtk, 8 adegan, 6 lokasi + 2 layar pink).
   Gaya kartun-bust. Tanpa suara, subtitle saja. CTA: follow.
   ===================================================================================== */
const WATERMARK='nagabook.id';
const WM_Y=.795;
const SUB_OPSI={aksen:'#FF2E93',y:.745,font:"800 62px 'Poppins',sans-serif",maks:4};

const NASKAH=[
  {t:.3,  teks:'Lo udah PDKT tiga bulan. Tapi belum pernah ketemu sekali pun.'},
  {t:6.0, teks:'Tiap lo ajak, selalu ada alasan. Lagi sibuk. Belum siap. Nanti aja.'},
  {t:11.6,teks:'Ini cara ngetes dia serius atau nggak. Cuma butuh satu kalimat.'},
  {t:16.2,teks:'Kirim gini. Sabtu pagi aku ke coffee shop deket kantor kamu. Ikut nggak? Nggak usah lama, satu jam aja.'},
  {t:24.3,teks:'Perhatiin tiga hal. Dia nawarin waktu lain? Serius. Dia jawab nanti aja lagi? Nggak. Dia diem aja? Jawabannya udah jelas.'},
  {t:33.5,teks:'Dan ini yang paling penting. Jangan ajak dua kali. Satu kali cukup.'},
  {t:38.8,teks:'Orang yang mau, nyari waktu. Orang yang nggak, nyari alasan.'},
  {t:43.6,teks:'Follow buat tips PDKT lain yang nggak bikin lo nunggu terus.'}];
const KUNCI=['ketemu','alasan','sibuk','kalimat','sabtu','serius','jelas','dua','waktu','follow'];

const ADEGAN=[
  /* 1 · 0–6.0 · kamar malam: tiga bulan chat, nol ketemuan */
  {t0:0,t1:6.0,mode:'bust',lokasi:'kamar-malam',masuk:'potong',
   kam:[[0,540,1015,1.14],[6,540,960,1.0]],
   bust:[{tokoh:'raka',hp:true,pose:[[0,'hp']],ekspresi:[[0,'senang'],[3.4,'lemas',.3]]}],
   kartu:[{j:'dm',x:540,y:420,a:.6,b:5.7,dari:'aku',nama:'sinta',ket:'Active now',pesan:'kita ketemu kapan nih?',jam:'21.14'},
          {j:'chip',x:540,y:670,a:3.6,teks:'3 bulan - 0 ketemuan',ukuran:38,warna:'#FFE27A'}]},

  /* 2 · 6.0–11.6 · kamar cewek: alasan datang terus */
  {t0:6.0,t1:11.6,mode:'bust',lokasi:'kamar-cewek',masuk:'whip',
   kam:[[0,520,1000,1.06],[5.6,540,960,1.18]],
   bust:[{tokoh:'sinta',hp:true,pose:[[0,'hp']],ekspresi:[[0,'netral'],[1.2,'jengkel',.25]]}],
   kartu:[{j:'plakat',x:540,y:312,a:.4,teks:'lagi sibuk.',gaya:'hitam',rot:-4,ukuran:96},
          {j:'chip',x:540,y:470,a:2.2,teks:'nanti aja',ukuran:44}]},

  /* 3 · 11.6–16.2 · layar pink: cuma butuh satu kalimat */
  {t0:11.6,t1:16.2,mode:'bust',bg:{warna:['#FF2E93','#D61C7A']},masuk:'whip',
   kam:[[0,540,985,1.12],[4.6,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[.4,'tunjuk',.4]],ekspresi:[[0,'netral'],[.4,'senang',.25]]}],
   kartu:[{j:'plakat',x:530,y:370,a:.5,teks:'cuma 1 kalimat',gaya:'hitam',rot:-4,ukuran:92}]},

  /* 4 · 16.2–24.3 · kafe: kalimat ajakannya */
  {t0:16.2,t1:24.3,mode:'bust',lokasi:'kafe',masuk:'zoom',
   kam:[[0,540,1010,1.10],[8.1,540,960,1.0]],
   bust:[{tokoh:'raka',hp:true,pose:[[0,'hp']],ekspresi:[[0,'senang'],[4.2,'tawa',.25]]}],
   kartu:[{j:'chat',x:540,y:430,a:.5,b:7.6,dari:'aku',nama:'sinta',ket:'Active now',
           pesan:'Sabtu pagi aku ke coffee shop deket kantor kamu. Ikut nggak? Satu jam aja.',w:780,rot:-2}]},

  /* 5 · 24.3–33.5 · kelas: tiga kemungkinan jawaban */
  {t0:24.3,t1:33.5,mode:'bust',lokasi:'kelas',masuk:'whip',
   kam:[[0,540,1000,1.08],[9.2,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[4.6,'garuk',.35]],ekspresi:[[0,'netral'],[4.6,'lemas',.25]]}],
   kartu:[{j:'plakat',x:540,y:286,a:.2,teks:'tiga hal',gaya:'pink',rot:-3,ukuran:64},
          {j:'chip',x:540,y:390,a:.7,b:3.2,teks:'nawarin waktu lain? serius',ukuran:38,warna:'#D5F5DC'},
          {j:'chip',x:540,y:500,a:3.0,b:5.9,teks:'nanti aja lagi? nggak',ukuran:38,warna:'#FFE0E8'},
          {j:'chip',x:540,y:610,a:5.6,teks:'diem aja? udah jelas',ukuran:38,warna:'#E6E1FF'}]},

  /* 6 · 33.5–38.8 · gang malam: jangan ajak dua kali */
  {t0:33.5,t1:38.8,mode:'bust',lokasi:'gang-malam',masuk:'whip',
   kam:[[0,530,1000,1.10],[5.3,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[.5,'tunjuk',.4]],ekspresi:[[0,'netral'],[.5,'jengkel',.2]]}],
   kartu:[{j:'plakat',x:540,y:296,a:.3,teks:'jangan ajak 2x',gaya:'kuning',rot:-4,ukuran:76},
          {j:'chip',x:540,y:470,a:2.0,teks:'satu kali cukup',ukuran:44}]},

  /* 7 · 38.8–43.6 · atap senja: nyari waktu vs nyari alasan */
  {t0:38.8,t1:43.6,mode:'bust',lokasi:'atap-senja',masuk:'whip',
   kam:[[0,540,1000,1.06],[4.8,540,960,1.0]],
   bust:[{tokoh:'raka',x:300,y:1420,s:.66,pose:[[0,'santai']],ekspresi:[[0,'netral'],[1.8,'senang',.3]]},
         {tokoh:'sinta',x:790,y:1420,s:.66,arah:-1,pose:[[0,'santai']],ekspresi:[[0,'senang'],[1.4,'tawa',.25]],biji:2}],
   kartu:[{j:'plakat',x:530,y:300,a:.4,teks:'nyari waktu',gaya:'putih',rot:-3,ukuran:82},
          {j:'plakat',x:550,y:430,a:2.0,teks:'nyari alasan',gaya:'hitam',rot:3,ukuran:82}]},

  /* 8 · 43.6–49.2 · layar pink: CTA follow */
  {t0:43.6,t1:49.2,mode:'bust',bg:{warna:['#FF2E93','#D61C7A']},masuk:'zoom',
   kam:[[0,540,990,1.10],[5.6,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[.6,'tunjuk',.4]],ekspresi:[[0,'senang']]}],
   kartu:[{j:'plakat',x:540,y:370,a:.4,teks:'follow',gaya:'biru',rot:-5,ukuran:116},
          {j:'chip',x:540,y:560,a:1.8,teks:'tips PDKT lain',ukuran:44}]}
];
