#!/usr/bin/env python3
"""Motion Format · alat kerja proyek video (satu file, tanpa Node, tanpa pip).

Butuh: Python 3.8+, Google Chrome (atau Edge/Chromium/Brave), dan ffmpeg (untuk lembar cek & MP4).

  python3 mf.py baru <proyek> [--rasio 9:16|16:9|1:1] [--dasar kartun-bust|kartun-kacang] [--judul "..."]
  python3 mf.py rakit <proyek>                    scene.html + mesin -> index.html
  python3 mf.py potret <proyek> [--t 0.3,1.5,4] [--n 9] [--q v=noir] [--nama b]   foto beberapa detik + lembar.jpg (lembar-b.jpg) + cek error
  python3 mf.py kata <proyek>                     waktu tiap kata VO -> kata.js (untuk subtitle)
  python3 mf.py render <proyek> [--sampai 8] [--fps 30] [--crf 18] [--tanpa-audio] [--out nama.mp4]
  python3 mf.py cadangan <proyek> ["catatan"]     simpan versi sekarang ke .riwayat/
  python3 mf.py riwayat <proyek>                  daftar versi tersimpan
  python3 mf.py pulihkan <proyek> [nomor]         kembalikan versi (default: versi sebelum terakhir)
  python3 mf.py suara <proyek> vo "teks" --nama vo-01 [--suara <voice_id>] [--model eleven_v3]   VO lewat API key ElevenLabs
      Intonasi WAJIB lewat AUDIO TAG di dalam teks ([serious] [sighs] [whispers] [pause] [emphasize]).
      voice_settings TIDAK dikirim (aturan owner); hanya bila --nada/--stability/--style dipakai eksplisit.
      Tag hanya berfungsi di eleven_v3/v4 — di model lain tag DIBACAKAN, mf.py membuangnya otomatis.
  python3 mf.py suara <proyek> sfx "soft whoosh" --nama sfx-whoosh --dur 1    efek suara lewat API key
  python3 mf.py suara <proyek> daftar             daftar suara di akun ElevenLabs

Env opsional: CHROME=/path/chrome, FFMPEG=/path/ffmpeg, MF_PORT=9333, ELEVENLABS_API_KEY=<key> (hanya untuk `suara`).
"""
import argparse, base64, datetime, json, os, pathlib, platform, re, shutil, socket, struct, subprocess, sys, tempfile, time, urllib.error, urllib.request

SKILL = pathlib.Path(__file__).resolve().parent.parent
MESIN = SKILL / 'assets' / 'mesin'
GAYA = SKILL / 'assets' / 'gaya'
RASIO = {'9:16': (1080, 1920), '16:9': (1920, 1080), '1:1': (1080, 1080), '4:5': (1080, 1350)}
PORT = int(os.environ.get('MF_PORT', '9333'))
# objek video di halaman: window.MF (mesin v2) atau window.OPENER (Paket Template / halaman lama)
PILIH = "[window.MF,window.OPENER].find(o=>o&&typeof o.seek==='function'&&('DURATION' in o))"


# ---------------------------------------------------------------- alat bantu
def cari_chrome():
    env = os.environ.get('CHROME')
    if env and os.path.exists(env):
        return env
    s = platform.system()
    cands = []
    if s == 'Darwin':
        cands = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
                 '/Applications/Chromium.app/Contents/MacOS/Chromium',
                 '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
                 '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser']
    elif s == 'Windows':
        for base in [os.environ.get('PROGRAMFILES', r'C:\Program Files'), os.environ.get('PROGRAMFILES(X86)', r'C:\Program Files (x86)'),
                     os.environ.get('LOCALAPPDATA', '')]:
            cands += [os.path.join(base, r'Google\Chrome\Application\chrome.exe'),
                      os.path.join(base, r'Microsoft\Edge\Application\msedge.exe')]
    for c in cands:
        if c and os.path.exists(c):
            return c
    for n in ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome', 'msedge']:
        p = shutil.which(n)
        if p:
            return p
    sys.exit('Chrome tidak ditemukan. Pasang Google Chrome, atau set env CHROME=/path/ke/chrome.')


def cari_ffmpeg(wajib=True):
    env = os.environ.get('FFMPEG')
    if env and os.path.exists(env):
        return env
    for p in [shutil.which('ffmpeg'), '/opt/homebrew/bin/ffmpeg', '/usr/local/bin/ffmpeg']:
        if p and os.path.exists(p):
            return p
    if wajib:
        sys.exit('ffmpeg tidak ditemukan. Mac: "brew install ffmpeg" · Windows: "winget install Gyan.FFmpeg" · lalu ulangi.')
    return None


def proyek_dari(arg):
    p = pathlib.Path(arg).expanduser().resolve()
    if not p.is_dir():
        sys.exit(f'Folder proyek tidak ada: {p}')
    return p


# ---------------------------------------------------------------- websocket CDP minimal
class WS:
    def __init__(self, url):
        host, rest = url[len('ws://'):].split('/', 1)
        h, p = host.split(':')
        self.s = socket.create_connection((h, int(p)))
        key = base64.b64encode(os.urandom(16)).decode()
        self.s.sendall((f'GET /{rest} HTTP/1.1\r\nHost: {host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n'
                        f'Sec-WebSocket-Key: {key}\r\nSec-WebSocket-Version: 13\r\n\r\n').encode())
        buf = b''
        while b'\r\n\r\n' not in buf:
            buf += self.s.recv(4096)
        self.buf = buf.split(b'\r\n\r\n', 1)[1]
        self.id = 0

    def _read(self, n):
        while len(self.buf) < n:
            chunk = self.s.recv(1 << 20)
            if not chunk:
                raise ConnectionError('koneksi ke Chrome terputus')
            self.buf += chunk
        d, self.buf = self.buf[:n], self.buf[n:]
        return d

    def send(self, text):
        data = text.encode()
        hdr = bytearray([0x81])
        n = len(data)
        if n < 126:
            hdr.append(0x80 | n)
        elif n < 65536:
            hdr.append(0x80 | 126); hdr += struct.pack('>H', n)
        else:
            hdr.append(0x80 | 127); hdr += struct.pack('>Q', n)
        mask = os.urandom(4)
        self.s.sendall(bytes(hdr) + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))

    def recv(self):
        msg = b''
        while True:
            b1, b2 = self._read(2)
            n = b2 & 0x7f
            if n == 126:
                n = struct.unpack('>H', self._read(2))[0]
            elif n == 127:
                n = struct.unpack('>Q', self._read(8))[0]
            payload = self._read(n)
            if (b1 & 0x0f) in (0x0, 0x1, 0x2):
                msg += payload
                if b1 & 0x80:
                    return msg.decode()

    def call(self, method, **params):
        self.id += 1
        mid = self.id
        self.send(json.dumps({'id': mid, 'method': method, 'params': params}))
        while True:
            m = json.loads(self.recv())
            if m.get('id') == mid:
                if 'error' in m:
                    raise RuntimeError(m['error'])
                return m.get('result', {})


class Halaman:
    """Satu sesi Chrome headless yang membuka index.html proyek."""

    def __init__(self, html, kueri=''):
        self.prof = tempfile.mkdtemp(prefix='mf-chrome-')
        # MF_NO_SANDBOX=1 dipakai di GitHub Actions / Docker (Chrome tidak boleh sandbox di sana)
        root = hasattr(os, 'geteuid') and os.geteuid() == 0       # root di VPS/Docker: Chrome menolak jalan tanpa --no-sandbox
        ekstra = ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] if (os.environ.get('MF_NO_SANDBOX') or root) else []
        self.proc = subprocess.Popen([cari_chrome(), '--headless=new', f'--remote-debugging-port={PORT}', f'--user-data-dir={self.prof}',
                                      '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files',
                                      '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--enable-webgl',
                                      '--ignore-gpu-blocklist', '--use-angle=default', *ekstra, 'about:blank'],
                                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            page = None
            for _ in range(150):
                try:
                    tabs = json.load(urllib.request.urlopen(f'http://127.0.0.1:{PORT}/json'))
                    page = next(t for t in tabs if t.get('type') == 'page')
                    break
                except Exception:
                    time.sleep(.2)
            if not page:
                raise SystemExit(f'Chrome tidak merespons di port {PORT}. Tutup proses Chrome headless lain, atau set MF_PORT=9444.')
            self.ws = WS(page['webSocketDebuggerUrl'])
            self.ws.call('Page.enable')
            self.ws.call('Runtime.enable')
            self.ws.call('Emulation.setDeviceMetricsOverride', width=1080, height=1920, deviceScaleFactor=1, mobile=False)
            self.ws.call('Page.navigate', url=pathlib.Path(html).resolve().as_uri() + '?clean=1' + ('&' + kueri if kueri else ''))
            for n_ in range(900):
                if n_ > 40 and n_ % 10 == 0 and self.js('(window.__errs||[]).length'):
                    break                                   # ada error JS: jangan menunggu 90 dtk
                if self.js("(()=>{const O=%s;return !!(O && O.ready && (!O.clipsReady || O.clipsReady()))})()" % PILIH):
                    break
                time.sleep(.1)
            else:
                errs = self.js('JSON.stringify(window.__errs||[])') or '[]'
                raise SystemExit('Halaman tidak pernah siap (window.MF.ready). Error di halaman: ' + errs)
            if not self.js('!!(%s)' % PILIH):
                errs = self.js('JSON.stringify(window.__errs||[])') or '[]'
                raise SystemExit('Adegan tidak jalan: objek SCENE tidak terbentuk. Hampir pasti ada salah ketik/sintaks di scene.html '
                                 '(kurung, koma, kutip) atau error di awal skrip. Error di halaman: ' + errs)
            self.js('window.__O = %s; document.fonts.ready.then(()=>1)' % PILIH)
            self.info = json.loads(self.js('JSON.stringify({d:__O.DURATION,w:__O.W||1920,h:__O.H||1080,a:window.AUDIO_PLAN||null})'))
            self.W, self.H = int(self.info['w']), int(self.info['h'])
            self.ws.call('Emulation.setDeviceMetricsOverride', width=self.W, height=self.H, deviceScaleFactor=1, mobile=False)
            time.sleep(.5)
        except BaseException:
            self.tutup()
            raise

    def js(self, expr):
        r = self.ws.call('Runtime.evaluate', expression=expr, awaitPromise=True, returnByValue=True)
        if r.get('exceptionDetails'):
            raise RuntimeError('error di halaman: ' + json.dumps(r['exceptionDetails'])[:500])
        return r.get('result', {}).get('value')

    def ke(self, t):
        self.js('(async()=>{const O=window.__O;await (O.seekFrame?O.seekFrame(%.5f):O.seek(%.5f));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return 1})()' % (t, t))

    def foto(self, kualitas=92):
        shot = self.ws.call('Page.captureScreenshot', format='jpeg', quality=kualitas,
                            clip={'x': 0, 'y': 0, 'width': self.W, 'height': self.H, 'scale': 1})
        return base64.b64decode(shot['data'])

    def errors(self):
        return json.loads(self.js('JSON.stringify(window.__errs||[])') or '[]')

    def tutup(self):
        try:
            self.proc.terminate()
            self.proc.wait(timeout=5)
        except Exception:
            pass
        shutil.rmtree(self.prof, ignore_errors=True)


# ---------------------------------------------------------------- baru & rakit
def cmd_baru(a):
    p = pathlib.Path(a.proyek).expanduser().resolve()
    if (p / 'scene.html').exists():
        sys.exit(f'{p}/scene.html sudah ada. Pakai folder lain, atau hapus dulu bila memang mau mulai ulang.')
    dasar = a.dasar
    src = GAYA / dasar / 'scene.html'
    if not src.exists():
        ada = sorted([d.name for d in GAYA.iterdir() if (d / 'scene.html').exists()]) if GAYA.exists() else []
        sys.exit(f'Gaya "{dasar}" tidak ada di instalasi ini. Pilihan: {", ".join(ada)}')
    (p / 'assets' / 'audio').mkdir(parents=True, exist_ok=True)
    (p / 'assets' / 'gambar').mkdir(parents=True, exist_ok=True)
    s = src.read_text(encoding='utf-8')
    s = re.sub(r'<!--@RASIO [^>]*-->', f'<!--@RASIO {a.rasio}-->', s) if '<!--@RASIO' in s else f'<!--@RASIO {a.rasio}-->\n' + s
    if a.judul:
        s = re.sub(r'<!--@TITLE .*?-->', f'<!--@TITLE {a.judul}-->', s)
    (p / 'scene.html').write_text(s, encoding='utf-8')
    if src.parent != MESIN:                      # file pendamping gaya (mis. data peta) ikut disalin
        for f in src.parent.iterdir():
            if f.is_file() and f.name != 'scene.html' and not f.name.startswith('.'):
                shutil.copy2(f, p / f.name)
    if not (p / 'naskah.md').exists():
        (p / 'naskah.md').write_text('# Naskah\n\n| # | Adegan (yang terlihat) | Kalimat VO | Durasi |\n|---|---|---|---|\n| 1 |  |  |  |\n',
                                     encoding='utf-8')
    rakit(p)
    print(f'proyek dibuat: {p}\n  scene.html dari {src.relative_to(SKILL)} · rasio {a.rasio}\n  buka index.html di browser untuk melihat.')


def pasang_include(p, src):
    """Modular: baris `<!--@INCLUDE file.js-->` diganti isi file itu saat dirakit.
       file.js          -> dari folder proyek (mis. adegan.js, yang kamu edit)
       @gaya/x/lib/y.js -> dari assets/gaya/ di folder skill (kode bersama, jangan diedit per proyek)"""
    def ganti(m):
        nama = m.group(1).strip()
        f = (GAYA / nama[len('@gaya/'):]) if nama.startswith('@gaya/') else (p / nama)
        f = f.resolve()
        if not f.is_file():
            sys.exit(f'INCLUDE gagal: file tidak ada: {nama} (dicari di {f})')
        return f'\n/* ---- {nama} ---- */\n' + f.read_text(encoding='utf-8') + '\n'
    return re.sub(r'<!--@INCLUDE\s+(.+?)-->', ganti, src)


def rakit(p):
    if not (p / 'scene.html').exists():
        if (p / 'index.html').exists():
            return p / 'index.html'          # proyek tanpa scene.html (mis. Paket Template): pakai index.html apa adanya
        sys.exit(f'Tidak ada scene.html atau index.html di {p}')
    src = (p / 'scene.html').read_text(encoding='utf-8')
    src = pasang_include(p, src)
    for tanda in ['<!--@HEAD-->', '<!--@BODY-->', '<!--@SCRIPT-->']:
        if tanda not in src:
            sys.exit(f'scene.html tidak punya penanda {tanda}.')
    m = re.search(r'<!--@TITLE (.*?)-->', src)
    judul = m.group(1) if m else p.name
    m = re.search(r'<!--@RASIO\s*([0-9]+:[0-9]+)\s*-->', src)
    rasio = m.group(1) if m else '9:16'
    if rasio not in RASIO:
        sys.exit(f'Rasio {rasio} tidak dikenal. Pilihan: {", ".join(RASIO)}')
    w, h = RASIO[rasio]
    # potong di kemunculan PERTAMA tiap penanda, berurutan (penanda yang tertulis di dalam komentar kemudian tidak memotong)
    i_h = src.index('<!--@HEAD-->'); i_b = src.index('<!--@BODY-->', i_h); i_s = src.index('<!--@SCRIPT-->', i_b)
    head = src[i_h + len('<!--@HEAD-->'):i_b].strip()
    body = src[i_b + len('<!--@BODY-->'):i_s].strip()
    script = src[i_s + len('<!--@SCRIPT-->'):].strip()
    core = (MESIN / 'core.html').read_text(encoding='utf-8')
    out = (core.replace('{{TITLE}}', judul).replace('{{RASIO}}', rasio).replace('{{W}}', str(w)).replace('{{H}}', str(h))
           .replace('{{HEAD}}', head).replace('{{BODY}}', body).replace('{{SCRIPT}}', script))
    # pustaka dipakai dari salinan lokal (assets/vendor) supaya jalan tanpa internet (mis. sandbox Claude di HP)
    for url, nama in (('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js', 'gsap.min.js'),
                      ('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'three.min.js')):
        src_lib = SKILL / 'assets' / 'vendor' / nama
        if url in out and src_lib.exists():
            shutil.copyfile(src_lib, p / nama)
            out = out.replace(url, nama)
    # font lokal (assets/fonts) disalin ke proyek -> scene boleh memakai url(fonts/NamaFile.ttf), tidak perlu internet
    fonts = SKILL / 'assets' / 'fonts'
    if fonts.is_dir() and 'fonts/' in out:
        (p / 'fonts').mkdir(exist_ok=True)
        for f in fonts.iterdir():
            if f.suffix.lower() in ('.ttf', '.otf', '.woff', '.woff2'):
                shutil.copyfile(f, p / 'fonts' / f.name)
    (p / 'index.html').write_text(out, encoding='utf-8')
    return p / 'index.html'


def cmd_rakit(a):
    p = proyek_dari(a.proyek)
    print('dirakit ->', rakit(p))


# ---------------------------------------------------------------- potret & lembar cek
def cmd_potret(a):
    p = proyek_dari(a.proyek)
    html = rakit(p)
    hal = Halaman(html, a.q)
    try:
        dur = float(hal.info['d'])
        if a.t:
            ts = [float(x) for x in a.t.split(',') if x.strip()]
        else:
            n = max(2, a.n)
            ts = sorted(set([0.3, 1.5] + [round(dur * (i + .5) / n, 2) for i in range(n)]))
        ts = [min(max(0, t), dur - .01) for t in ts]
        akhiran = ('-' + re.sub(r'[^\w-]', '', a.nama)) if a.nama else ''   # --nama b → .potret-b / lembar-b.jpg (tidak menimpa yang lama)
        out = p / f'.potret{akhiran}'
        shutil.rmtree(out, ignore_errors=True)
        out.mkdir()
        files = []
        for i, t in enumerate(ts):
            hal.ke(t)
            f = out / f'{i:02d}.jpg'   # urutan = daftar "detik" yang dicetak di bawah
            f.write_bytes(hal.foto())
            files.append(f)
        errs = hal.errors()
    finally:
        hal.tutup()
    ff = cari_ffmpeg(wajib=False)
    lembar = p / f'lembar{akhiran}.jpg'
    if ff:
        kol = 4 if hal.H > hal.W else 3
        bar = -(-len(files) // kol)
        lw = 270 if hal.H > hal.W else 480
        lembar.unlink(missing_ok=True)
        subprocess.run([ff, '-y', '-loglevel', 'error', '-framerate', '1', '-i', str(out / '%02d.jpg'),
                        '-vf', f'scale={lw}:-2,tile={kol}x{bar}:padding=6:color=0x222222', '-frames:v', '1', str(lembar)], check=False)
    print(f'durasi {dur:.2f} dtk · {hal.W}×{hal.H} · {len(files)} potret di {out}')
    print('detik:', ', '.join(f'{t:g}' for t in ts))
    if lembar.exists():
        print('lembar cek ->', lembar)
    print('error halaman:', 'tidak ada' if not errs else '\n  ' + '\n  '.join(errs))
    if errs:
        sys.exit(1)


# ---------------------------------------------------------------- waktu kata (subtitle)
def durasi_audio(ff, path):
    r = subprocess.run([ff, '-i', str(path), '-f', 'null', '-'], capture_output=True, text=True)
    m = re.findall(r'time=(\d+):(\d+):([\d.]+)', r.stderr)
    if not m:
        return 0.0
    h, mi, s = m[-1]
    return int(h) * 3600 + int(mi) * 60 + float(s)


def bagian_bicara(ff, path, total):
    """Rentang [mulai, akhir] berisi suara (membuang hening di awal/akhir) + daftar jeda di tengah."""
    r = subprocess.run([ff, '-i', str(path), '-af', 'silencedetect=n=-38dB:d=0.18', '-f', 'null', '-'], capture_output=True, text=True)
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r.stderr)]
    en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r.stderr)]
    hening = list(zip(st, en + [total] * (len(st) - len(en))))
    mulai, akhir = 0.0, total
    tengah = []
    for a, b in hening:
        if a <= 0.05:
            mulai = b
        elif b >= total - 0.05:
            akhir = a
        else:
            tengah.append((a, b))
    return mulai, akhir, tengah


def bobot(w):
    inti = re.sub(r'[^\wÀ-ÿ]', '', w)
    suku = max(1, len(re.findall(r'[aiueoAIUEO]+', inti)))
    if re.search(r'\d', inti):
        suku = max(suku, len(inti) * 1.6)
    return suku + (0.6 if re.search(r'[.,!?;:…]$', w) else 0)


def cmd_kata(a):
    p = proyek_dari(a.proyek)
    ff = cari_ffmpeg()
    html = rakit(p)
    hal = Halaman(html)
    try:
        plan = hal.info.get('a') or {}
    finally:
        hal.tutup()
    vo = plan.get('vo') or []
    if not vo:
        sys.exit('AUDIO_PLAN.vo kosong. Isi SCENE.audio.vo dengan {src, at, teks} dulu.')
    semua, n_tepat = [], 0
    for v in vo:
        teks = (v.get('teks') or '').strip()
        if not teks:
            print(f'  ! {v["src"]} tidak punya "teks", dilewati (subtitle butuh teks VO).')
            continue
        f = p / v['src']
        at = float(v.get('at', 0))
        js = f.with_suffix('.json')
        if js.exists():                     # waktu per huruf dari ElevenLabs (mf.py suara / el.py --timestamps): paling tepat
            try:
                d = json.loads(js.read_text(encoding='utf-8'))
                d = d.get('alignment', d)
                ch, s0, s1 = d['characters'], d['character_start_times_seconds'], d['character_end_times_seconds']
                kata_js, cur = [], None
                for c, a0, b0 in zip(ch, s0, s1):
                    if c.isspace():
                        if cur: kata_js.append(cur); cur = None
                        continue
                    cur = [cur[0] + c, cur[1], b0] if cur else [c, a0, b0]
                if cur: kata_js.append(cur)
                tk = teks.split()
                pakai_teks = len(tk) == len(kata_js)
                tempo = float(v.get('tempo', 1) or 1)   # VO dipercepat ffmpeg atempo=X → tulis tempo:X di entri VO
                # .json basi? (mp3 sudah dipotong/dipercepat tanpa tempo:) → kata terakhir harus selesai dekat ujung mp3
                if kata_js:
                    tot_mp3 = durasi_audio(ff, f)
                    akhir_js = kata_js[-1][2] / tempo
                    if akhir_js > tot_mp3 + .3 or akhir_js < tot_mp3 - 2.5:
                        raise ValueError(f'{js.name} tidak cocok dengan {f.name} (kata terakhir {akhir_js:.1f} dtk, mp3 {tot_mp3:.1f} dtk). '
                                         'Kalau mp3 dipercepat, tulis tempo:X di entri VO; kalau dipotong, ganti nama .json-nya')
                for i, (w, a0, b0) in enumerate(kata_js):
                    semua.append({'w': tk[i] if pakai_teks else w, 't0': round(at + a0 / tempo, 3), 't1': round(at + b0 / tempo, 3)})
                print(f'  {v["src"]}: waktu kata dari {js.name} (tepat)'); n_tepat += 1
                continue
            except (KeyError, ValueError, TypeError) as e:
                print(f'  ! {js.name} tidak dipakai ({e}); pakai perkiraan dari suara')
        tot = durasi_audio(ff, f)
        mulai, akhir, jeda = bagian_bicara(ff, f, tot)
        kata = teks.split()
        # segmen bicara (dipisah jeda di tengah klip)
        segmen, cur = [], mulai
        for a0, b0 in jeda:
            segmen.append((cur, a0)); cur = b0
        segmen.append((cur, akhir))
        bt = [bobot(w) for w in kata]
        tot_b = sum(bt)
        # tiap jeda dipasangkan ke batas kata terdekat (utamakan setelah tanda baca)
        kum = [sum(bt[:i + 1]) / tot_b for i in range(len(kata))]
        bicara = sum(b - a for a, b in segmen)
        batas, pakai, f = [], -1, 0.0
        for a0, b0 in segmen[:-1]:
            f += (b0 - a0) / bicara
            calon = [i for i in range(pakai + 1, len(kata) - 1)]
            if not calon:
                break
            skor = lambda i: abs(kum[i] - f) - (0.08 if re.search(r'[.,!?;:…]$', kata[i]) else 0)
            i = min(calon, key=skor)
            batas.append(i); pakai = i
        grup, mulai_i = [], 0
        for i in batas:
            grup.append(list(range(mulai_i, i + 1))); mulai_i = i + 1
        grup.append(list(range(mulai_i, len(kata))))
        if len(grup) < len(segmen):        # kata lebih sedikit dari segmen: gabung segmen sisa ke yang terakhir
            segmen = segmen[:len(grup) - 1] + [(segmen[len(grup) - 1][0], segmen[-1][1])]
        for g, (a0, b0) in zip(grup, segmen):
            jb = sum(bt[i] for i in g) or 1
            acc = 0.0
            for i in g:
                t0 = a0 + acc / jb * (b0 - a0)
                acc += bt[i]
                t1 = a0 + acc / jb * (b0 - a0)
                semua.append({'w': kata[i], 't0': round(at + t0, 3), 't1': round(at + t1 - 0.001, 3)})
    (p / 'kata.js').write_text('/* dibuat mf.py kata: perkiraan waktu kata VO (±0,15 dtk). Boleh dikoreksi manual. */\nwindow.KATA=' +
                               json.dumps(semua, ensure_ascii=False) + ';\n', encoding='utf-8')
    asal = 'waktu tepat dari ElevenLabs' if n_tepat == len(vo) else 'sebagian/semua perkiraan dari durasi & jeda suara; cek dengan potret di detik kata kunci'
    print(f'{len(semua)} kata -> {p / "kata.js"}  ({asal})')


# ---------------------------------------------------------------- render MP4
def campur_audio(p, plan, dur, out_m4a, ff):
    inputs, filters, labels = [], [], []

    def add(src, at, vol, extra='', loop=False):
        path = p / src
        if not path.exists():
            print(f'   ! audio tidak ada, dilewati: {src}')
            return
        k = len(labels)
        if loop:
            inputs.extend(['-stream_loop', '-1'])
        inputs.extend(['-i', str(path)])
        ms = int(round(max(0.0, float(at)) * 1000))
        filters.append(f'[{k}:a]aresample=44100,aformat=channel_layouts=stereo{extra},volume={vol},adelay={ms}|{ms}[a{k}]')
        labels.append(f'[a{k}]')

    for v in plan.get('vo') or []:
        if float(v.get('at', 0)) < dur:
            add(v['src'], v.get('at', 0), v.get('vol', 1))
    for s in plan.get('sfx') or []:
        if float(s.get('at', 0)) < dur:
            add(s['src'], s.get('at', 0), s.get('vol', .5))
    n_vo = len(labels)
    mus = plan.get('music')
    duck = bool(mus and mus.get('duck', True) and n_vo)
    if mus:
        fin = float(mus.get('fadein', 0) or 0)   # music:{…, fadein:1.5} = musik masuk pelan
        add(mus['src'], mus.get('at', 0), mus.get('vol', .15),
            f',atrim=0:{dur:.2f}' + (f',afade=t=in:st=0:d={fin:.2f}' if fin > 0 else '') + f',afade=t=out:st={max(0, dur - 2):.2f}:d=1.8', loop=True)
        if duck and len(labels) == n_vo:   # berkas musik tidak ada
            duck = False
    for lp in plan.get('loops') or []:
        a0, b0 = float(lp.get('a', lp.get('from', 0))), min(float(lp.get('b', lp.get('to', dur))), dur)
        if b0 > a0:
            add(lp['src'], a0, lp.get('vol', .12), f',atrim=0:{b0 - a0:.2f},asetpts=N/SR/TB,afade=t=in:d=0.5,'
                                                   f'afade=t=out:st={max(0, b0 - a0 - .7):.2f}:d=0.7', loop=True)
    if not labels:
        return False
    if duck:   # musik mengecil otomatis saat ada suara (VO + efek) — sidechain
        lain = labels[:n_vo] + labels[n_vo + 1:]
        musik = labels[n_vo]
        fc = ';'.join(filters) + ';' + ''.join(lain) + f'amix=inputs={len(lain)}:normalize=0:dropout_transition=0,asplit=2[suara][kunci0];' + \
            f'[kunci0]apad=whole_dur={dur:.2f}[kunci];' + \
            f'{musik}[kunci]sidechaincompress=threshold=0.03:ratio=6:attack=40:release=500[musikd];' + \
            f'[suara][musikd]amix=inputs=2:normalize=0:dropout_transition=0,apad=whole_dur={dur:.2f},atrim=0:{dur:.2f}[mix]'
    else:
        fc = ';'.join(filters) + ';' + ''.join(labels) + \
            f'amix=inputs={len(labels)}:normalize=0:dropout_transition=0,apad=whole_dur={dur:.2f},atrim=0:{dur:.2f}[mix]'
    raw = str(out_m4a) + '.wav'
    subprocess.run([ff, '-y', '-loglevel', 'error', *inputs, '-filter_complex', fc, '-map', '[mix]', '-c:a', 'pcm_s16le', raw], check=True)
    subprocess.run([ff, '-y', '-loglevel', 'error', '-i', raw, '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-ar', '44100',
                    '-c:a', 'aac', '-b:a', '192k', str(out_m4a)], check=True)
    os.remove(raw)
    return True


def hitung_frame(ff, path):
    """Jumlah frame video sebenarnya (None kalau tidak bisa dibaca)."""
    r = subprocess.run([ff, '-v', 'info', '-i', str(path), '-map', '0:v:0', '-c', 'copy', '-f', 'null', '-'],
                       capture_output=True, text=True)
    m = re.findall(r'frame=\s*(\d+)', r.stderr)
    return int(m[-1]) if m else None


def cmd_render(a):
    p = proyek_dari(a.proyek)
    ff = cari_ffmpeg()
    html = rakit(p)
    nama = a.out or (p.name + ('-cek' if a.sampai else '') + '.mp4')
    sisa = shutil.disk_usage(p).free / 1e9
    if sisa < 2:
        sys.exit(f'Ruang disk tinggal {sisa:.1f} GB. Kosongkan minimal ±2 GB dulu supaya render tidak gagal di tengah.')
    out = pathlib.Path(nama) if os.path.isabs(nama) else p / nama
    sunyi, mix = p / '.video-sunyi.mp4', p / '.mix.m4a'
    hal = Halaman(html, a.q)
    try:
        dur = float(hal.info['d'])
        if a.sampai:
            dur = min(dur, a.sampai)
        n = int(round(dur * a.fps))
        print(f'[1/3] render {n} frame · {hal.W}×{hal.H} · {a.fps} fps · {dur:.1f} detik')
        enc = subprocess.Popen([ff, '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(a.fps), '-c:v', 'mjpeg', '-i', '-',
                                # Frame Chrome = JPEG full-range (yuvj420p). Tanpa out_range=tv, ffmpeg baru (>=7)
                                # meneruskan range penuh ke x264 -> hasil yuvj420p dan DITOLAK Instagram.
                                '-vf', 'scale=out_range=tv:out_color_matrix=bt709,format=yuv420p',
                                '-c:v', 'libx264', '-preset', 'medium', '-crf', str(a.crf),
                                '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level', '4.0',
                                '-color_range', 'tv', '-colorspace', 'bt709',
                                '-color_primaries', 'bt709', '-color_trc', 'bt709',
                                '-movflags', '+faststart',
                                str(sunyi)], stdin=subprocess.PIPE)
        t0 = time.time()
        for i in range(n):
            hal.ke(i / a.fps)
            try:
                enc.stdin.write(hal.foto(95))
            except BrokenPipeError:
                sys.exit(f'ffmpeg berhenti di frame {i}/{n}. Paling sering karena ruang disk penuh '
                         f'(sisa {shutil.disk_usage(p).free / 1e9:.1f} GB). Kosongkan ruang lalu ulangi render.')
            if i and i % (a.fps * 5) == 0:
                el = time.time() - t0
                print(f'   {i}/{n} frame · sisa ± {el / i * (n - i):.0f} detik', flush=True)
        enc.stdin.close()
        if enc.wait() != 0:
            sys.exit('ffmpeg gagal menyimpan video (cek ruang disk). Ulangi render.')
        jadi = hitung_frame(ff, sunyi)
        if jadi is not None and jadi < n - 1:
            sys.exit(f'Video hanya berisi {jadi} dari {n} frame (terpotong, biasanya disk penuh atau Chrome tersendat). '
                     'Hasil tidak dipakai; ulangi render.')
        errs = hal.errors()
        plan = hal.info.get('a')
    finally:
        hal.tutup()
    if errs:
        print('   ! error halaman selama render:', '; '.join(errs[:5]))
    print('[2/3] campur audio')
    ada = bool(plan) and not a.tanpa_audio and campur_audio(p, plan, dur, mix, ff)
    if not ada:
        print('   (tanpa audio)')
    print('[3/3] gabung')
    if ada:
        subprocess.run([ff, '-y', '-loglevel', 'error', '-i', str(sunyi), '-i', str(mix), '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                        '-c:a', 'copy', '-shortest', '-movflags', '+faststart', str(out)], check=True)
        mix.unlink()
        sunyi.unlink()
    else:
        shutil.move(str(sunyi), str(out))
    print('selesai ->', out)


# ---------------------------------------------------------------- cadangan / riwayat / pulihkan
SIMPAN = ['scene.html', 'naskah.md', 'kata.js', 'gaya.md']


def _versi(p):
    r = p / '.riwayat'
    return sorted([d for d in r.iterdir() if d.is_dir()]) if r.exists() else []


def cmd_cadangan(a):
    p = proyek_dari(a.proyek)
    vs = _versi(p)
    nomor = (int(vs[-1].name.split('_')[0]) + 1) if vs else 1
    d = p / '.riwayat' / f'{nomor:03d}_{datetime.datetime.now():%Y%m%d-%H%M%S}'
    d.mkdir(parents=True)
    for f in SIMPAN:
        if (p / f).exists():
            shutil.copy2(p / f, d / f)
    if (p / 'assets' / 'audio').exists():   # audio kecil ikut disimpan (ganti suara = bisa dibatalkan)
        shutil.copytree(p / 'assets' / 'audio', d / 'audio')
    (d / 'catatan.txt').write_text(a.catatan or '', encoding='utf-8')
    print(f'versi {nomor} disimpan · {a.catatan or "(tanpa catatan)"}')


def cmd_riwayat(a):
    p = proyek_dari(a.proyek)
    vs = _versi(p)
    if not vs:
        print('belum ada versi tersimpan.')
    for d in vs:
        no, wkt = d.name.split('_', 1)
        cat = (d / 'catatan.txt').read_text(encoding='utf-8') if (d / 'catatan.txt').exists() else ''
        print(f'{int(no):>3}  {wkt}  {cat}')


def cmd_pulihkan(a):
    p = proyek_dari(a.proyek)
    vs = _versi(p)
    if not vs:
        sys.exit('belum ada versi tersimpan.')
    if a.nomor:
        pilih = next((d for d in vs if int(d.name.split('_')[0]) == a.nomor), None)
        if not pilih:
            sys.exit(f'versi {a.nomor} tidak ada.')
    else:
        pilih = vs[-2] if len(vs) >= 2 else vs[-1]
    cmd_cadangan(argparse.Namespace(proyek=str(p), catatan=f'otomatis sebelum pulihkan ke versi {int(pilih.name.split("_")[0])}'))
    for f in SIMPAN:
        if (pilih / f).exists():
            shutil.copy2(pilih / f, p / f)
    if (pilih / 'audio').exists():
        shutil.rmtree(p / 'assets' / 'audio', ignore_errors=True)
        shutil.copytree(pilih / 'audio', p / 'assets' / 'audio')
    rakit(p)
    print(f'dipulihkan ke versi {int(pilih.name.split("_")[0])}.')


# ---------------------------------------------------------------- main
# ---------------------------------------------------------------- suara lewat API key ElevenLabs (cadangan bila tidak ada plugin)
EL_API = 'https://api.elevenlabs.io'


def el_key():
    k = os.environ.get('ELEVENLABS_API_KEY', '').strip()
    if not k:
        f = pathlib.Path.home() / '.config' / 'elevenlabs' / 'api_key'
        if f.exists():
            k = f.read_text(encoding='utf-8').strip()
    if not k:
        sys.exit('API key ElevenLabs belum ada. Jalankan dengan env ELEVENLABS_API_KEY=<key>, atau simpan key di '
                 '~/.config/elevenlabs/api_key. (Key tidak pernah ditulis ke folder proyek.)')
    return k


def el_call(path, body=None, method='POST'):
    req = urllib.request.Request(EL_API + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                                 headers={'xi-api-key': el_key(), 'Content-Type': 'application/json', 'Accept': '*/*'})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        pesan = e.read().decode('utf-8', 'ignore')[:400]
        raise RuntimeError(f'ElevenLabs {e.code}: {pesan}')


# Nada VO: stability rendah = lebih ekspresif, style tinggi = lebih dramatis.
# Dipakai lewat `--nada hook|akui|insight|biasa` (lihat references/suara-elevenlabs.md).
NADA = {
    'biasa':   {'stability': 0.35, 'similarity_boost': 0.75, 'style': 0.45, 'use_speaker_boost': True},
    'hook':    {'stability': 0.30, 'similarity_boost': 0.75, 'style': 0.55, 'use_speaker_boost': True},
    'akui':    {'stability': 0.40, 'similarity_boost': 0.75, 'style': 0.35, 'use_speaker_boost': True},
    'insight': {'stability': 0.30, 'similarity_boost': 0.75, 'style': 0.50, 'use_speaker_boost': True},
}
TAG_AUDIO = re.compile(r'\[[^\]]{1,40}\]')
_MODEL_CACHE = {}


def el_model_info(model):
    """Kemampuan model menurut API (can_use_style, can_use_speaker_boost)."""
    if not _MODEL_CACHE:
        try:
            data = json.loads(el_call('/v1/models', method='GET'))
            for m in (data if isinstance(data, list) else data.get('models', [])):
                _MODEL_CACHE[m.get('model_id')] = m
        except (RuntimeError, ValueError):
            pass
    return _MODEL_CACHE.get(model) or {}


def nada_voice_settings(a):
    """voice_settings OPSIONAL. Aturan owner: intonasi lewat AUDIO TAG, bukan voice_settings.

    Default: None -> field voice_settings TIDAK dikirim sama sekali.
    Hanya disusun bila --nada/--stability/--style/--similarity-boost/--tanpa-boost dipakai eksplisit.
    """
    pakai = (getattr(a, 'nada', None) not in (None, '')
             or getattr(a, 'stability', None) is not None
             or getattr(a, 'style', None) is not None
             or getattr(a, 'similarity_boost', None) is not None
             or getattr(a, 'tanpa_boost', False))
    if not pakai:
        return None
    vs = dict(NADA.get(getattr(a, 'nada', None) or 'biasa', NADA['biasa']))
    if getattr(a, 'stability', None) is not None:
        vs['stability'] = a.stability
    if getattr(a, 'style', None) is not None:
        vs['style'] = a.style
    if getattr(a, 'similarity_boost', None) is not None:
        vs['similarity_boost'] = a.similarity_boost
    if getattr(a, 'tanpa_boost', False):
        vs['use_speaker_boost'] = False
    for k in ('stability', 'style', 'similarity_boost'):
        vs[k] = max(0.0, min(1.0, float(vs[k])))
    return vs


def siapkan_teks(teks, model):
    """Audio tag ([serious], [whispering]) hanya diucapkan sebagai intonasi oleh v3/v4.
    Di model lain tag DIBACAKAN sebagai kata, jadi dibuang + diberi peringatan.
    Diuji lewat STT scribe_v1: v3/v4 bersih, multilingual_v2 membaca 'serius' sebagai kata."""
    if not TAG_AUDIO.search(teks):
        return teks
    if model.startswith('eleven_v3') or model.startswith('eleven_v4'):
        return teks
    bersih = re.sub(r'\s{2,}', ' ', TAG_AUDIO.sub('', teks)).strip()
    print(f'  PERINGATAN: model {model} tidak mendukung audio tag; tag dibuang supaya tidak dibacakan.')
    return bersih


def cmd_suara(a):
    p = proyek_dari(a.proyek)
    if a.jenis == 'daftar':
        data = json.loads(el_call('/v1/voices', method='GET'))
        for v in data.get('voices', []):
            lab = v.get('labels') or {}
            print(f"{v['voice_id']}  {v.get('name','')}  · {lab.get('gender','')} {lab.get('accent','')} {lab.get('description','')}".strip())
        return
    if not a.teks:
        sys.exit('Isi teks VO (atau deskripsi efek suara) dalam tanda kutip.')
    out = p / 'assets' / 'audio' / ((a.nama or ('vo-01' if a.jenis == 'vo' else 'sfx-01')) + '.mp3')
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists() and not a.timpa:
        sys.exit(f'{out.name} sudah ada. Pakai --nama lain, atau --timpa bila memang mau mengganti (kredit terpakai lagi).')
    if a.jenis == 'vo':
        suara = a.suara
        if not suara:
            vs = json.loads(el_call('/v1/voices', method='GET')).get('voices', [])
            if not vs:
                sys.exit('Akun ElevenLabs belum punya suara. Jalankan "suara <proyek> daftar" atau isi --suara <voice_id>.')
            indo = [v for v in vs if 'indones' in json.dumps(v.get('labels') or {}).lower() + (v.get('name') or '').lower()]
            pilih = (indo or vs)[0]
            suara = pilih['voice_id']
            print(f'  (tanpa --suara: memakai {pilih.get("name")} {suara}; daftar lengkap: "suara <proyek> daftar")')
        audio = None
        vs = nada_voice_settings(a)
        for model in [a.model] + [m for m in ['eleven_multilingual_v2'] if m != a.model]:
            teks = siapkan_teks(a.teks, model)
            info = el_model_info(model)
            if vs and info and not info.get('can_use_style', True) and vs.get('style'):
                print(f'  catatan: {model} mengabaikan style={vs["style"]} (can_use_style=false);'
                      ' ekspresi datang dari audio tag + stability.')
            if vs and info and not info.get('can_use_speaker_boost', True) and vs.get('use_speaker_boost'):
                print(f'  catatan: {model} mengabaikan use_speaker_boost (can_use_speaker_boost=false).')
            if vs and model.startswith('eleven_v3') and vs['stability'] not in (0.0, 0.5, 1.0):
                # Diuji 12 nilai: v3 membulatkan stability ke 0.0 / 0.5 / 1.0 saja.
                dekat = min((0.0, 0.5, 1.0), key=lambda x: abs(x - vs['stability']))
                print(f'  PERINGATAN: eleven_v3 membulatkan stability {vs["stability"]:.2f} -> {dekat}.'
                      ' Preset hook/akui/insight bisa jatuh ke bucket yang sama;'
                      ' pakai --model eleven_v4 bila butuh stability berbeda per kalimat.')
            body = {'text': teks, 'model_id': model}
            if vs:
                body['voice_settings'] = vs
            try:
                j = json.loads(el_call(f'/v1/text-to-speech/{suara}/with-timestamps?output_format=mp3_44100_128', body))
                audio = base64.b64decode(j['audio_base64'])
                if j.get('alignment'):      # dipakai mf.py kata untuk waktu subtitle yang tepat
                    out.with_suffix('.json').write_text(json.dumps(j['alignment']), encoding='utf-8')
                if vs:
                    print('  voice_settings terkirim: ' + json.dumps(vs, sort_keys=True))
                else:
                    print('  voice_settings TIDAK dikirim (intonasi dari audio tag)')
                break
            except RuntimeError as e:
                if 'model' in str(e).lower() and model != 'eleven_multilingual_v2':
                    print(f'  model {model} ditolak, coba eleven_multilingual_v2'); continue
                sys.exit(str(e))
        print(f'VO {len(a.teks)} karakter ({model}) -> {out}')
    else:
        body = {'text': a.teks}
        if a.dur:
            body['duration_seconds'] = a.dur
        try:
            audio = el_call('/v1/sound-generation', body)
        except RuntimeError as e:
            sys.exit(str(e))
        print(f'efek suara -> {out}')
    out.write_bytes(audio)
    ff = cari_ffmpeg(wajib=False)
    if ff:
        print(f'  durasi {durasi_audio(ff, out):.2f} dtk')


def main():
    ap = argparse.ArgumentParser(description='Motion Format · alat kerja proyek video')
    sp = ap.add_subparsers(dest='cmd', required=True)
    b = sp.add_parser('baru'); b.add_argument('proyek'); b.add_argument('--rasio', default='9:16', choices=list(RASIO))
    b.add_argument('--dasar', default='kartun-bust'); b.add_argument('--judul', default=''); b.set_defaults(f=cmd_baru)
    r = sp.add_parser('rakit'); r.add_argument('proyek'); r.set_defaults(f=cmd_rakit)
    po = sp.add_parser('potret'); po.add_argument('proyek'); po.add_argument('--t', default=''); po.add_argument('--n', type=int, default=9); po.add_argument('--nama', default='')
    po.add_argument('--q', default='', help='tambahan alamat, mis. v=noir')
    po.set_defaults(f=cmd_potret)
    k = sp.add_parser('kata'); k.add_argument('proyek'); k.set_defaults(f=cmd_kata)
    re_ = sp.add_parser('render'); re_.add_argument('proyek'); re_.add_argument('--fps', type=int, default=30)
    re_.add_argument('--sampai', type=float, default=0); re_.add_argument('--crf', type=int, default=18, help='mutu video: 18 tajam (bawaan), 22-24 lebih kecil untuk gaya berbutir'); re_.add_argument('--out', default=''); re_.add_argument('--tanpa-audio', action='store_true'); re_.add_argument('--q', default='')
    re_.set_defaults(f=cmd_render)
    c = sp.add_parser('cadangan'); c.add_argument('proyek'); c.add_argument('catatan', nargs='?', default=''); c.set_defaults(f=cmd_cadangan)
    rw = sp.add_parser('riwayat'); rw.add_argument('proyek'); rw.set_defaults(f=cmd_riwayat)
    pu = sp.add_parser('pulihkan'); pu.add_argument('proyek'); pu.add_argument('nomor', nargs='?', type=int, default=0); pu.set_defaults(f=cmd_pulihkan)
    su = sp.add_parser('suara', help='VO/efek suara lewat API key ElevenLabs (cadangan bila tidak ada plugin)')
    su.add_argument('proyek'); su.add_argument('jenis', choices=['vo', 'sfx', 'daftar']); su.add_argument('teks', nargs='?', default='')
    su.add_argument('--nama', default=''); su.add_argument('--suara', default=''); su.add_argument('--model', default='eleven_v4_turbo')
    su.add_argument('--nada', default=None, choices=list(NADA), help='OPSIONAL: preset voice_settings. Default tidak mengirim voice_settings sama sekali (intonasi dari audio tag).')
    su.add_argument('--stability', type=float, default=None, help='menimpa --nada (0..1); makin rendah makin ekspresif')
    su.add_argument('--style', type=float, default=None, help='menimpa --nada (0..1); makin tinggi makin dramatis')
    su.add_argument('--similarity-boost', type=float, default=None, dest='similarity_boost', help='menimpa --nada (0..1)')
    su.add_argument('--tanpa-boost', action='store_true', dest='tanpa_boost', help='matikan use_speaker_boost')
    su.add_argument('--dur', type=float, default=0); su.add_argument('--timpa', action='store_true'); su.set_defaults(f=cmd_suara)
    a = ap.parse_args()
    a.f(a)


if __name__ == '__main__':
    main()
