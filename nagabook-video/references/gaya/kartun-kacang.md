# Gaya: Kartun Kacang Multi-Lokasi

> Kartun 2D bercerita ala Reels komedi: tokoh bentuk kacang (badan kapsul, kepala bulat, tangan-kaki seperti lidi), garis tinta tebal, warna datar 3 nada, latar berlapis yang sedikit kabur, ekspresi lebay (mata spiral, keringat, mulut bergelombang), subtitle per kata dengan kata kunci kuning. **Ciri utama gaya ini: lokasi berganti dari adegan ke adegan** (gang malam → kamar → kafe → taman, dst.), disambung geser cepat (whip) atau zoom menembus.

Terinspirasi gaya konten kartun "cerita kejadian" di Reels. Tokoh, nama, dan cerita di contoh adalah buatan sendiri, bukan salinan konten siapa pun. Jangan menyalin tokoh/watermark/merek akun lain.

## Cocok untuk · tidak cocok untuk
**Cocok:** cerita kejadian lucu (PDKT, kantor, kos, sekolah), "temen gue…", mitos vs fakta yang dibawakan tokoh, tips dengan contoh kejadian, cerita 20–60 detik dengan 4–8 adegan.
**Tidak cocok:** berita duka/bencana, data rumit penuh angka, mesin yang harus dibongkar (pakai isometrik), peta.

## Susunan file (modular — inilah yang bikin gampang diedit)
```
assets/gaya/kartun-kacang/
  scene.html        kerangka (jangan diedit; hanya font + INCLUDE)
  adegan.js         ← FILE YANG DIEDIT per video: JUDUL · NASKAH · KUNCI · AUDIO · ADEGAN
  lib/alat.js       alat gambar, kamera paralaks, efek (gelembung, tanda, garis kecepatan)
  lib/tokoh.js      TOKOH, POSE, EKSPRESI, figur()
  lib/lokasi.js     LOKASI: gang-malam · kamar · kafe · taman-sore · kelas · atap-senja
  lib/mesin-adegan.js   merakit ADEGAN jadi video (transisi, layar HP, subtitle)
```
`mf.py baru <proyek> --dasar kartun-kacang` menyalin `scene.html` + `adegan.js` ke proyek. Kode `lib/` dipasang otomatis saat `rakit`/`render` lewat `<!--@INCLUDE @gaya/kartun-kacang/lib/...-->`. Jadi memperbaiki tokoh/lokasi di `lib/` otomatis dipakai semua proyek, sedangkan `adegan.js` tiap proyek berdiri sendiri.

## Cara mengedit (permintaan user → bagian yang diubah)
| Permintaan | Ubah di `adegan.js` |
|---|---|
| "ganti lokasi adegan 3 jadi kafe" | `lokasi:'kafe'` pada adegan itu |
| "tambah adegan di taman" | tambah objek di `ADEGAN`, geser `t0/t1` adegan sesudahnya |
| "adegan 2 kelamaan" | kecilkan `t1` adegan itu, geser `t0/t1` semua adegan sesudahnya, geser `t` di `NASKAH` |
| "ganti kalimat" | `teks` di `NASKAH` (waktu kata otomatis diperkirakan) |
| "Reza kurang lebay" | `ekspresi:[[detik,'lemas'],...]` / `pose` di aktor itu |
| "ganti transisi" | `masuk:'whip'\|'zoom'\|'potong'` |
| "tokoh tambah satu" | tambah entri di `aktor` (tokoh: reza fajar dina nisa sasa) |
| "kamera lebih dekat" | `kam:[[detik,x,y,zoom],...]` (zoom 1.8–2 = zoom kejut ke wajah) |
| "lokasi baru" | `LOKASI['nama']={lantai,gambar(c,cam,t){...}}` di `adegan.js`, lalu `lokasi:'nama'` |
| "tokoh baru" | `TOKOH.nama={tipe:'kacang'\|'cewek',badan:[3 warna],kulit:[3 warna],rambut:[3 warna],...}` di `adegan.js` |

Koordinat: layar 1080×1920. `x` aktor = titik kaki; tinggi tokoh ±660 px × `s`. `kam` pusat 540,960 zoom 1 = layar penuh.

## Aturan gaya (wajib)
1. **Satu video = minimal 3 lokasi berbeda** (kecuali user minta satu lokasi). Lokasi berganti mengikuti isi cerita (kamar = pribadi, kafe/kelas = ramai, atap/taman = momen emosional, gang malam = pembuka/tegang). Jangan memakai lokasi yang sama dua adegan berurutan.
2. Tokoh & benda yang disentuh tokoh **bergaris tinta** (`TINTA #1D1B3A` 7–8 px); **latar tanpa garis** (bidang 3 nada + kabut). Cahaya dari kiri-atas.
3. Latar jauh diburamkan dengan `tempelKabur` (di-cache), jangan memakai `kabur()` untuk banyak bentuk: render jadi ±4× lebih lambat.
4. Kamera tidak pernah diam (`kam` minimal 2 kunci per adegan). Satu zoom kejut (zoom ≥1.8 selama 0.3–1.2 dtk) per ±10 dtk saat momen emosional, dengan `getar:[detik]`.
5. Pose/ekspresi berganti tiap 1–2 dtk. Reaksi besar (kaget/lemas/tawa) pakai transisi 0.12–0.2 dtk; reaksi halus 0.3–0.4 dtk.
6. Subtitle: `SCENE.sub` (Poppins 800 64 px, aksen kuning `#FFD23F`, maks 3 kata, y .845). Kata kunci cerita masuk `KUNCI`. Judul pembuka maks 2 baris, hilang sebelum detik 4.
7. Efek lucu secukupnya: gelembung "HAHA" (`efek j:'haha'`), tanda "!" (`j:'tanda'`), bintang. Jangan lebih dari 3 efek per adegan.
8. Adegan layar HP (`mode:'hp'`) dipakai untuk chat/DM: kotak ketik mengetik-menghapus-mengetik lagi, lalu balon chat muncul. Subtitle tetap di bawah.

## Palet bawaan (ganti ≥3 dari: palet, lokasi, tokoh, font tiap video agar tidak kembar)
Tinta `#1D1B3A` · aksen kuning `#FFD23F` · ungu chat `#7A5CFF`. Tiap lokasi punya palet sendiri di `lib/lokasi.js` (gang malam: navy/ungu + krem; kamar: peach + biru; kafe: kayu hangat; taman sore: oranye + ungu; kelas: mint; atap senja: magenta + oranye).

## Kerangka cerita 25–45 dtk
| Adegan | Lokasi | Isi |
|---|---|---|
| 1 Hook (0–5 dtk) | gang-malam / lokasi paling "kena" | tokoh utama + judul 2 baris + kalimat pengait |
| 2 Aksi (5–9) | `mode:'hp'` atau lokasi kedua | tindakan yang memicu masalah |
| 3 Reaksi (9–14) | lokasi pribadi (kamar) | tokoh lain bereaksi, zoom kejut + "!" |
| 4 Dampak (14–19) | lokasi ramai (kafe/kelas) | orang banyak ikut, "HAHA" |
| 5 Akibat + penutup (19–25+) | lokasi emosional (taman/atap) | tokoh utama lemas, 1 kalimat dialog, pertanyaan ke penonton |

## Suara
Sama seperti gaya lain (`references/suara-elevenlabs.md`): satu klip per kalimat, simpan di `assets/audio/`, isi `AUDIO` di `adegan.js`, jalankan `mf.py kata <proyek>`; `kata.js` menggantikan waktu perkiraan dan mulut tokoh (kolom `s` = id tokoh) ikut suara. Dialog tokoh = beri `s:'reza'` di baris NASKAH-nya dan suara yang berbeda dari narator.

## Gambar uji adegan 1
`mf.py potret <proyek> --t 0.5,2.4,4.6` → pastikan: tokoh utuh (tidak terpotong di tepi tanpa alasan), judul tidak menutupi wajah, subtitle tidak menutupi wajah, latar terbaca, `error halaman: tidak ada`. Potret juga detik-detik transisi (`t1 - 0.2` tiap adegan) dan detik zoom kejut.

## Jebakan yang sudah terjadi → perbaikannya
- **Render ±2 dtk/frame** karena `kabur()` dipakai di banyak bentuk → pakai `tempelKabur` (latar di-cache).
- **Mulut tertawa keluar dari wajah** → mulut `tawa` dibatasi ±40 px di bawah garis mulut.
- **Subtitle menimpa kaki tokoh** → `sub.y` .845 dan `lantai` ≤ 1520.
- **Ponsel close-up tertutup subtitle** → ponsel digeser ke atas (`H/2-124`) dan diskalakan .98.
- **Tokoh terpotong di kafe** → zoom awal ≤ 1.12 untuk 3 tokoh berjajar; jarak antar-tokoh ≥ 300 px.
- **`lokasi tidak dikenal`** → nama harus persis salah satu: gang-malam, kamar, kafe, taman-sore, kelas, atap-senja (atau yang kamu tambah).

## Revisi cepat
- "Kurang lebay" → ekspresi `lemas`/`kaget`/`tawa`, tambah `getar` + zoom kejut, tambah efek "!" atau "HAHA".
- "Terlalu ramai" → kurangi aktor, `efek` maks 2, zoom 1.2.
- "Latar membosankan" → ganti `lokasi`, atau tambah satu lokasi baru, dan tambah gerak kamera (`kam` 3 kunci).
- "Tokoh kaku" → tambah kunci `pose` tiap 1–1.5 dtk dan `jalan:{a,b,x2}` untuk perpindahan.
