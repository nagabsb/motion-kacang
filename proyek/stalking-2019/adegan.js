/* =====================================================================================
   adegan.js — "LO SCROLL SAMPAI FOTO 2019" (±61.45 dtk, 7 beat, 5 lokasi + layar pink).
   Brand nagabook · gaya kartun-bust · VO ElevenLabs (voice Alqis · XotCjwyXKZut9iYp5lQ8 · eleven_v3)
   Intonasi: AUDIO TAG BAHASA INDONESIA, SATU tag per kalimat di AWAL kalimat.
             Tag = arahan emosi eleven_v3, BUKAN diucapkan; tidak ikut ke subtitle.
   voice_settings TIDAK dipakai (aturan owner).
   Zona aman: kepala karakter mulai y≈820 (dagu ≈1400) → SEMUA kartu di pita y 200–730.
              subtitle y≈1766 (.92) · watermark y≈1870 (.974)
   ===================================================================================== */
const WATERMARK='nagabook.id';
const WM_Y=.974;
const SUB_OPSI={aksen:'#FF2E93',y:.92,font:"800 58px 'Poppins',sans-serif",maks:3};

const NASKAH=[
  {t:0.3, teks:'Jam dua pagi, jempol lo jalan terus ke bawah.',s:'raka'},
  {t:3.918, teks:'Sampai ketemu foto dia tahun 2019.',s:'raka'},
  {t:7.629, teks:'Pasti lo pernah.',s:'raka'},
  {t:9.157, teks:'Lo nemu foto dia pakai seragam, lo zoom.',s:'raka'},
  {t:12.461, teks:'Lo nemu foto sama mantannya, lo berhenti.',s:'raka'},
  {t:15.858, teks:'Yang lo nggak sadar, tiap like dia dapet notifikasi.',s:'sinta'},
  {t:19.476, teks:'Bukan satu. Tiga puluh.',s:'sinta'},
  {t:22.205, teks:'Dan di situ dia tahu lo ngulik sampai mana.',s:'sinta'},
  {t:25.759, teks:'Masalahnya bukan lo penasaran.',s:'raka'},
  {t:28.906, teks:'Masalahnya lo kelihatan nggak punya hal lain buat dikerjain.',s:'raka'},
  {t:33.165, teks:'Tiga hal.',s:'raka'},
  {t:34.771, teks:'Satu, scroll boleh, like jangan.',s:'raka'},
  {t:38.153, teks:'Dua, kalau mau tahu soal dia, tanya langsung, bukan dari foto 2019.',s:'raka'},
  {t:43.599, teks:'Tiga, tutup IG, buka sesuatu yang bikin lo punya cerita sendiri.',s:'raka'},
  {t:49.06, teks:'Yang bikin orang tertarik bukan lo tahu semua soal dia.',s:'raka'},
  {t:52.756, teks:'Tapi lo punya hal yang dia belum tahu.',s:'raka'},
  {t:56.075, teks:'Simpen.',s:'raka'},
  {t:57.446, teks:'Buat lo yang jempolnya udah kejauhan.',s:'raka'}];
const KUNCI=['jempol','2019','seragam','zoom','mantan','notifikasi','tiga','puluh','penasaran','scroll','like','tanya','tutup','cerita','simpen'];

/* ---- AUDIO: VO ElevenLabs, satu klip per kalimat ---- */
const AUDIO={vo:[
  {src:'assets/audio/vo-01.mp3',at:0.3,teks:'Jam dua pagi, jempol lo jalan terus ke bawah.'},
  {src:'assets/audio/vo-02.mp3',at:3.918,teks:'Sampai ketemu foto dia tahun 2019.'},
  {src:'assets/audio/vo-03.mp3',at:7.629,teks:'Pasti lo pernah.'},
  {src:'assets/audio/vo-04.mp3',at:9.157,teks:'Lo nemu foto dia pakai seragam, lo zoom.'},
  {src:'assets/audio/vo-05.mp3',at:12.461,teks:'Lo nemu foto sama mantannya, lo berhenti.'},
  {src:'assets/audio/vo-06.mp3',at:15.858,teks:'Yang lo nggak sadar, tiap like dia dapet notifikasi.'},
  {src:'assets/audio/vo-07.mp3',at:19.476,teks:'Bukan satu. Tiga puluh.'},
  {src:'assets/audio/vo-08.mp3',at:22.205,teks:'Dan di situ dia tahu lo ngulik sampai mana.'},
  {src:'assets/audio/vo-09.mp3',at:25.759,teks:'Masalahnya bukan lo penasaran.'},
  {src:'assets/audio/vo-10.mp3',at:28.906,teks:'Masalahnya lo kelihatan nggak punya hal lain buat dikerjain.'},
  {src:'assets/audio/vo-11.mp3',at:33.165,teks:'Tiga hal.'},
  {src:'assets/audio/vo-12.mp3',at:34.771,teks:'Satu, scroll boleh, like jangan.'},
  {src:'assets/audio/vo-13.mp3',at:38.153,teks:'Dua, kalau mau tahu soal dia, tanya langsung, bukan dari foto 2019.'},
  {src:'assets/audio/vo-14.mp3',at:43.599,teks:'Tiga, tutup IG, buka sesuatu yang bikin lo punya cerita sendiri.'},
  {src:'assets/audio/vo-15.mp3',at:49.06,teks:'Yang bikin orang tertarik bukan lo tahu semua soal dia.'},
  {src:'assets/audio/vo-16.mp3',at:52.756,teks:'Tapi lo punya hal yang dia belum tahu.'},
  {src:'assets/audio/vo-17.mp3',at:56.075,teks:'Simpen.'},
  {src:'assets/audio/vo-18.mp3',at:57.446,teks:'Buat lo yang jempolnya udah kejauhan.'}],
  music:null};

const ADEGAN=[
  /* 1 · 0–7.667 · HOOK · kamar-malam */
  {t0:0.0,
   t1:7.365,
   mode:'bust',
   lokasi:'kamar-malam',
   masuk:'potong',
   kam:[[0.0,540,1015,1.13],[7.365,540,960,1.0]],
   bust:[{tokoh:'raka',hp:true,pose:[[0.0,'hp']],ekspresi:[[0.0,'senang'],[3.484,'kaget',0.3]]}],
   kartu:[{j:'chip',x:540,y:210,a:0.37,b:3.432,teks:'jam 2 pagi',ukuran:40,warna:'#FFE27A'},{j:'grid',x:540,y:455,a:3.688,judul:'Posts · 2019',baris:2,w:600,isi:8}]},

  /* 2 · 7.667–16.315 · AKUIN · kamar-siang */
  {t0:7.365,
   t1:15.589,
   mode:'bust',
   lokasi:'kamar-siang',
   masuk:'whip',
   kam:[[0.0,520,1000,1.05],[8.224,540,960,1.16]],
   bust:[{tokoh:'raka',hp:true,pose:[[0.0,'hp']],ekspresi:[[0.0,'senang'],[0.405,'malu',0.3]]}],
   kartu:[{j:'chip',x:540,y:250,a:0.584,teks:'foto seragam',ukuran:38,warna:'#D5F5DC'},{j:'chip',x:540,y:365,a:1.478,teks:'lo zoom',ukuran:38,warna:'#FFE27A'},{j:'chip',x:540,y:480,a:3.712,teks:'foto sama mantan',ukuran:38,warna:'#FFE0E8'}]},

  /* 3 · 16.315–26.06 · BONGKAR · kamar-cewek */
  {t0:15.589,
   t1:25.465,
   mode:'bust',
   lokasi:'kamar-cewek',
   masuk:'whip',
   kam:[[0.0,530,1005,1.08],[9.876,540,960,1.14]],
   bust:[{tokoh:'sinta',hp:true,pose:[[0.0,'hp']],ekspresi:[[0.0,'netral'],[0.282,'kaget',0.25],[3.817,'lemas',0.35]]}],
   kartu:[{j:'plakat',x:540,y:215,a:0.328,teks:'notifikasi',gaya:'hitam',rot:-4,ukuran:76},{j:'chip',x:540,y:390,a:0.917,b:3.725,teks:'like foto 2019 · 1',ukuran:36,warna:'#FFE0E8'},{j:'plakat',x:540,y:520,a:3.909,teks:'tiga puluh',gaya:'kuning',rot:3,ukuran:72},{j:'chip',x:540,y:665,a:6.879,teks:'dia tahu lo ngulik',ukuran:34,warna:'#E6E1FF'}]},

  /* 4 · 26.06–33.31 · RESET · taman-sore */
  {t0:25.465,
   t1:32.89,
   mode:'bust',
   lokasi:'taman-sore',
   masuk:'whip',
   kam:[[0.0,535,1000,1.06],[7.425,540,960,1.14]],
   bust:[{tokoh:'raka',pose:[[0.0,'santai']],ekspresi:[[0.0,'netral'],[3.056,'sedih',0.4]]}],
   kartu:[{j:'plakat',x:540,y:250,a:0.357,teks:'bukan penasaran',gaya:'putih',rot:-3,ukuran:60},{j:'plakat',x:540,y:440,a:3.056,teks:'nggak ada hal lain',gaya:'hitam',rot:3,ukuran:60}]},

  /* 5 · 33.31–49.023 · AKSI · atap-senja */
  {t0:32.89,
   t1:48.728,
   mode:'bust',
   lokasi:'atap-senja',
   masuk:'whip',
   kam:[[0.0,535,1005,1.07],[15.837,540,960,1.13]],
   bust:[{tokoh:'raka',pose:[[0.0,'santai'],[1.181,'tunjuk']],ekspresi:[[0.0,'netral'],[1.181,'senang',0.3]]}],
   kartu:[{j:'plakat',x:540,y:205,a:0.207,teks:'tiga hal',gaya:'pink',rot:-3,ukuran:70},{j:'chip',x:540,y:355,a:1.181,teks:'1 · scroll boleh, like jangan',ukuran:32,warna:'#D5F5DC'},{j:'chip',x:540,y:470,a:4.626,teks:'2 · tanya langsung',ukuran:32,warna:'#FFE0E8'},{j:'chip',x:540,y:585,a:10.147,teks:'3 · tutup IG, cari cerita',ukuran:32,warna:'#E6E1FF'}]},

  /* 6 · 49.023–56.273 · INSIGHT · taman-sore */
  {t0:48.728,
   t1:55.812,
   mode:'bust',
   lokasi:'taman-sore',
   masuk:'whip',
   kam:[[0.0,540,1000,1.16],[7.084,540,960,1.04]],
   bust:[{tokoh:'raka',pose:[[0.0,'santai']],ekspresi:[[0.0,'netral'],[3.511,'senang',0.35]]}],
   kartu:[{j:'plakat',x:540,y:240,a:0.367,teks:'bukan tahu semua',gaya:'putih',rot:-3,ukuran:56},{j:'plakat',x:540,y:430,a:3.715,teks:'punya hal baru',gaya:'hitam',rot:3,ukuran:70}]},

  /* 7 · 56.273–61.95 · CTA · layar pink */
  {t0:55.812,
   t1:61.451,
   mode:'bust',
   bg:{warna:['#FF2E93','#D61C7A']},
   masuk:'zoom',
   kam:[[0.0,540,995,1.11],[5.639,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0.0,'santai'],[0.427,'tunjuk']],ekspresi:[[0.0,'senang']]}],
   kartu:[{j:'plakat',x:540,y:400,a:0.483,teks:'simpan',gaya:'biru',rot:-5,ukuran:100},{j:'chip',x:540,y:610,a:1.715,teks:'buat jempol yang kejauhan',ukuran:32}]}
];
