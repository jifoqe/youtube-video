#!/bin/bash
# 合成旁白（約 10 分鐘，請在背景執行）；可重複執行，只補做缺少或唸錯的句子
cd "$(dirname "$0")"; for w in 0 1 2 3; do models/v/bin/python gen.py $w ${1:-5} 2>voice$w.log & done; wait
models/v/bin/python - <<'P'
import json,glob
for f in sorted(glob.glob('seg/*.json')):
    x=json.load(open(f))
    if x['err']:print(f,x['err'],x['want'],'=>',x['heard'])
P
models/v/bin/python join.py && models/v/bin/python build.py
