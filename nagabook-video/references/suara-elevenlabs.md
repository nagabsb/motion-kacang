# Suara lewat ElevenLabs — voiceover per adegan, efek suara, subtitle

Dibaca setiap kali video memakai suara. Tujuannya: user cukup ngobrol, lalu suara dibuat,
disimpan, disinkronkan dengan gambar dan subtitle, dan ikut masuk ke MP4.

## 0. Urutan: gambar uji disetujui → naskah → suara → bangun semua

Suara dibuat **setelah** gambar uji adegan 1 disetujui dan naskah disetujui. Dengan begitu,
kalau gaya diganti, kredit ElevenLabs tidak terbuang. Setelah suara ada, panjang tiap adegan
mengikuti panjang klip suaranya.

## 1. Pilih jalur suara (cek sekali di awal)

Ada empat jalur. Pakai yang pertama yang tersedia, sebutkan satu kalimat ke user.

| Jalur | Kapan | Cara |
|---|---|---|
| **A · Plugin/konektor ElevenLabs** (utama) | AI-mu punya plugin/konektor ElevenLabs yang sudah login (mis. Claude, ChatGPT/Codex) | panggil tool-nya; tidak perlu API key |
| **B · API key lewat `mf.py suara`** | tidak ada plugin (mis. Gemini/Antigravity, mode kerja di HP), dan **user sendiri** sudah memberi key atau menyimpannya | lihat di bawah |
| **C · Rekam sendiri** | user mau suaranya sendiri | user menaruh `vo-01.mp3` … di `assets/audio/` |
| **D · Tanpa suara** | tidak ada jalur di atas | teks layar + subtitle membawa cerita; suara bisa ditambah nanti |

**Jalur A.** Cari tool untuk: daftar suara, membuat suara dari teks, membuat efek suara, membaca status hasil
(nama tool berbeda antar aplikasi; pilih dari fungsinya). Belum tersambung → satu kalimat: "Plugin
ElevenLabs belum tersambung. Pasang/login dulu di menu plugin atau konektor aplikasimu, lalu mulai chat baru."
Sambil menunggu, lanjutkan naskah.

**Jalur B.** Jangan pernah *meminta* key. Kalau user memberikannya sendiri, pakai lewat variabel
lingkungan saja, dan **jangan pernah menulis key ke file proyek, naskah, atau log**:
```bash
ELEVENLABS_API_KEY=<key dari user> python3 <skill>/scripts/mf.py suara <proyek> daftar
ELEVENLABS_API_KEY=<key> python3 <skill>/scripts/mf.py suara <proyek> vo "Kalimat adegan satu." --nama vo-01 --suara <voice_id>
ELEVENLABS_API_KEY=<key> python3 <skill>/scripts/mf.py suara <proyek> sfx "soft airy whoosh" --nama sfx-whoosh --dur 0.8
```
Key juga dibaca dari `~/.config/elevenlabs/api_key` bila user menyimpannya di sana. Model bawaan
`eleven_v4_turbo` (hemat ±½ kredit dari v4 biasa; otomatis turun ke `eleven_multilingual_v2` bila ditolak).
Akun gratis tidak bisa memakai suara dari Voice Library lewat API: pilih dari `daftar`. Klip yang sudah ada
tidak ditimpa kecuali `--timpa` (supaya kredit tidak terbuang tanpa sengaja). Kalau jaringan komputer kerja
diblokir ("Forbidden", 401/403 terus), bilang jujur dan tawarkan jalur C/D — jangan berputar mencoba.

**ElevenLabs hanya untuk suara dan efek suara.** Jangan pernah membuat gambar, video, atau musik berbayar
di ElevenLabs tanpa diminta: visual selalu dibuat dengan kode skill ini.

## 2. Naskah (`naskah.md`)

Satu baris tabel = satu adegan = satu klip suara.
```markdown
# Naskah: <judul>
Suara: <nama> (<id>) · model <model> · bahasa Indonesia
| # | Adegan (yang terlihat) | Kalimat VO | ±detik |
|---|---|---|---|
| 1 | kamera turun ke mesin cuci, dinding terbelah | Pernah kepikiran, gimana mesin cuci memeras baju? | 3 |
```
- Kalimat lisan, pendek. Angka ditulis seperti diucapkan ("dua ribu", "lima koma lima").
- Bahasa Indonesia ±1,9 kata/detik, atau ±13 huruf/detik dengan model v4 Turbo (video 25 dtk ≈ 330 huruf
  naskah). Hitung durasi sebelum generate supaya sesuai brief; memotong naskah jauh lebih murah daripada
  generate ulang.
- Perkiraan kredit ≈ jumlah karakter naskah (lewat plugin ±1 kredit/karakter; lewat API key v4 Turbo
  ±0,2–0,5 kredit/karakter; cek di akun).
  Sebutkan ke user sebelum generate.
- Nada: tag emosi model v4 boleh dipakai bila connector mendukung (mis. `[penasaran]`, `[kagum]`,
  `[berbisik]`) — satu tag per kalimat paling banyak.

## 3. Pilih suara (sekali, lalu konsisten)

- Ambil daftar suara; saring berbahasa Indonesia/multibahasa. Tawarkan 2–3 pilihan dengan alasan
  (hangat/ceria/berwibawa, perempuan/laki-laki) + satu rekomendasi sesuai nuansa.
- Pakai model terbaru yang tersedia (keluarga v4 bila ada; kalau tidak, multibahasa terbaru).
- Catat nama + id + model di kepala `naskah.md`. Seri = suara sama.

## 4. Hemat kredit

1. **1 variasi per generate.** Bawaan tool bisa 4 variasi = 4× kredit. Set ke 1.
2. **Adegan 1 dulu** sebagai tes. Minta user mendengar. Baru sisanya.
3. Hasil masih diproses → baca status, **jangan** generate ulang.
4. Revisi naskah → generate ulang klip yang berubah saja.
5. Jeda diatur lewat `at` di `SCENE.audio`, bukan generate ulang.

## 5. Menyimpan berkas

Semua audio harus jadi berkas di `<proyek>/assets/audio/`: `vo-01.mp3`, `vo-02.mp3`, …,
`sfx-<nama>.mp3`, `musik.mp3`.

Jalur B (`mf.py suara`) langsung menyimpan ke `assets/audio/<nama>.mp3`. Jalur A yang sudah teruji:
1. Generate → dapat `flow_id` + `session_ids`; proses berjalan di latar.
2. Baca status run sampai selesai → hasil memuat `media[].url` (link MP3, **kedaluwarsa ±2 jam**)
   dan durasi.
3. Unduh segera: `curl -sSL -o assets/audio/vo-01.mp3 "<url>"`, lalu `file assets/audio/vo-01.mp3`
   harus "Audio file".
4. Semua klip satu video dalam satu flow supaya rapi di akun user.

Versi connector berbeda: tool memberi berkas → salin ke `assets/audio/` dengan nama baku;
memberi URL → unduh; hanya pemutar di chat tanpa berkas/URL → minta user mengunduh tiap hasil dan
menaruhnya dengan nama yang kamu sebutkan persis. Tunggu sampai berkasnya ada.

## 6. Menyusun waktu

Durasi klip menentukan timeline:
```
mulai_1 = 0.4
mulai_(n+1) = mulai_n + durasi_n + 0.35     (0,3–0,8 dtk; lebih lama saat ganti babak)
dur = mulai_terakhir + durasi_terakhir + 1.5
```
Ukur durasi: `ffprobe -v error -show_entries format=duration -of csv=p=0 assets/audio/vo-01.mp3`.

Isi `SCENE.audio` — **`teks` wajib** (dipakai subtitle):
```js
audio: {
  vo:  [{src: 'assets/audio/vo-01.mp3', at: 0.4, teks: 'Pernah kepikiran, gimana mesin cuci memeras baju?'},
        {src: 'assets/audio/vo-02.mp3', at: 3.6, teks: '...'}],
  sfx: [{src: 'assets/audio/sfx-whoosh.mp3', at: 3.3, vol: .4}],
  music: {src: 'assets/audio/musik.mp3', vol: .12}   // atau null
}
```
Lalu `mf.py kata <proyek>` → `kata.js`. Bila di samping klip ada `<klip>.json` berisi waktu per huruf dari
ElevenLabs (otomatis dibuat `mf.py suara`; lewat plugin, simpan bila tool-nya memberi "timestamps/alignment"),
waktu kata diambil dari situ dan tepat. Tanpa itu, waktu diperkirakan dari durasi & jeda suara (±0,15 dtk;
bisa meleset ±1 dtk di tengah klip panjang → pecah VO per adegan). `kata.js` selalu menang atas contoh
`SCENE.kata` di scene. VO kepanjangan? Percepat sedikit dengan ffmpeg (`-af atempo=1.08`, maks ±1,1 supaya
suara tetap wajar; simpan aslinya), lalu tulis `tempo: 1.08` di entri VO itu supaya waktu kata ikut menyesuaikan. Turunkan waktu adegan dari kata kunci (`T('mesin')`, lihat `mesin.md`). Bila subtitle
terasa mendahului/terlambat di satu tempat, koreksi angka di `kata.js` langsung.

## 7. Efek suara & musik

- **Satu bunyi per momen, dan jarang.** 3–7 efek per video 30–45 detik: benda besar muncul,
  transisi besar, angka kunci, penutup. Bukan di setiap gerak; tidak ada efek beruntun cepat.
- **Efek di jeda suara**, bukan menimpa kata. Cari jeda:
  `ffmpeg -i assets/audio/vo-02.mp3 -af silencedetect=n=-35dB:d=0.25 -f null -` (detik file +
  `at` klip = detik layar).
- Prompt efek dalam bahasa Inggris, pendek + durasi: "soft airy whoosh, 0.6 seconds",
  "deep mechanical clunk, 0.5 seconds", "gentle bright chime, 1 second".
- Volume: VO 1 · efek .3–.5 · musik .10–.15. Satu efek boleh dipakai berkali-kali.
- Musik hanya bila user mau atau gaya memintanya; pilih yang tenang di bawah suara.

## 8. Render & cek

`mf.py render <proyek> --sampai 8` → user mendengar: suara pas dengan gambar? efek tidak menutup
kata? → `mf.py render <proyek>`. Loudness dinormalkan otomatis ke ±-15 LUFS (standar Reels/YouTube).

## 9. Checklist suara

- [ ] Gambar uji & naskah sudah disetujui sebelum generate
- [ ] Perkiraan kredit disebut; 1 variasi per generate; adegan 1 dites dulu
- [ ] Suara/id/model tercatat di `naskah.md`
- [ ] Berkas di `assets/audio/` dengan nama baku, durasi diukur
- [ ] `SCENE.audio.vo` punya `teks`; `kata.js` dibuat; subtitle pas
- [ ] Efek jarang, di jeda, tidak menutupi kata
