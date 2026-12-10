/* =====================================================================================
   adegan.js — FILE YANG KAMU EDIT. Contoh: "Salam titipan salah alamat" (±25 detik, 5 adegan, 4 lokasi).
   Urutan isi:  JUDUL → NASKAH (suara/subtitle) → KUNCI (kata kuning) → ADEGAN (lokasi, aktor, kamera, efek)
   Ganti lokasi = ganti satu kata di  lokasi:'...'.  Lokasi yang ada: gang-malam · kamar · kafe · taman-sore · kelas · atap-senja
   (atau mode:'hp' untuk close-up layar ponsel). Tambah lokasi sendiri: LOKASI['nama']={lantai,gambar} di bawah.
   ===================================================================================== */

/* ---- 1. JUDUL (muncul di awal): a = detik masuk, b = detik keluar ---- */
const JUDUL={baris1:'SALAM TITIPAN',baris2:'SALAH ALAMAT',a:.25,b:3.7};

/* ---- 2. NASKAH: t = detik ucapan dimulai · s = siapa yang bicara ('narator' atau id tokoh → mulutnya ikut bergerak)
        Begitu ada suara asli: taruh di assets/audio, isi AUDIO di bawah, jalankan `mf.py kata` → kata.js menggantikan perkiraan ini. ---- */
const NASKAH=[
  {t:.3,  teks:'Temen gue, Reza, hari ini nekat chat gebetannya.'},
  {t:4.8, teks:'Ngetik, hapus, ngetik lagi.'},
  {t:7.0, teks:'Akhirnya kekirim juga.'},
  {t:9.7, teks:'Di seberang, Dina baca pesannya.'},
  {t:12.1,teks:'Matanya langsung melotot.'},
  {t:14.0,teks:'Besoknya, chat itu udah dibaca satu geng.'},
  {t:18.9,teks:'Reza langsung lemes.'},
  {t:21.1,teks:'Mampus gue.',s:'reza'},
  {t:22.7,teks:'Kamu pernah gini juga?'}];
const KUNCI=['nekat','kekirim','melotot','geng','lemes','pernah'];

/* ---- 3. SUARA (opsional). Contoh bila sudah ada:
const AUDIO={vo:[{src:'assets/audio/vo-01.mp3',at:.3,teks:'Temen gue, Reza, ...'}],music:{src:'assets/audio/musik.mp3',vol:.14,fadein:1.5}}; ---- */

/* ---- 4. ADEGAN ----
   t0,t1   = detik mulai & selesai (adegan berikutnya harus mulai tepat di t1)
   lokasi  = nama di LOKASI · mode:'hp' = close-up layar ponsel
   masuk   = cara masuk dari adegan sebelumnya: 'whip' (geser cepat) | 'zoom' (menembus) | 'potong'
   kam     = [[detik_lokal, pusatX, pusatY, zoom], ...]  (kamera selalu bergerak; 540,960,1 = tengah layar)
   getar   = [detik_lokal,...] kamera bergetar kecil
   aktor   = [{tokoh, x, s, arah, pose:[[detik,'nama',lama]], ekspresi:[[detik,'nama',lama]], jalan:{a,b,x2}, hp:true}]
   efek    = [{j:'haha'|'tanda'|'bintang', x, y, a:muncul, b:hilang, teks}]
   Pose: diri hp baca lemas tunjuk kaget tawa pinggang tutupMuka lambai
   Ekspresi: netral senang tawa lemas kaget jengkel malu sedih pejam */
const ADEGAN=[
  {t0:0,t1:4.8,lokasi:'gang-malam',masuk:'potong',
   kam:[[0,520,1030,1.4],[4.8,540,960,1.05]],
   aktor:[{tokoh:'reza',x:90,s:1.1,arah:1,hp:true,jalan:{a:.1,b:2.9,x2:470},
           pose:[[0,'hp']],ekspresi:[[0,'senang'],[3.3,'netral',.3]]}]},

  {t0:4.8,t1:9.4,mode:'hp',masuk:'whip',
   hp:{nama:'Dina',latar:['#2E3380','#14173F'],
       ketik:[{a:.4,b:1.5,teks:'Hai Din, lagi apa?',hapus:true},{a:2.0,b:3.0,teks:'Din, lagi sibuk gak?',hapus:true},{a:3.3,b:4.0,teks:'Hai Din, lagi apa?',hapus:false}],
       chat:[{a:4.15,dari:'aku',teks:'Hai Din, lagi apa?'}]}},

  {t0:9.4,t1:13.8,lokasi:'kamar',masuk:'whip',
   kam:[[0,300,1040,1.3],[2.4,380,1000,1.2],[2.7,420,940,1.9],[3.3,420,950,1.85],[4.4,480,980,1.1]],getar:[2.7],
   aktor:[{tokoh:'dina',x:430,s:1.05,arah:1,hp:true,
           pose:[[0,'baca'],[2.6,'kaget',.18]],ekspresi:[[0,'netral'],[2.6,'kaget',.12]]}],
   efek:[{j:'tanda',x:430,y:680,a:2.7,b:4.2,teks:'!'}]},

  {t0:13.8,t1:18.7,lokasi:'kafe',masuk:'whip',
   kam:[[0,570,1010,1.12],[4.9,560,1000,1.0]],
   aktor:[{tokoh:'nisa',x:250,s:.9,arah:1,pose:[[0,'diri'],[1.2,'tawa',.3]],ekspresi:[[0,'senang'],[1.2,'tawa',.2]],biji:1},
          {tokoh:'dina',x:560,s:.95,arah:1,hp:true,pose:[[0,'hp'],[.8,'tunjuk',.3]],ekspresi:[[0,'malu'],[.8,'malu']],biji:2},
          {tokoh:'sasa',x:880,s:.9,arah:-1,pose:[[0,'diri'],[1.5,'tawa',.3]],ekspresi:[[0,'senang'],[1.5,'tawa',.2]],biji:3}],
   efek:[{j:'haha',x:250,y:620,a:1.4,teks:'HAHA'},{j:'haha',x:880,y:600,a:1.8,teks:'HAHA!',rot:.08},{j:'haha',x:560,y:540,a:2.4,teks:'HAHAHA',rot:-.05}]},

  {t0:18.7,t1:25.6,lokasi:'taman-sore',masuk:'zoom',
   kam:[[0,640,1040,1.0],[2.4,640,1010,1.15],[2.8,620,820,1.9],[4.2,620,830,1.85],[5.2,540,980,1.0],[6.9,540,980,1.06]],getar:[2.8],
   aktor:[{tokoh:'fajar',x:250,s:1.0,arah:1,pose:[[0,'pinggang'],[3.0,'lambai',.4]],ekspresi:[[0,'jengkel'],[3.0,'senang',.3]],biji:4},
          {tokoh:'reza',x:640,s:1.08,arah:1,pose:[[0,'lemas'],[2.8,'tutupMuka',.3],[4.6,'lemas',.4]],ekspresi:[[0,'lemas'],[2.8,'malu',.15],[4.6,'lemas',.3]]}]}
];
