/* =====================================================================================
   adegan.js — FILE YANG KAMU EDIT. Contoh: "Kenalan di IG, jangan langsung minta nomor" (±36 detik, 8 adegan, 8 lokasi/latar).
   Urutan isi:  WATERMARK/SUB → NASKAH (suara+subtitle) → KUNCI (kata berwarna) → AUDIO (opsional) → ADEGAN
   GANTI LOKASI = ganti satu kata di  lokasi:'...'  (atau pakai bg:{warna:[atas,bawah]} untuk layar warna penuh).
   Lokasi: gang-malam kamar kafe taman-sore kelas atap-senja kamar-malam kamar-siang kamar-cewek
   ===================================================================================== */

/* ---- watermark (tetap tampil di bawah subtitle) & gaya subtitle ---- */
const WATERMARK='nagabook.id';
const WM_Y=.795;
const SUB_OPSI={aksen:'#FF2E93',y:.745,font:"800 62px 'Poppins',sans-serif",maks:4};

/* ---- NASKAH: t = detik ucapan dimulai · s = 'narator' (default) atau id tokoh (mulutnya ikut bergerak) ---- */
const NASKAH=[
  {t:.3,  teks:'Baru kenal di IG, terus langsung minta nomor?'},
  {t:5.2, teks:'Buat dia, itu bukan PDKT. Itu ngagetin.'},
  {t:9.8, teks:'Coba urutan yang lebih aman.'},
  {t:13.3,teks:'Satu, bales storynya. Bahas hal kecil, kayak kopi.'},
  {t:17.9,teks:'Dua, komen postingan yang lo beneran suka.'},
  {t:22.3,teks:'Tiga, baru ajak ngobrol. Naik tangganya pelan-pelan.'},
  {t:27.3,teks:'Lama-lama, dia malah nyaman.'},
  {t:31.5,teks:'Mau panduan lengkapnya? Komen MAU.'}];
const KUNCI=['nomor','ngagetin','aman','kopi','beneran','pelan-pelan','nyaman','MAU.','MAU'];

/* ---- AUDIO (opsional), contoh:
const AUDIO={vo:[{src:'assets/audio/vo-01.mp3',at:.3,teks:'Baru kenal di IG, ...'}],music:{src:'assets/audio/musik.mp3',vol:.14,fadein:1.5}}; ---- */

/* ---- ADEGAN ----
   t0,t1   detik mulai & selesai (adegan berikut mulai tepat di t1)
   mode    'bust' = tokoh close-up · 'tangga' = diagram tangga · 'hp' = layar ponsel penuh
   lokasi  nama di LOKASI  ·  bg:{warna:['#FF2E93','#D61C7A']} = layar warna penuh (pengganti lokasi)
   masuk   'whip' | 'zoom' | 'potong'
   kam     [[detik_lokal, x, y, zoom],...]   (540,960,1 = tengah layar)
   bust    [{tokoh:'raka'|'sinta'|'dimas'|'nadia', x, y, s, arah, hp:true, pose:[[detik,'nama',lama]], ekspresi:[[detik,'nama',lama]]}]
           pose: hp santai tunjuk lambai tangan2 garuk pipi dada   ·   ekspresi: netral senang tawa lemas kaget jengkel malu sedih pejam
   kartu   [{j:'dm'|'grid'|'story'|'chat'|'ebook'|'chip'|'plakat', x, y, a:muncul, b:hilang, ...}]
           plakat: {teks, gaya:'hitam'|'putih'|'pink'|'biru'|'kuning'|'garis', rot, ukuran} · dm/chat: {nama, pesan}
           story: {gambar:'kopi'|'rak-buku'} · grid: {isi:8} · ebook: {judul:'baris1|*baris sorot|...'} · chip: {teks}      */
const ADEGAN=[
  {t0:0,t1:5.0,mode:'bust',lokasi:'kamar-malam',masuk:'potong',
   kam:[[0,540,1010,1.12],[5,540,960,1.0]],
   bust:[{tokoh:'raka',hp:true,pose:[[0,'hp']],ekspresi:[[0,'senang'],[2.9,'kaget',.2]]}],
   kartu:[{j:'dm',x:540,y:380,a:.7,b:4.8,nama:'sinta',ket:'Active now',pesan:'bro, minta nomor wa dong',jam:'20.01'}]},

  {t0:5.0,t1:9.6,mode:'bust',lokasi:'kamar-cewek',masuk:'whip',
   kam:[[0,520,1000,1.05],[4.6,540,960,1.18]],
   bust:[{tokoh:'sinta',hp:true,pose:[[0,'hp']],ekspresi:[[0,'netral'],[.9,'jengkel',.25]]}],
   kartu:[{j:'plakat',x:540,y:330,a:1.0,teks:'ilfeel.',gaya:'hitam',rot:-4,ukuran:104}]},

  {t0:9.6,t1:13.2,mode:'bust',bg:{warna:['#FF2E93','#D61C7A']},masuk:'whip',
   kam:[[0,540,980,1.1],[3.6,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[.4,'tunjuk',.4]],ekspresi:[[0,'netral'],[.4,'senang',.25]]}],
   kartu:[{j:'plakat',x:520,y:360,a:.5,teks:'3 langkah',gaya:'hitam',rot:-4,ukuran:120}]},

  {t0:13.2,t1:17.8,mode:'bust',lokasi:'kafe',masuk:'zoom',
   kam:[[0,540,1010,1.1],[4.6,540,960,1.0]],
   bust:[{tokoh:'raka',hp:true,pose:[[0,'hp']],ekspresi:[[0,'senang'],[2.6,'tawa',.25]]}],
   kartu:[{j:'plakat',x:540,y:170,a:.2,teks:'langkah 1',gaya:'pink',rot:-3,ukuran:66},{j:'story',x:540,y:590,a:.6,gambar:'kopi',nama:'sinta',w:520,h:700,rot:-3}]},

  {t0:17.8,t1:22.2,mode:'bust',lokasi:'kelas',masuk:'whip',
   kam:[[0,540,1000,1.08],[4.4,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[.6,'garuk',.35]],ekspresi:[[0,'senang'],[2.4,'tawa',.2]]}],
   kartu:[{j:'plakat',x:540,y:170,a:.2,teks:'langkah 2',gaya:'pink',rot:-3,ukuran:66},{j:'grid',x:540,y:560,a:.7,isi:8,rot:2,w:520}]},

  {t0:22.2,t1:27.2,mode:'tangga',lokasi:'taman-sore',masuk:'whip',
   kam:[[0,540,980,1.0]],
   tangga:{langkah:5,anak:[{tokoh:'raka',pos:[[0,0],[1.4,1],[2.6,2]],nunjuk:3.6},{tokoh:'sinta',pos:[[0,4]],arah:-1}]},
   kartu:[{j:'plakat',x:540,y:210,a:.2,teks:'langkah 3',gaya:'pink',rot:-3,ukuran:66},{j:'plakat',x:540,y:410,a:2.4,teks:'pelan-pelan',gaya:'putih',rot:3,ukuran:80}]},

  {t0:27.2,t1:31.4,mode:'bust',lokasi:'atap-senja',masuk:'whip',
   kam:[[0,540,1000,1.06],[4.2,540,960,1.0]],
   bust:[{tokoh:'raka',x:300,y:1420,s:.66,pose:[[0,'santai']],ekspresi:[[0,'senang'],[1.6,'tawa',.25]]},
         {tokoh:'sinta',x:790,y:1420,s:.66,arah:-1,pose:[[0,'santai']],ekspresi:[[0,'senang'],[1.2,'tawa',.25]],biji:2}],
   kartu:[{j:'chip',x:540,y:560,a:1.6,teks:'HAHAHA lucu juga lo',ukuran:44}]},

  {t0:31.4,t1:36.6,mode:'bust',bg:{warna:['#FF2E93','#D61C7A']},masuk:'zoom',
   kam:[[0,540,990,1.08],[5.2,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[2.6,'tunjuk',.4]],ekspresi:[[0,'senang']]}],
   kartu:[{j:'ebook',x:470,y:500,a:.5,judul:'panduan kenalan|di ig tanpa|*canggung',w:560,h:700,rot:-4},{j:'plakat',x:700,y:960,a:2.8,teks:'komen MAU',gaya:'biru',rot:-5,ukuran:84}]}
];
