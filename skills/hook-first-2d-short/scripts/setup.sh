#!/bin/bash
# bash setup.sh <project folder>  - installs the drawing library, voice and aligner
set -e
mkdir -p "$1"; cd "$1"; [ -f package.json ] || npm init -y >/dev/null
[ -d node_modules/@napi-rs/canvas ] || npm i @napi-rs/canvas >/dev/null 2>&1
python3 -c "import kokoro_onnx,pocketsphinx,scipy,soundfile" 2>/dev/null || pip install --break-system-packages -q kokoro-onnx soundfile pocketsphinx scipy 2>&1 | grep -i error || true
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0; M="$HOME/.cache/hook-short"; mkdir -p "$M"
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s "$M/$f" ] || { curl -fsSL -o "$M/$f.part" "$B/$f" && mv "$M/$f.part" "$M/$f"; }; done
echo ready
