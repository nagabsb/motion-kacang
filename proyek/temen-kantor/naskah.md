# LO SUKA TEMEN KANTOR

Brand: nagabook · pilar: Temen kantor · gaya: kartun-bust · CTA: simpan
Target 58 dtk · hasil **58.25 dtk** · VO ElevenLabs voice **Alqis** (`XotCjwyXKZut9iYp5lQ8`) · model **eleven_v3**

Intonasi lewat **AUDIO TAG di dalam field text**, bukan `voice_settings` (aturan owner).
`voice_settings` TIDAK dikirim. Tag tidak ikut ke subtitle — teks subtitle bersih.
Satu tag Bahasa Indonesia per kalimat di awal kalimat.

## HOOK = JUDUL = SATU KALIMAT UTUH

> **"Lo suka temen kantor, tapi lo nggak berani chat."**

Diucapkan apa adanya di kalimat pertama VO, dan tampil di layar sebagai **satu blok teks**
(dibungkus mesin jadi 2 baris sesuai lebar, bukan 3 baris desain terpisah).
Koreksi operator: hook tidak boleh dipisah jadi tiga baris.

## Beat

| # | Beat | Detik | Lokasi | Adegan (yang terlihat) | Kalimat VO |
|---|---|---|---|---|---|
| 1 | HOOK | 0.00–3.53 | kamar-malam | cowok rebahan pegang HP; kartu putih satu kalimat hook di pita atas; plakat "SUKA" | Lo suka temen kantor, tapi lo nggak berani chat. |
| 2 | GEJALA | 3.53–14.41 | kamar-siang | close-up; chip "tiap hari buka chat" / "tiap hari tutup lagi" / "hafal jadwal istirahatnya" / "tahu dia suka kopi apa"; plakat "cuma soal deadline" | Tiap hari lo buka chat-nya. Tiap hari lo tutup lagi. Lo hafal jadwal istirahatnya. Lo tahu dia suka kopi apa. Tapi obrolan lo cuma soal deadline. |
| 3 | JANJI | 14.41–19.05 | kafe | chip "tanpa kelihatan nembak"; plakat biru "satu kalimat" | Ini cara buka obrolan tanpa kelihatan nembak. Cuma butuh satu kalimat. |
| 4 | ALAT | 19.05–24.24 | kamar-malam | layar HP; kartu DM berisi kalimat yang harus dikirim | Kirim gini. Lo masih di kantor? Gue mau turun bentar, mau nitip beli kopi nggak? |
| 5 | CARA BACA | 24.24–38.88 | taman-sore | plakat "tiga hal"; tiga chip hasil baca berurutan | Perhatiin tiga hal. Dia bilang mau? Dia nyari alasan buat ketemu. Dia bilang nggak usah tapi makasih? Dia sopan, bukan tertarik. Dia diem aja? Lo udah dapat jawaban tanpa harus nanya. |
| 6 | LARANGAN | 38.88–48.88 | atap-senja | plakat "jangan langsung" / "bilang suka"; chip "kantor: ketemu dia tiap hari" | Dan ini yang paling penting. Jangan langsung bilang suka. Kantor itu tempat lo ketemu dia tiap hari. Kalau lo salah langkah, lo yang susah sendiri. |
| 7 | INSIGHT | 48.88–54.56 | kelas | dua plakat pembanding | Yang bikin orang nyaman bukan lo berani nembak. Tapi lo bikin obrolan biasa jadi nggak canggung. |
| 8 | CTA | 54.56–58.25 | layar pink | plakat biru "simpan"; chip "buat besok pagi di kantor"; watermark | Simpen kalimat tadi. Buat besok pagi di kantor. |

## Tag per klip

| Klip | Tag (satu per kalimat) | Durasi final |
|---|---|---|
| vo-01 | `[penasaran]` | 3.32 dtk |
| vo-02 | `[kesal]` `[kesal]` `[kesal]` `[hangat]` `[kesal]` | 10.76 dtk |
| vo-03 | `[yakin]` `[yakin]` | 4.52 dtk |
| vo-04 | `[tenang]` `[tenang]` `[ramah]` | 5.07 dtk |
| vo-05 | `[tegas]` `[tegas]` `[hangat]` `[tegas]` `[tegas]` `[tegas]` `[hangat]` | 14.52 dtk |
| vo-06 | `[tegas]` ×4 | 9.87 dtk |
| vo-07 | `[hangat]` `[hangat]` | 5.56 dtk |
| vo-08 | `[ramah]` `[ramah]` | 3.08 dtk |

Verifikasi tag: transkrip ulang faster-whisper (small, language=id) per klip
→ **0 tag dibacakan** dari 8 klip.

## Zona aman (diukur, bukan ditebak)

```
bust y=820 s=0.90  → puncak kepala y≈303 · badan berakhir y≈1635
kartu              → pita atas y 160–270 ATAU pita dada y 1150–1520
subtitle           → y 1770 (SUB_OPSI.y=.9219, 48px, maks 3 kata)
watermark          → y 1870 (WM_Y=.9740)
```

## Catatan produksi

- 7 lokasi berbeda, tidak ada dua adegan berurutan di lokasi sama.
- Waktu di `adegan.js` DIBANGKITKAN dari durasi klip VO terukur (`timing.py`),
  bukan diketik manual. Lead 0.15 dtk sebelum kalimat pertama, tail 0.55 dtk.
- `kata.js` dibuat dari alignment ElevenLabs; token tag audio dibuang supaya tidak jadi subtitle.
- Total 58.25 dtk — masuk syarat Shorts (< 3 menit) dan target 58 dtk tanpa perlu atempo.
