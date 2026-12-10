# Pemasangan & operasional di VPS (agen Hermes)

## Pasang skill
Hermes membaca skill dari `~/.hermes/skills/<nama>/SKILL.md` (format standar agentskills.io, sama dengan skill Claude Code). Salin folder skill ini ke sana, nama folder = `name` di frontmatter:

```bash
mkdir -p ~/.hermes/skills
cp -r nagabook-video ~/.hermes/skills/nagabook-video
bash ~/.hermes/skills/nagabook-video/scripts/setup-vps.sh      # sekali saja
```
Perintah dan lokasi persis bisa berbeda antar versi Hermes; bila `~/.hermes/skills/` tidak dikenal, cek dokumentasi versi yang terpasang (`hermes skills --help`, atau /skills di chat).

## Kebutuhan
Debian/Ubuntu, Python 3.8+, ffmpeg, Chrome/Chromium, RAM ≥ 2 GB (4 GB lebih nyaman), disk bebas ≥ 3 GB per render, 2 vCPU ke atas. Tanpa GPU dan tanpa layar.

## Operasional
- Render ±0,5 detik per frame di laptop biasa; di VPS 2 vCPU kira-kira 1–2× lebih lambat. Video 36 dtk (1.098 frame) ≈ 10–25 menit. Jalankan render di latar belakang (`nohup ... &` atau tool background agen) dan beri tahu user, jangan memblokir percakapan.
- Satu render pada satu waktu per port. Untuk paralel: `MF_PORT=9444 python3 ...`.
- Hasil: `proyek/<nama>/<nama>.mp4` (H.264 + AAC bila ada suara, 1080×1920, 30 fps). Verifikasi dengan `ffprobe` sebelum melapor.
- Font Poppins dibundel di `assets/fonts` (lisensi OFL), jadi render tidak butuh internet. Satu-satunya jaringan yang dipakai: unduhan opsional (ElevenLabs).
- Bersihkan: `rm -rf proyek/*/.potret proyek/*/.riwayat` bila disk menipis. File `.video-sunyi.mp4` sisa render gagal boleh dihapus.

## Render lewat GitHub (alternatif)
Repo berisi `.github/workflows/render.yml`. Agen cukup `git add/commit/push` perubahan di `proyek/<nama>/`; GitHub merender dan menyimpan MP4 di Artifacts. Berguna bila VPS lemah. Repo harus privat (lisensi skill).

## Keamanan
- Lisensi pembeli: jangan push skill ke repo publik atau membagikannya.
- Jangan simpan API key di folder proyek/repo. ElevenLabs: env `ELEVENLABS_API_KEY` atau `~/.config/elevenlabs/api_key`.
- Chrome dijalankan dengan `--no-sandbox` saat root; jalankan hanya untuk halaman buatan skill ini, jangan untuk URL sembarang.
