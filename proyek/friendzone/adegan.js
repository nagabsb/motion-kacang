/* =====================================================================================
   adegan.js — "3 Tanda Lo Lagi di-Friendzone" (±41 dtk, 8 adegan, 7 lokasi/latar). CTA: follow.
   Cara edit: lihat nagabook-video/references/gaya/kartun-bust.md
   ===================================================================================== */
const WATERMARK='nagabook.id';
const WM_Y=.795;
const SUB_OPSI={aksen:'#FF2E93',y:.745,font:"800 62px 'Poppins',sans-serif",maks:4};

const NASKAH=[
  {t:.3,  teks:"Dia bilang 'lo temen terbaik gue'. Hati-hati."},
  {t:4.2, teks:'Ini 3 tanda lo udah masuk zona teman.'},
  {t:7.7, teks:'Satu, dia curhat soal cowok lain ke lo.'},
  {t:12.4,teks:'Dua, lo dicari pas butuh bantuan, bukan pas pengen ditemenin.'},
  {t:17.9,teks:'Tiga, dia santai total ke lo. Nggak ada salting sama sekali.'},
  {t:23.1,teks:'Jalan keluarnya: jujur satu kali, dengan tenang. Lalu terima jawabannya.'},
  {t:30.3,teks:'Kalau jawabannya belum, lo yang pilih: tetap temenan, atau jaga jarak dulu.'},
  {t:36.8,teks:'Mau tips PDKT lainnya? Follow ya.'}];
const KUNCI=['terbaik','tanda','curhat','bantuan','santai','total','jujur','pilih','follow'];

const ADEGAN=[
  {t0:0,t1:4.0,mode:'bust',lokasi:'kamar-malam',masuk:'potong',
   kam:[[0,540,1010,1.12],[4,540,960,1.0]],
   bust:[{tokoh:'raka',hp:true,pose:[[0,'hp']],ekspresi:[[0,'senang'],[2.0,'sedih',.3]]}],
   kartu:[{j:'dm',x:540,y:380,a:.6,b:3.8,dari:'dia',nama:'sinta',ket:'Active now',pesan:'makasih ya, lo temen terbaik gue',jam:'20.01'}]},

  {t0:4.0,t1:7.5,mode:'bust',bg:{warna:['#FF2E93','#D61C7A']},masuk:'whip',
   kam:[[0,540,980,1.1],[3.5,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[.4,'tunjuk',.4]],ekspresi:[[0,'netral'],[.4,'kaget',.2]]}],
   kartu:[{j:'plakat',x:540,y:360,a:.4,teks:'3 tanda friendzone',gaya:'hitam',rot:-4,ukuran:84}]},

  {t0:7.5,t1:12.2,mode:'bust',lokasi:'kafe',masuk:'whip',
   kam:[[0,540,1010,1.1],[4.7,540,960,1.0]],
   bust:[{tokoh:'sinta',pose:[[0,'santai']],ekspresi:[[0,'senang'],[2.0,'tawa',.25]]}],
   kartu:[{j:'plakat',x:540,y:170,a:.2,teks:'no. 1',gaya:'pink',rot:-3,ukuran:66},{j:'chip',x:540,y:560,a:1.8,teks:'eh, menurut lo dia gimana?',ukuran:42}]},

  {t0:12.2,t1:17.6,mode:'bust',lokasi:'kelas',masuk:'zoom',
   kam:[[0,540,1000,1.08],[5.4,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[2.2,'garuk',.35]],ekspresi:[[0,'netral'],[2.2,'lemas',.25]]}],
   kartu:[{j:'plakat',x:540,y:170,a:.2,teks:'no. 2',gaya:'pink',rot:-3,ukuran:66},{j:'chip',x:540,y:560,a:1.4,teks:'tolong bantuin dong',ukuran:44}]},

  {t0:17.6,t1:22.9,mode:'bust',lokasi:'taman-sore',masuk:'whip',
   kam:[[0,540,1000,1.06],[5.3,540,960,1.0]],
   bust:[{tokoh:'raka',x:300,y:1420,s:.66,pose:[[0,'santai']],ekspresi:[[0,'malu'],[3.0,'lemas',.3]]},
         {tokoh:'sinta',x:790,y:1420,s:.66,arah:-1,pose:[[0,'santai']],ekspresi:[[0,'senang']],biji:2}],
   kartu:[{j:'plakat',x:540,y:170,a:.2,teks:'no. 3',gaya:'pink',rot:-3,ukuran:66}]},

  {t0:22.9,t1:30.0,mode:'bust',lokasi:'atap-senja',masuk:'whip',
   kam:[[0,540,1000,1.08],[7.1,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[3.0,'dada',.4]],ekspresi:[[0,'netral'],[3.0,'senang',.3]]}],
   kartu:[{j:'chat',x:540,y:500,a:3.0,b:6.8,dari:'aku',nama:'sinta',ket:'Active now',pesan:'Aku suka sama kamu. Nggak perlu dijawab sekarang.',w:700,rot:-2}]},

  {t0:30.0,t1:36.6,mode:'bust',lokasi:'kamar-siang',masuk:'whip',
   kam:[[0,540,1000,1.08],[6.6,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai']],ekspresi:[[0,'netral'],[1.6,'senang',.4]]}],
   kartu:[{j:'plakat',x:540,y:330,a:2.4,teks:'tetap temenan',gaya:'putih',rot:-3,ukuran:76},{j:'plakat',x:540,y:520,a:3.9,teks:'atau jaga jarak dulu',gaya:'hitam',rot:3,ukuran:64}]},

  {t0:36.6,t1:40.8,mode:'bust',bg:{warna:['#FF2E93','#D61C7A']},masuk:'zoom',
   kam:[[0,540,990,1.08],[4.2,540,960,1.0]],
   bust:[{tokoh:'raka',pose:[[0,'santai'],[.6,'tunjuk',.4]],ekspresi:[[0,'senang']]}],
   kartu:[{j:'plakat',x:540,y:380,a:.5,teks:'tips PDKT',gaya:'hitam',rot:-4,ukuran:96},{j:'plakat',x:620,y:640,a:1.6,teks:'follow',gaya:'biru',rot:-5,ukuran:104}]}
];
