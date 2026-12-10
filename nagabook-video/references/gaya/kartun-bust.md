# Gaya: Kartun Bust Multi-Lokasi

> Kartun 2D Reels edukasi/komedi: tokoh **close-up** (kepala besar, badan terpotong layar bawah) dengan **garis putih ala stiker**, latar ruangan datar yang **berganti tiap adegan**, kartu UI mengambang (DM, story, postingan, chat, ebook), plakat miring hitam/kuning/pink/biru, layar pink penuh untuk poin penting, diagram tangga, subtitle per kata dengan kata kunci pink, dan watermark kecil `nagabook.id` di bawah subtitle.

Terinspirasi gaya konten kartun PDKT di Reels. Tokoh (Raka, Sinta, Dimas, Nadia), warna, dan cerita contoh buatan sendiri. Jangan menyalin tokoh/nama akun/watermark kreator lain.

## Cocok · tidak cocok
**Cocok:** tips PDKT/kenalan/hubungan, "urutan langkah", mitos vs fakta ala obrolan, promosi ebook/produk digital (kartu ebook + CTA "komen MAU"), 25–60 dtk, 6–10 adegan.
**Tidak cocok:** berita duka, data rumit penuh angka, aksi yang butuh tokoh badan penuh berjalan (pakai `kartun-kacang`).

## File (modular)
```
assets/gaya/kartun-bust/
  scene.html    kerangka (jangan diedit)
  adegan.js     ← FILE YANG DIEDIT per video (WATERMARK, SUB_OPSI, NASKAH, KUNCI, AUDIO, ADEGAN)
  lib/bust.js   TOKOHB, POSEB, bust() + garis putih, MODE.bust
  lib/kartu.js  latarWarna, plakat, kartu DM/grid/story/chat/ebook/chip, MODE.tangga + mini()
dipakai bersama dari kartun-kacang/lib: alat.js · tokoh.js (EKSPRESI, kunci, bukaMulut) · lokasi.js · mesin-adegan.js
```
`mf.py baru proyek/<nama> --dasar kartun-bust` menyalin `scene.html` + `adegan.js`; `lib/` dipasang otomatis saat rakit/render (`<!--@INCLUDE @gaya/...-->`).

## Mode adegan (`mode:` di tiap adegan)
| mode | isi |
|---|---|
| `bust` | tokoh close-up (1–2 tokoh) di atas `lokasi` atau `bg` warna penuh, plus `kartu` |
| `tangga` | diagram tangga `tangga:{langkah:5,anak:[{tokoh,pos:[[detik,langkah],...],nunjuk}]}` di atas `lokasi` |
| `hp` | layar ponsel penuh (ketik-hapus-ketik, balon chat) — dari gaya kacang |
| (kosong) | dunia badan penuh gaya `kartun-kacang` dengan `aktor` |

## Edit cepat
| Permintaan | Ubah |
|---|---|
| ganti lokasi | `lokasi:'kafe'` (kamar-malam, kamar-siang, kamar-cewek, kafe, kelas, taman-sore, atap-senja, gang-malam, kamar) atau `bg:{warna:[a,b]}` |
| ganti watermark | `const WATERMARK='nagabook.id'` · posisi `WM_Y` |
| ganti warna kata kunci subtitle | `SUB_OPSI.aksen` (default pink `#FF2E93`), kata di `KUNCI` |
| tambah kartu | `kartu:[{j:'dm',x,y,a,b,nama,pesan}, ...]` — j: dm grid story chat ebook chip plakat |
| tokoh ganti baju/rambut | `TOKOHB.nama={tipe:'cowok'\|'cewek', kulit:[3], rambut:[3], baju:[3], garis|klip,...}` di `adegan.js` |
| ekspresi | netral senang tawa lemas kaget jengkel malu sedih pejam |
| pose | hp santai tunjuk lambai tangan2 garuk pipi dada |
| transisi | `masuk:'whip'\|'zoom'\|'potong'` |

## Aturan gaya (wajib)
1. **≥ 3 lokasi/latar berbeda** per video, tidak ada dua adegan berurutan yang sama. Selingi layar pink penuh untuk poin penting/CTA.
2. Tokoh bergaris tinta + garis putih luar; latar tanpa garis. Cahaya kiri-atas.
3. Kamera selalu bergerak (≥ 2 kunci `kam` per adegan, zoom 1.0–1.18).
4. Subtitle maks 4 kata, `y .745`; watermark `WM_Y .795`. Kartu dan plakat di zona atas (y 170–650) agar tidak menutupi wajah; zona aman teks: jangan di 180 px teratas dan 300 px terbawah.
5. Satu kartu/plakat baru per 2–3 detik; maks 2 elemen kartu bersamaan.
6. Judul langkah ("langkah 1") pakai plakat `pink` di y ≈ 170; poin utama pakai plakat `hitam`/`kuning`; CTA pakai `biru`.
7. Dua tokoh bersama: `s .62–.66`, `x` 300 dan 790, tokoh kanan `arah:-1`.
8. Emoji tidak dirender di VPS (tanpa font emoji): jangan pakai emoji di `pesan`/`teks`.

## Kerangka 30–40 dtk
| Adegan | Latar | Isi |
|---|---|---|
| 1 hook 0–5 | kamar-malam | tokoh + kartu DM (masalah) |
| 2 reaksi 5–10 | kamar-cewek | lawan bicara bereaksi + plakat hitam ("ilfeel.") |
| 3 pivot 10–13 | layar pink | "3 langkah" |
| 4–6 langkah | kafe · kelas · tangga/taman | kartu story / grid postingan / tangga + plakat "langkah N" |
| 7 hasil | atap-senja | dua tokoh tertawa + chip |
| 8 CTA 31–36 | layar pink | kartu ebook + plakat biru "komen MAU" |

## Jebakan → perbaikan
- Pesan DM terpotong → tinggi kartu DM dihitung dari jumlah baris; pesan panjang butuh `w` lebih lebar.
- Kartu menutupi dahi/wajah → turunkan `y` kartu atau kecilkan `w/h`.
- Kata kunci tidak berwarna → tulis persis seperti di naskah (huruf kecil, tanpa tanda baca; `MAU.` dan `MAU` keduanya didaftar).
- Tokoh terpotong tidak wajar → `y` jangkar bust 1390–1450; dua tokoh pakai `y:1420`.
