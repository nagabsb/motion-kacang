#!/usr/bin/env bash
# Pasang kebutuhan render di VPS Debian/Ubuntu: ffmpeg, Chromium (headless), Python 3, font cadangan.
# Pakai:  bash scripts/setup-vps.sh        (jalankan sebagai root, atau pakai sudo)
set -euo pipefail

SUDO=""
if [ "$(id -u)" -ne 0 ]; then SUDO="sudo"; fi

echo "== 1/4 paket dasar"
$SUDO apt-get update -y
$SUDO apt-get install -y python3 ffmpeg fonts-dejavu-core fonts-liberation ca-certificates curl

echo "== 2/4 Chrome/Chromium"
if command -v google-chrome >/dev/null 2>&1 || command -v chromium >/dev/null 2>&1 || command -v chromium-browser >/dev/null 2>&1; then
  echo "sudah ada"
else
  # Ubuntu memakai snap untuk 'chromium' (sering bermasalah di server) -> pakai Google Chrome .deb bila arsitektur amd64
  if [ "$(dpkg --print-architecture)" = "amd64" ]; then
    curl -fsSL -o /tmp/chrome.deb https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
    $SUDO apt-get install -y /tmp/chrome.deb
  else
    $SUDO apt-get install -y chromium || $SUDO apt-get install -y chromium-browser
  fi
fi

echo "== 3/4 cek versi"
python3 --version
ffmpeg -version | head -1
for b in google-chrome chromium chromium-browser; do command -v "$b" >/dev/null 2>&1 && { "$b" --version; break; }; done

echo "== 4/4 uji render 2 detik"
DIR="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
python3 "$DIR/scripts/mf.py" baru "$TMP/uji" --dasar kartun-bust >/dev/null
MF_PORT="${MF_PORT:-9333}" python3 "$DIR/scripts/mf.py" render "$TMP/uji" --sampai 2 --out uji.mp4
ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -of default=nw=1 "$TMP/uji/uji.mp4"
rm -rf "$TMP"
echo "OK: VPS siap merender video."
