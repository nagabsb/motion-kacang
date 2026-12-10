#!/usr/bin/env python3
"""Cek audio tag ElevenLabs: diucapkan sebagai INTONASI atau DIBACAKAN sebagai kata?

Dipakai setelah `mf.py suara` untuk membuktikan tag seperti [serious]/[sighs]
tidak bocor jadi kata. Memakai STT ElevenLabs (scribe_v1) dan membaca field
`type` per token: tag yang benar muncul sebagai `audio_event` (bunyi/intonasi),
sedangkan kalau model membacakannya hasilnya bertipe `word`.

  python3 cek_tag.py <folder-audio>          # semua *.mp3 di folder
  python3 cek_tag.py assets/audio/vo-01.mp3  # satu berkas

Butuh API key yang sama dengan mf.py (env ELEVENLABS_API_KEY atau
~/.config/elevenlabs/api_key). Keluar dengan kode 1 bila ada tag yang dibacakan.
"""
import json
import os
import pathlib
import sys
import urllib.error
import urllib.request

# Kata yang muncul kalau tag benar-benar dibacakan (bukan bunyi).
KATA_TAG = ('serius', 'serious', 'sighs', 'sigh', 'sighing', 'whispers', 'whispering',
            'berbisik', 'mendesah', 'emphasize', 'excited', 'curious', 'sarcastic',
            'laughs', 'crying', 'shouting')


def kunci():
    k = os.environ.get('ELEVENLABS_API_KEY', '').strip()
    if not k:
        f = pathlib.Path.home() / '.config' / 'elevenlabs' / 'api_key'
        if f.exists():
            k = f.read_text(encoding='utf-8').strip()
    if not k:
        sys.exit('API key ElevenLabs belum ada (env ELEVENLABS_API_KEY atau ~/.config/elevenlabs/api_key).')
    return k


def transkrip(path, key):
    data = path.read_bytes()
    bnd = '----cektag'
    body = f'--{bnd}\r\nContent-Disposition: form-data; name="model_id"\r\n\r\nscribe_v1\r\n'.encode()
    body += (f'--{bnd}\r\nContent-Disposition: form-data; name="file"; filename="{path.name}"\r\n'
             f'Content-Type: audio/mpeg\r\n\r\n').encode() + data + b'\r\n'
    body += f'--{bnd}--\r\n'.encode()
    req = urllib.request.Request('https://api.elevenlabs.io/v1/speech-to-text', data=body, method='POST',
                                 headers={'xi-api-key': key,
                                          'Content-Type': f'multipart/form-data; boundary={bnd}'})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f'STT gagal {e.code}: {e.read().decode("utf-8", "ignore")[:200]}')


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    target = pathlib.Path(sys.argv[1])
    berkas = sorted(target.glob('*.mp3')) if target.is_dir() else [target]
    if not berkas:
        sys.exit(f'tidak ada .mp3 di {target}')
    if not berkas[0].exists():
        sys.exit(f'berkas tidak ditemukan: {berkas[0]}')

    key = kunci()
    gagal = 0
    for p in berkas:
        d = transkrip(p, key)
        teks = (d.get('text') or '').strip()
        # Token bertipe `word` yang isinya kata tag = tag dibacakan (salah).
        bocor = []
        for w in d.get('words') or []:
            if w.get('type') != 'word':
                continue
            isi = (w.get('text') or '').strip('[].,!?').lower()
            if isi in KATA_TAG:
                bocor.append(isi)
        if bocor:
            gagal += 1
            print(f'GAGAL  {p.name}: tag dibacakan sebagai kata -> {", ".join(bocor)}')
        else:
            print(f'OK     {p.name}: tag jadi intonasi')
        print(f'       "{teks}"')

    print(f'\n{len(berkas) - gagal}/{len(berkas)} klip bersih')
    sys.exit(1 if gagal else 0)


if __name__ == '__main__':
    main()
