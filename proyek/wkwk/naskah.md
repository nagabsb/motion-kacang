# DIBALES WKWK 12 KALI

Brand: nagabook · pilar: PDKT lewat IG · gaya: kartun-bust · CTA: simpan
Target 58 dtk · hasil **60.29 dtk** · VO ElevenLabs voice **Alqis** (`XotCjwyXKZut9iYp5lQ8`) · model **eleven_v3**

Intonasi lewat **AUDIO TAG di dalam field text**, bukan `voice_settings` (aturan owner).
`voice_settings` TIDAK dipakai. Tag tidak ikut ke subtitle — teks subtitle bersih.
Satu tag Bahasa Indonesia per kalimat di awal kalimat.

## Beat

| # | Beat | Detik | Lokasi | Adegan (yang terlihat) | Kalimat VO |
|---|---|---|---|---|---|
| 1 | HOOK | 0.00–8.13 | kamar-malam | cowok rebahan pegang HP, chip "lo ngetik 3 paragraf" / "dia bales: wkwk", plakat "WKWK", chip "dibaca 5 kali" | Lo ngetik tiga paragraf. Dia bales dua huruf. WKWK. Terus lo baca ulang lima kali nyari artinya. |
| 2 | GEJALA | 8.13–17.92 | kamar-siang | close-up, chip "lo tungguin seminggu" / "lo tanya pendapat" / "voice note 40 detik", plakat "dibales wkwk" | Pasti lo pernah ngalamin. Lo cerita hal yang lo tungguin seminggu. Lo tanya pendapat. Lo kirim voice note empat puluh detik. Dibales WKWK. |
| 3 | JANJI | 17.92–23.24 | kafe | dua kursi kosong, chip "masih hidup?" / "udah selesai?", plakat "satu kalimat" | Ini cara ngetes obrolan lo masih hidup atau udah selesai. Cuma butuh satu kalimat. |
| 4 | ALAT | 23.24–29.74 | kamar-cewek | layar HP, tiga chip draft kalimat, plakat "terus diem" | Kirim gini. Kayaknya lo lagi sibuk. Nanti gue kabarin kalau udah senggang. Terus lo diem. |
| 5 | CARA BACA | 29.74–40.28 | taman-sore | plakat "tiga hal", tiga chip hasil baca | Perhatiin tiga hal. Dia bales panjang? Obrolan masih ada. Dia cuma kasih emoji? Selesai. Dia nanya balik? Berarti lo masih dianggap. |
| 6 | LARANGAN | 40.28–48.19 | atap-senja | cowok duduk di tepi atap, plakat "jangan kirim" / "pesan kedua" | Dan ini yang paling penting. Jangan kirim pesan kedua buat nanya kok cuma WKWK. Itu satu-satunya cara lo kelihatan nunggu. |
| 7 | INSIGHT | 48.19–54.77 | kelas | close-up, dua plakat pembanding | Orang yang pengen ngobrol sama lo, nanya balik. Orang yang nggak, cuma bales cukup biar nggak dianggap kasar. |
| 8 | CTA | 54.77–60.29 | layar pink | plakat biru "simpan", chip "buat lo yang ngetik panjang", watermark | Simpen kalimat tadi. Biar lo nggak ngetik tiga paragraf ke orang yang balesnya dua huruf. |

## Tag per klip

| Klip | Tag (satu per kalimat) | Durasi final |
|---|---|---|
| vo-01 | `[penasaran]` `[kesal]` `[kesal]` `[penasaran]` | 7.84 dtk |
| vo-02 | `[kesal]` `[sedih]` `[kesal]` `[kesal]` `[kesal]` | 9.51 dtk |
| vo-03 | `[yakin]` `[tenang]` | 5.04 dtk |
| vo-04 | `[tenang]` `[tenang]` `[tenang]` `[tegas]` | 6.22 dtk |
| vo-05 | `[tegas]` `[tegas]` `[hangat]` `[tegas]` `[tegas]` `[tegas]` `[hangat]` | 10.27 dtk |
| vo-06 | `[tegas]` `[tegas]` `[tegas]` | 7.63 dtk |
| vo-07 | `[hangat]` `[sedih]` | 6.30 dtk |
| vo-08 | `[ramah]` `[ramah]` | 4.83 dtk |

Verifikasi tag: transkrip ulang faster-whisper (small, language=id) per klip **dan** audio MP4 final
→ **0 tag dibacakan** (32 segmen, tidak ada kata tag di transkrip).

## Zona aman (diukur, bukan ditebak)

```
bust y=820 s=0.90  → puncak kepala y≈303 · badan berakhir y≈1635
kartu              → pita atas y 160–270 ATAU pita dada y 1150–1520
subtitle           → y 1734–1806 (SUB_OPSI.y=.9219, 48px, maks 2 kata) · jarak ke watermark 64 px
watermark          → y 1870–1905 (WM_Y=.9740)
```

Cakupan subtitle 91.2% durasi, celah terpanjang 0.5 dtk.

## Catatan produksi

- 7 lokasi berbeda, tidak ada dua adegan berurutan di lokasi sama.
- Waktu di `adegan.js` DIBANGKITKAN dari `timing_final.json` (layout.py + tulis_adegan.py),
  bukan diketik manual. Lead 0.15 dtk sebelum kalimat pertama, tail 0.55 dtk setelah kalimat terakhir.
- VO dipercepat `atempo=1.07` setelah dipotong sunyinya, supaya total masuk target 58–60 dtk.
- "wkwk" diucapkan dengan ejaan `W-k-w-k` di teks TTS (bentuk `wkwk` dibaca "wakawaika" oleh model),
  sementara subtitle tetap menampilkan `WKWK`.
- Angka (3 paragraf / 40 detik / 5 kali) adalah deskripsi perilaku, bukan klaim hasil.
