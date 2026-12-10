# motion-kacang

Skill video **nagabook-video** (dasar Motion Format v3 + gaya **Kartun Bust** dan **Kartun Kacang**, lokasi berganti tiap adegan, watermark `nagabook.id`) untuk agen di VPS, plus render MP4 otomatis di GitHub.

> **Repo ini harus PRIVAT.** `nagabook-video/` memakai Lisensi Pembeli Motion Format (lihat `nagabook-video/LICENSE`):
> untuk pemakaian pribadimu, tidak boleh dibagikan ulang.

## Isi

```
motion-kacang/
  nagabook-video/            skill-nya (SKILL.md, references/, assets/, scripts/mf.py)
    assets/gaya/kartun-bust/     gaya close-up (default): adegan.js (yang kamu edit) · scene.html · lib/bust.js · lib/kartu.js
    assets/gaya/kartun-kacang/   gaya badan penuh + KODE BERSAMA di lib/ (alat · tokoh · lokasi · mesin-adegan)
    assets/fonts/                Poppins (OFL) — render tanpa internet
    scripts/setup-vps.sh         pasang kebutuhan di VPS
  proyek/
    kenalan-ig/             contoh gaya kartun-bust: 36,6 dtk, 8 adegan, 8 lokasi/latar
    salam-titipan/          contoh gaya kartun-kacang: 25,6 dtk, 5 adegan, 4 lokasi + layar HP
  .github/workflows/render.yml   render MP4 di GitHub
```

## Pasang di VPS untuk agen Hermes

```bash
mkdir -p ~/.hermes/skills && cp -r nagabook-video ~/.hermes/skills/
bash ~/.hermes/skills/nagabook-video/scripts/setup-vps.sh   # pasang ffmpeg + Chrome, uji render 2 detik
```
Detail dan catatan operasional: `nagabook-video/references/vps-hermes.md`.

## Pakai di Claude (Claude Code)

Salin folder `nagabook-video` ke `~/.claude/skills/` (di Windows: `C:\Users\<nama>\.claude\skills\`), lalu chat baru:

> bikin video kartun bust: 3 langkah kenalan di IG tanpa canggung, 35 detik, lokasi berganti-ganti

Kalau sudah ada skill lain untuk motion graphic, pakai salah satu saja supaya Claude tidak bingung memilih.

## Edit video (yang sering dilakukan)

Buka `proyek/<nama>/adegan.js`:

| Mau | Ubah |
|---|---|
| ganti lokasi adegan | `lokasi:'kafe'` (gang-malam, kamar, kafe, taman-sore, kelas, atap-senja, kamar-malam, kamar-siang, kamar-cewek) atau `bg:{warna:[...]}` |
| ganti watermark | `const WATERMARK='nagabook.id'` |
| ganti kalimat | `teks` di `NASKAH` |
| ganti ekspresi / pose | `ekspresi:[[detik,'lemas']]`, `pose:[[detik,'tunjuk']]` |
| ganti transisi | `masuk:'whip'` / `'zoom'` / `'potong'` |
| tambah lokasi baru | `LOKASI['nama']={lantai:1500,gambar(c,cam,t){...}}` |

Pratinjau lokal: `python nagabook-video/scripts/mf.py potret proyek/kenalan-ig` → buka `lembar.jpg`.
Atau buka `proyek/kenalan-ig/index.html?debug=1` di Chrome.

Proyek baru: `python nagabook-video/scripts/mf.py baru proyek/nama-baru --dasar kartun-bust`

## Render di GitHub

1. Buat repo **privat** di GitHub, lalu dari folder ini:
   ```powershell
   git init
   git add .
   git commit -m "motion-kacang"
   git branch -M main
   git remote add origin https://github.com/<akunmu>/motion-kacang.git
   git push -u origin main
   ```
2. Setiap push yang mengubah `proyek/<nama>/` merender proyek itu (kalau yang berubah `nagabook-video/` → semua proyek).
3. Hasil: tab **Actions** → klik run terbaru → **Artifacts** → `<nama>-mp4` (disimpan 30 hari).
4. Cek cepat: Actions → **Render video** → **Run workflow** → isi `proyek` = `kenalan-ig`, `sampai` = `8`.

Perkiraan waktu render (hasil uji lokal): ±0,5 detik per frame → video 25 dtk ≈ 6–10 menit, video 36 dtk ≈ 10–15 menit, video 60 dtk ≈ 20–30 menit.
Repo privat di akun gratis dapat 2.000 menit Actions per bulan.

## Suara

Belum ada suara di contoh. Setelah ada rekaman/VO: taruh di `proyek/<nama>/assets/audio/`, isi `AUDIO` di `adegan.js`
(contoh ada di komentar), lalu `python nagabook-video/scripts/mf.py kata proyek/<nama>` supaya subtitle dan mulut tokoh
mengikuti suara. Detail: `nagabook-video/references/suara-elevenlabs.md`.
