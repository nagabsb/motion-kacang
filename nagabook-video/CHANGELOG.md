# Riwayat perubahan — skill Motion Format

## 3.0.0 · Desember 2026

**Baru**
- 13 gaya (dulu 7). Resep + contoh adegan baru: Diorama Isometrik 3D (`diorama-isometrik`), Dunia Blok 3D
  Sinematik (`blok-3d`), Dunia Blok Pixel 8-bit (`blok-pixel`), Clay 3D Lembut (`clay-3d`), Wayang Kulit
  (`wayang`), Boneka Kertas (`boneka-kertas`), Kolase Kertas Malam (`kertas-malam`), Jurnalisme Visual
  (`jurnalisme-visual`).
- `references/contoh-video.md`: daftar video contoh (link YouTube) untuk semua 13 gaya.
- Nama gaya sama dengan Library Gaya di kelas.
- Peta Relief Sinematik diperbarui (medan, garis pantai, tempo).
- `mf.py suara vo|sfx|daftar`: suara lewat API key ElevenLabs yang diberikan user (untuk AI tanpa plugin
  ElevenLabs). Key dibaca dari variabel lingkungan / `~/.config/elevenlabs/api_key`, tidak pernah ditulis ke proyek.

**Dihapus**
- Gaya Promo Produk & Iklan (resep dan contoh adegan `promo-produk`). Skill ini khusus video penjelasan,
  edukasi, dan intro.

**Diubah**
- Panduan suara: empat jalur (plugin · API key · rekam sendiri · tanpa suara); ElevenLabs hanya untuk suara.
- Gambar uji wajib potret asli dari `mf.py potret`; bila Chrome gagal di sandbox, minta izin, jangan membuat
  gambar pengganti.
- Bahasa skill netral aplikasi (Claude, ChatGPT/Codex, Gemini/Antigravity), petunjuk Windows.
- Resep Isometrik Dibongkar: bagian yang disebut naskah wajib tampil sebagai benda nyata; objek tidak terpotong.
- `mf.py kata` memakai waktu per huruf dari ElevenLabs (`<vo>.json`) bila ada, menolak .json yang tidak cocok
  dengan mp3, dan mendukung `tempo:` untuk VO yang dipercepat. Perkiraan bicara jadi ±1,9 kata/detik.
- `mf.py render`: cek ruang disk, `--crf`, musik tidak terpotong setelah VO selesai, `music.fadein`, menolak video yang
  framenya kurang (render terpotong), pesan jelas bila scene.html salah ketik.
- Subtitle: `kata.js` dari suara asli selalu menang atas contoh `SCENE.kata` di scene. Subtitle yang digeser ke samping tetap di dalam zona aman.
- `mf.py potret --nama b`: lembar cek baru (`lembar-b.jpg`) tanpa menimpa yang lama.

## 2.0.1 · November 2026

Bisa dipakai penuh dari HP (aplikasi Claude / claude.ai, tanpa laptop).

- Deskripsi skill dipendekkan (di bawah 1.024 karakter) supaya lolos upload di menu Skills claude.ai.
- GSAP 3.12.5 dan three.js r128 ikut di `assets/vendor/`; `mf.py rakit` memakai salinan lokal,
  jadi render tetap jalan di komputer yang tidak boleh mengakses CDN.
- Render lebih andal mengenali objek video di halaman.

## 2.0.0 · November 2026

Ditulis ulang dari nol dengan alur kerja dan gaya Motion Format.

**Baru**
- Alur 8 langkah: brief → gaya → gambar uji adegan 1 → naskah → suara → semua adegan → revisi → render.
- Gaya yang disebut user langsung dipakai; bila belum disebut, 3 pilihan gaya + rekomendasi.
- 7 resep gaya (`references/gaya/`) + contoh adegan yang langsung jalan (`assets/gaya/`):
  Isometrik Dibongkar, Sejarah 3D Sinematik, Tubuh Manusia Anime, Dunia 2D Bertekstur, Kartun Cel
  Cerah, Peta Relief Sinematik, Promo Produk & Iklan.
- `references/racik-gaya.md`: meracik gaya sendiri dari contoh gambar/video atau dari brand.
- Mesin adegan baru (`assets/mesin/core.html`): subtitle per kata, label penunjuk, zona aman,
  rasio 9:16 / 16:9 / 1:1 / 4:5 dari satu baris.
- `scripts/mf.py`: `baru`, `rakit`, `potret` (+ lembar cek & error JS), `kata` (waktu subtitle dari
  suara), `cadangan` / `riwayat` / `pulihkan`, `render` (MP4 bersuara, loudness ±-15 LUFS).
- Bawaan 9:16 + subtitle.

**Diubah**
- Suara dibuat setelah gambar uji & naskah disetujui (sebelumnya sebelum animasi).
- Panduan suara ElevenLabs diperbarui (model v4, efek suara di jeda VO, `teks` per klip).

**Dihapus**
- Seluruh isi lama yang bukan buatan Motion Format: starter explainer lama, katalog konsep opener,
  bridge After Effects, skrip `snap.mjs` / `export-frames.mjs` (butuh Node).
- Sebutan paket lama (Paket Gaya / paket Kreator).

## 1.0.0 · 28 September 2026

Rilis pertama.

## 3.1.0-kacang (kustom, 2026-12-10)
- Gaya baru **Kartun Kacang Multi-Lokasi** (`kartun-kacang`): tokoh kacang, 6 lokasi bawaan yang berganti per adegan, transisi whip/zoom, adegan layar HP, subtitle per kata kuning. Modular: yang diedit per video hanya `adegan.js`.
- `mf.py`: dukungan `<!--@INCLUDE ...-->` di `scene.html` (file proyek atau `@gaya/...`), dan `MF_NO_SANDBOX=1` untuk Chrome di GitHub Actions/Docker.
- `.github/workflows/render.yml`: render MP4 otomatis di GitHub.

## 3.2.0-nagabook (kustom, 2026-12-10)
- Folder skill diganti nama `nagabook-video`; SKILL.md dipadatkan untuk agen (alur asli ada di `references/alur-lengkap.md`).
- Gaya baru **Kartun Bust Multi-Lokasi** (`kartun-bust`): tokoh close-up bergaris putih, kartu DM/story/grid/chat/ebook, plakat, layar warna penuh, diagram tangga, watermark `nagabook.id`.
- Lokasi baru: kamar-malam, kamar-siang, kamar-cewek. Engine: daftar `MODE` (hp, bust, tangga) agar gaya baru bisa ditambah tanpa mengubah mesin.
- Font Poppins dibundel (`assets/fonts`, OFL) → render tanpa internet. `mf.py` otomatis `--no-sandbox` saat root. `scripts/setup-vps.sh`, `references/vps-hermes.md`.
