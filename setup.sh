#!/bin/bash
# 下載公開語音模型、字型並準備錄音
set -e; cd "$(dirname "$0")"; mkdir -p models/x models/font
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
python3 -m venv models/v & 
curl -sLf --retry 3 $B/tts-models/sherpa-onnx-zipvoice-distill-int8-zh-en-emilia.tar.bz2 | tar xj -C models/x &
curl -sLf --retry 3 $B/asr-models/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17.tar.bz2 | tar xj -C models/x &
curl -sLf --retry 3 -o models/vocos_24khz.onnx $B/vocoder-models/vocos_24khz.onnx &
curl -sLf --retry 3 -o models/3dspeaker_speech_eres2net_base_sv_zh-cn_3dspeaker_16k.onnx $B/speaker-recongition-models/3dspeaker_speech_eres2net_base_sv_zh-cn_3dspeaker_16k.onnx &
wait
models/v/bin/pip -q install sherpa-onnx==2.0.4 numpy soundfile opencc-python-reimplemented pypinyin
(cd models/font && npm pack @fontsource/noto-sans-tc@6.0.2 -s >/dev/null && tar xzf *.tgz)
ffmpeg -y -loglevel error -i voice/me.aac -ac 1 -ar 24000 models/me.wav
ls models/x/*/*.onnx models/*.onnx models/me.wav models/font/package/700.css >/dev/null && echo 準備完成
