# SETIAP HARI LO DUDUK 3 METER DARI DIA

Brand: nagabook · pilar: Temen kantor · gaya: kartun-bust · CTA: simpan
Target 56 dtk · hasil **57.15 dtk** · VO ElevenLabs voice **Alqis** (`XotCjwyXKZut9iYp5lQ8`) · model **eleven_v3**

Intonasi lewat **AUDIO TAG di dalam field text**, bukan `voice_settings` (aturan owner).
`voice_settings` TIDAK dikirim. Tag tidak ikut ke subtitle — teks subtitle bersih.
Satu tag Bahasa Indonesia per kalimat di awal kalimat.

## HOOK ≠ VO

- **Cover/thumbnail**: satu kalimat utuh "SETIAP HARI LO DUDUK 3 METER DARI DIA TAPI NGOMONG CUMA SOAL KERJAAN",
  dibungkus mesin jadi **2 baris** (bukan 3 baris desain), "3 METER" diwarnai pink.
- **VO detik 0–5**: kalimat BEDA, tidak mengulang hook — "Delapan bulan satu tim. Yang lo tau dari dia cuma jam deadline-nya."

## Beat

| # | Beat | Detik | Lokasi | Adegan (yang terlihat) | Kalimat VO |
|---|---|---|---|---|---|
| 1 | HOOK | 0.00–6.00 | kamar-malam | cowok rebahan pegang HP; kartu hook satu kalimat di pita atas; plakat "3 METER"; chip "ngomongnya soal kerjaan" | Delapan bulan satu tim. Yang lo tau dari dia cuma jam deadline-nya. |
| 2 | GEJALA | 6.00–15.16 | kamar-siang | close-up, HP di tangan; chip "hafal pesanan kopinya" / "tau dia males meeting pagi" / "pulang paling akhir"; plakat "udah kirim file-nya belum?" | Lo hafal dia pesan kopi apa. Lo tau dia paling males meeting pagi. Lo ngeh dia sering pulang paling akhir. Tapi tiap buka chat, lo ngetik udah kirim file-nya belum. |
| 3 | JANJI | 15.16–20.10 | kafe | dua gelas kopi; chip "nggak harus pintar"; plakat biru "bukan soal kerjaan" | Obrolan pertama nggak harus pintar. Cuma butuh satu kalimat yang bukan soal kerjaan. |
| 4 | ALAT | 20.10–25.47 | kamar-malam | layar HP; kartu DM berisi kalimat yang harus dikirim | Kirim gini. Lo masih di kantor? Gue mau ke pantry, mau sekalian gue ambilin kopi? |
| 5 | CARA BACA | 25.47–38.27 | taman-sore | plakat "baca balasannya"; tiga chip hasil baca berurutan; plakat "lo udah dapat jawabannya" | Baca balasannya. Dia bilang mau, dan nyebut pesanannya? Dia mau lanjut. Dia bilang nggak usah makasih? Dia sopan, bukan nolak. Dia diem aja sampai sore? Berarti lo udah dapat jawabannya. |
| 6 | LARANGAN | 38.27–46.70 | atap-senja | cowok duduk di tepi atap; plakat "jangan pindah" / "ke chat pribadi"; chip "kantor: ketemu dia tiap hari" | Jangan langsung pindah ke chat pribadi di hari pertama. Kantor itu tempat lo ketemu dia tiap hari, kalau lo terlalu cepat lo yang susah sendiri. |
| 7 | INSIGHT | 46.70–53.41 | kelas | close-up, mata lihat jauh; dua plakat pembanding | Yang bikin dia inget lo bukan kalimat gombal. Tapi lo jadi satu-satunya orang yang ngobrolin hal lain di kantor itu. |
| 8 | CTA | 53.41–57.15 | layar pink | plakat biru "simpan"; chip "pakai besok jam istirahat"; watermark | Simpen kalimat tadi. Pakai besok pas jam istirahat. |

## Tag per klip

| Klip | Tag (satu per kalimat) | Durasi final |
|---|---|---|
| vo-01 | `[penasaran]` `[kesal]` | 5.80 dtk |
| vo-02 | `[kesal]` `[kesal]` `[kesal]` `[tegas]` | 9.06 dtk |
| vo-03 | `[yakin]` `[yakin]` | 4.83 dtk |
| vo-04 | `[tenang]` `[tenang]` `[ramah]` | 5.28 dtk |
| vo-05 | `[tegas]` `[tegas]` `[hangat]` `[tegas]` `[tegas]` `[tegas]` `[hangat]` | 12.70 dtk |
| vo-06 | `[tegas]` `[tegas]` | 8.33 dtk |
| vo-07 | `[hangat]` `[hangat]` | 6.61 dtk |
| vo-08 | `[ramah]` `[ramah]` | 3.24 dtk |

Verifikasi tag: transkrip ulang faster-whisper (small, language=id) per klip
→ **0 tag dibacakan dari 8 klip**.

## Zona aman (diukur dari potret 1080x1920, bukan ditebak)

```
bust y=820 s=0.90      -> puncak kepala y≈208 · badan berakhir y≈1630–1720
bust hook y=920 s=0.80 -> puncak kepala y≈376 (kartu hook 2 baris y 193–323)
kartu                  -> pita atas y 160–270 ATAU pita dada y 1150–1520
subtitle               -> y 1752–1787 (SUB_OPSI.y=.9219, 48px, maks 3 kata)
watermark              -> y ~1860 (WM_Y=.9740)
```

Cakupan subtitle 95.7% durasi, celah terpanjang 0.72 dtk.

## Catatan produksi

- 7 lokasi berbeda, tidak ada dua adegan berurutan di lokasi sama.
- Waktu di `adegan.js` DIBANGKITKAN dari durasi klip VO terukur (timing_duduk.py + buat_adegan_duduk.py),
  bukan diketik manual. Lead 0.15 dtk, gap 0.10 dtk, tail 0.45 dtk.
- VO sunyi ekornya dipotong lalu dipercepat `atempo=1.10`; tiap waktu di `kata.js` sudah dibagi tempo itu
  dan `tempo:1.1` ditulis di entri `AUDIO.vo` supaya `mf.py kata` tidak menganggap .json basi.
- Klip asli sebelum dipotong disimpan di `assets/audio/_raw/` (tidak di-commit).
