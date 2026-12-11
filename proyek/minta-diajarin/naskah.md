# LO MUJI 10 KALI DIA BILANG MAKASIH 10 KALI

Pilar: PDKT lewat IG · Gaya: `kartun-bust` · **Durasi final terukur 58,24 dtk** · CTA: simpan

Sumber ide: `pdkt_rebel` — "Berhenti muji, mulai minta diajarin"

## 1. COVER (thumbnail, BUKAN VO)

```
LO MUJI 10 KALI
        MAKASIH
habis itu obrolan mati
```

Teks thumbnail 3 lapis ada di `brief.json` blok `cover` dan digambar di `cover.jpg`
(bukan bagian dari VO). Kata **MAKASIH** dibesarkan/diwarnai.

- baris atas: LO MUJI 10 KALI
- kata besar: **MAKASIH** (pink)
- baris bawah: habis itu obrolan mati
- Latar: kamar malam gelap, cowok rebahan pegang HP, layar nerangi wajah
- Watermark thumbnail: nagabook.id y 1380

Kartu hook di dalam video (adegan 1) memakai SATU kalimat utuh mengalir:
`LO MUJI 10 KALI DIA BILANG MAKASIH 10 KALI` — 2 baris, kartu 574×135 di x 253–827,
y 246–389 (di dalam zona aman, tidak menimpa rambut).
VO detik 0–6 TIDAK mengulang hook: kalimatnya beda ("Lo udah hafal semua pujian...").

## 2. NASKAH FINAL — 8 beat

| # | Fungsi | Detik (terukur) | Lokasi | Tokoh | VO |
|---|---|---|---|---|---|
| 1 | HOOK | 0,000–6,208 | kamar-malam | raka | [penasaran] Lo udah hafal semua pujian yang pernah lo kirim. [penasaran] Dan lo masih bingung kenapa dia nggak pernah nanya balik. |
| 2 | GEJALA | 6,208–19,761 | kamar-siang | raka | [kesal] Lo bilang dia cantik. [kesal] Dibales makasih. [kesal] Lo bilang suaranya enak didengar. [kesal] Dibales makasih. [kesal] Lo bilang dia beda dari yang lain. [kesal] Dibales makasih. [tegas] Habis itu garing. |
| 3 | JANJI | 19,761–24,067 | kafe | sinta | [yakin] Ada satu kalimat yang bikin dia inget lo lama. [yakin] Dan itu bukan pujian. |
| 4 | ALAT | 24,067–32,578 | pantry | raka | [tenang] Cek dulu dia jago apa. [tenang] Masak, foto, main gitar. [ramah] Terus kirim gini. [ramah] Punyaku selalu lembek, rahasianya apa sih? |
| 5 | CARA BACA | 32,578–43,545 | kamar-malam | dimas | [tegas] Perhatiin tiga hal. [tegas] Dia jelasin panjang? [hangat] Dia seneng diajarin. [tegas] Dia bales singkat? [tegas] Dia sopan, bukan tertarik. [tegas] Dia nggak bales? [tegas] Jangan kirim lagi. |
| 6 | LARANGAN | 43,545–50,881 | taman-sore | bima | [tegas] Dan ini yang paling penting. [tegas] Jangan pura-pura bodoh soal hal yang udah lo bisa. [tegas] Dia bakal tahu, dan lo kelihatan ngejar pujian. |
| 7 | INSIGHT | 50,881–54,429 | atap-senja | arya | [hangat] Orang lebih inget murid yang dia ajarin, daripada fans yang muji dia. |
| 8 | CTA | 54,429–58,242 | pink (layar) | raka | [ramah] Simpen kalimat tadi. [ramah] Buat dia yang jago sesuatu. |

Transisi di brief: fade/slide/cut. Mesin hanya punya `zoom`/`whip`/`potong` —
fade→`zoom`, slide→`whip`, cut→`potong`.

## 3. VO

- Voice **Alqis** `XotCjwyXKZut9iYp5lQ8` · model **eleven_v3**
- Intonasi = **audio tag Bahasa Indonesia, SATU tag per kalimat di AWAL kalimat**
- **`voice_settings` TIDAK dikirim** (aturan owner)
- Verifikasi: 8/8 klip ditranskrip ulang (faster-whisper small, `id`) → **0 tag dibacakan**
- Klip dipotong sunyi ekornya ke `character_end_times_seconds[-1] + 0,12`, lalu `atempo=1.155`
  (mentah 66,99 dtk → 58,24 dtk). `tempo:1.155` ditulis di tiap entri `AUDIO.vo`;
  waktu di `kata.js` sudah dibagi tempo itu.

## 4. ZONA AMAN (diukur dari potret 1080×1920, bukan ditebak)

```
bust y=820 s=0.88  -> puncak kepala y≈250-300 · badan berakhir y≤1642 (terukur)
subtitle y 1770 (.9219) · watermark y 1870 (.9740)
kartu: pita ATAS y 130-270  atau  pita DADA y 1150-1560   (y 300-1100 = wajah, dilarang)
```

Pengukuran `ukur.py` pada 12 potret: kelompok terang badan berakhir di y 1591–1719,
kelompok subtitle di y 1746–1801, watermark y 1875–1896. Tidak ada tumpang-tindih.

## 5. Catatan teknis

- `pantry` belum ada di `lib/lokasi.js` → ditambahkan **di `adegan.js` proyek ini**
  (aturan skill: "LOKASI BARU: tambah entri di adegan.js"), bukan di kode bersama.
- `bima` & `arya` belum ada di `TOKOHB` (lib/bust.js hanya punya raka/sinta/dimas/nadia)
  → ditambahkan di `adegan.js` proyek ini.
- Alasan: push hanya menyentuh `proyek/**` sehingga workflow tidak merender ulang
  semua proyek lain.
- Render: `-pix_fmt yuv420p` + `scale=out_range=tv:out_color_matrix=bt709` (sudah ada di `mf.py`).
  Hasil wajib `pix_fmt=yuv420p`, bukan `yuvj420p`.

## 6. CAPTION

Ada di `caption.txt` (dari sosmed).
