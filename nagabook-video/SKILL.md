---
name: nagabook-video
description: Bikin video kartun/motion graphic 9:16 (Reels, TikTok, Shorts) berbentuk MP4 dari satu topik atau cerita, dengan lokasi yang berganti-ganti tiap adegan, tokoh kartun, kartu UI (DM, story, postingan), subtitle per kata, dan watermark nagabook.id. Dipakai agen di VPS tanpa layar (Chrome headless + ffmpeg). Gunakan setiap kali user minta "bikin video", "video kartun", "Reels/TikTok/Shorts", "motion graphic", "video PDKT", "video cerita", merevisi video yang sudah ada, atau merender MP4, walau tidak menyebut nama skill ini. Semua komunikasi dengan user memakai Bahasa Indonesia santai.
license: Lisensi Pembeli Motion Format (lihat LICENSE) — hanya untuk pemakaian pribadi pemilik, jangan dibagikan ulang
metadata:
  version: "3.2.0-nagabook"
  basis: Motion Format v3.0.0 + gaya kartun-bust & kartun-kacang
---

# nagabook-video — video kartun multi-lokasi lewat agen

Video dibangun sebagai halaman web (canvas + GSAP) lalu dirender frame demi frame jadi MP4 oleh `scripts/mf.py` (Python 3 + Chrome headless + ffmpeg). Tidak butuh layar, tidak butuh GPU.

## Aturan utama
1. Bahasa Indonesia santai, kalimat pendek. Jangan tempel kode ke chat kecuali diminta. Jangan meminta API key; pakai suara hanya bila user menyediakan file audio atau key sendiri.
2. **Watermark selalu `nagabook.id`** (`const WATERMARK='nagabook.id'` di `adegan.js`) kecuali user bilang lain.
3. **Lokasi berganti**: minimal 3 lokasi/latar berbeda per video, tidak ada dua adegan berurutan di lokasi sama. Pilih sesuai isi cerita (kamar = pribadi, kafe/kelas = ramai, atap/taman = emosional, layar pink = poin penting).
4. Jangan menyalin tokoh, nama akun, watermark, atau cerita milik kreator lain dari video contoh. Ambil prinsip gayanya saja.
5. Fakta di layar = fakta di naskah. Jangan mengarang angka, testimoni, atau klaim hasil.
6. Jangan menyatakan video selesai sebelum MP4 benar-benar ada dan durasinya diukur dengan `ffprobe`.

## Alur kerja (6 langkah)
1. **Brief** (tanya maks. 1 kali, isi default bila user bilang "terserah"): topik/cerita, durasi (default 30–40 dtk), gaya (default `kartun-bust`), suara (default tanpa suara + subtitle), watermark (default nagabook.id).
2. **Proyek baru**: `python3 scripts/mf.py baru proyek/<nama> --dasar kartun-bust` (atau `kartun-kacang`). Yang diedit hanya `proyek/<nama>/adegan.js`.
3. **Tulis `adegan.js`**: `NASKAH` (kalimat + detik), `KUNCI` (kata berwarna), lalu `ADEGAN` (lokasi, tokoh, ekspresi, kamera, kartu, transisi). Contoh lengkap ada di file template itu sendiri; baca dulu.
4. **Cek**: `python3 scripts/mf.py potret proyek/<nama> --t 0.8,3,6,...` → harus `error halaman: tidak ada` → lihat `lembar.jpg` dengan alat baca gambar, perbaiki (teks terpotong, kartu menutupi wajah, subtitle menimpa elemen penting).
5. **Render**: `python3 scripts/mf.py render proyek/<nama> --out <nama>.mp4` (±0,5 dtk/frame: video 36 dtk ≈ 10–15 menit; jalankan di latar belakang dan beri tahu user). Untuk cek cepat: `--sampai 8`.
6. **Serahkan**: `ffprobe -v error -count_frames -select_streams v:0 -show_entries format=duration:stream=width,height,r_frame_rate,nb_read_frames -of default=nw=1 <nama>.mp4` → laporkan durasi, jumlah frame, resolusi, dan path file. Kirim `lembar.jpg` bila user mau pratinjau.

Revisi satu kalimat ("adegan 2 kelamaan", "ganti lokasi kafe jadi taman"): `python3 scripts/mf.py cadangan proyek/<nama> "catatan"`, ubah HANYA yang diminta di `adegan.js`, potret bagian itu, render ulang. "Balikin yang tadi" → `mf.py pulihkan proyek/<nama>`.

## Kalau user minta ide / tidak menyebut topik
Baca `references/ide-konten.md` dan `references/ide-terpakai.md`: beri 3 opsi ide yang belum pernah dibuat (topik beda, struktur beda, gaya `kartun-bust` atau `kartun-kacang` bergantian), tunggu pilihan, tulis naskah per adegan (tabel: detik, lokasi, visual, narasi), tunggu setuju, baru render. CTA default: follow. Setelah render, tambahkan baris ke `ide-terpakai.md`.

## Gaya
| id | Cocok untuk |
|---|---|
| `kartun-bust` (default) | cerita/tips PDKT, kenalan, hubungan; tokoh close-up, kartu DM/story/postingan, plakat, layar warna, tangga |
| `kartun-kacang` | cerita kejadian lucu, tokoh badan penuh, adegan layar HP |

Hanya dua gaya yang terpasang (khusus konten PDKT). Jangan menawarkan atau membuat gaya lain (wayang, peta, isometrik, dll); bila user memintanya, jelaskan bahwa instalasi ini khusus PDKT. Resep: `references/gaya/kartun-bust.md`, `references/gaya/kartun-kacang.md` (cara edit, daftar lokasi/tokoh/ekspresi/pose, jebakan).

## Lokasi (pilih di `lokasi:'...'`)
`gang-malam` `kamar` `kafe` `taman-sore` `kelas` `atap-senja` `kamar-malam` `kamar-siang` `kamar-cewek`, atau `bg:{warna:['#FF2E93','#D61C7A']}` untuk layar warna penuh. Lokasi baru: `LOKASI['nama']={lantai,gambar(c,cam,t){...}}` di `adegan.js`.

## Suara (opsional)
Kalau user mengirim rekaman: taruh di `proyek/<nama>/assets/audio/`, isi `AUDIO` di `adegan.js`, jalankan `mf.py kata proyek/<nama>` supaya subtitle dan mulut tokoh mengikuti suara. Bila ada API key ElevenLabs dari user: `references/suara-elevenlabs.md`. Tanpa suara, waktu kata diperkirakan dari naskah.

## Lingkungan VPS
Jalankan `bash scripts/setup-vps.sh` sekali (pasang ffmpeg, Chromium, font, cek hasil). Sebagai root, `mf.py` otomatis memakai `--no-sandbox`. Bila Chrome tidak ditemukan: `export CHROME=/path/ke/chromium`. Bila port 9333 dipakai: `export MF_PORT=9444`. Render lebih dari satu video bersamaan: beri `MF_PORT` berbeda tiap proses.

## Jebakan
- Komentar `//` di tengah ekspresi atau objek satu baris menelan sisa baris; taruh di baris sendiri atau pakai `/* */`.
- Nama `label`, `seg`, `E`, `W`, `H`, `AMAN` dipakai mesin; jangan ditimpa.
- `lokasi tidak dikenal` / `tokoh tidak dikenal` → cek ejaan; pesan error menyebut pilihan yang ada.
- Teks penting di zona aman: jangan di 180 px teratas / 300 px terbawah / 150 px kanan.

## Rujukan
`references/alur-lengkap.md` (alur Motion Format asli, 8 langkah), `references/aturan-video.md`, `references/mesin.md` (perkakas scene), `references/revisi.md`, `references/vps-hermes.md` (pemasangan & operasional di VPS), `references/ide-konten.md` + `references/ide-terpakai.md` (mencari ide baru).
