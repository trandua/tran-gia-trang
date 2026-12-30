#!/usr/bin/env python3
"""Chạy sau khi sửa bất kỳ file nào của trò chơi:  python tools/cap-nhat.py
Tính lại mã băm nội dung, ghi vào css, index.html, voice/muc-luc.json và sw.js
để máy người chơi biết file nào đã đổi mà tải lại."""
import hashlib, json, re
from pathlib import Path
G = Path(__file__).resolve().parent.parent
def doc(p): return (G / p).read_bytes()
def ma(p): return hashlib.sha256(doc(p)).hexdigest()[:10]
def ghi(p, s):
    b = s.encode('utf8')
    if doc(p) != b: (G / p).write_bytes(b); print('ghi lại', p)
def ds(m): return sorted(x.relative_to(G).as_posix() for x in G.glob(m))
def dan(p, goc):
    """gắn ?h=mã vào mọi đường dẫn tới file có thật"""
    def f(m):
        q = (G / goc / m[1]).resolve()
        return f'{m[1]}?h={ma(q.relative_to(G).as_posix())}' if q.is_file() else m[0]
    ghi(p, re.sub(r'((?:\.\./)?(?:css|js|fonts|img|voice)/[\w./-]+\.\w+)(?:\?h=\w*)?', f, doc(p).decode('utf8')))
M = json.loads(doc('voice/muc-luc.json'))
for l in M.values():
    for g in l: g['h'] = ma(g['f'])
ghi('voice/muc-luc.json', json.dumps(M, ensure_ascii=False, separators=(',', ':')))
for c in ds('css/*.css'): dan(c, 'css')
dan('manifest.webmanifest', '.'); dan('index.html', '.')
core = ['index.html', 'manifest.webmanifest'] + ds('css/*') + ds('js/**/*.js') + ds('fonts/*') + ds('img/*') + ['voice/muc-luc.json']
j = lambda L: json.dumps({p: ma(p) for p in L}, indent=1)
s = doc('sw.js').decode('utf8')
ghi('sw.js', re.sub(r'/\*DANH-SACH\*/.*?/\*HET\*/', lambda _: f"/*DANH-SACH*/const CORE={j(core)},VOICE={j(ds('voice/*.bin'))};/*HET*/", s, flags=re.S))
print('Xong:', len(core), 'file chính', sum(len(doc(p)) for p in core) // 1024, 'KB')
