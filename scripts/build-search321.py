#!/usr/bin/env python3
"""產生 search321.json：全部 321 App 內容的搜尋索引（「更多 321 App」面板的搜尋框用）。
    python3 scripts/build-search321.py          # 需要各 repo 的本機 clone（與 bible 同一層）
收錄：
  ‧ 66 卷聖經講義的每一章（章題、三字、分段標題、講章重點、一句真理、金句）→ 連到該卷 #ch=N
  ‧ 真理點心、心靈快餐、舊約導讀、新約靈修會主的每一課（題目、經文出處）→ 連到 #/read/N
  ‧ 落實321 的每一課（題目、副題、關鍵字）、教會歷史的每一課（題目、年代、主軸）→ 連到該 App
每一筆：[App 代號, 第幾章／課, 顯示用標題, 比對用文字, 連結尾巴]
比對一律在「簡體」空間做：ts 是「繁→簡」的單字對照（只收索引裡出現過的字），面板把查詢與內容都照它轉換，
所以打繁體或簡體都找得到。新增 App 類型時在這裡加一段，再重跑、推 bible。"""
import json, os, re, sys, glob
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(HERE, '..', '..'))
reg = json.load(open(os.path.join(HERE, '..', 'apps321.json'), encoding='utf8'))
ids = {a['id'] for a in reg['apps']}
items = []; stat = {}
def clean(x): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', str(x or ''))).strip()
def add(app, n, title, text, tail):
    if app not in ids: return
    items.append([app, n, clean(title)[:60], clean(text)[:300], tail]); stat[app] = stat.get(app, 0) + 1
# 1. 聖經講義
for book, repo in reg['books'].items():
    p = os.path.join(R, repo, 'index.html')
    if not os.path.exists(p): print('缺', repo); continue
    m = re.search(r'<script[^>]*id="DATA"[^>]*>([\s\S]*?)</script>', open(p, encoding='utf8').read())
    if not m: print('沒有 DATA', repo); continue
    D = json.loads(m.group(1)); chs = D['ch'] if isinstance(D['ch'], list) else list(D['ch'].values())
    for c in chs:
        parts = [c.get('sub', ''), (c.get('mv') or {}).get('t', '')] + [x[0] for x in (c.get('serm') or {}).get('pts', [])] + [x[1] for x in c.get('sec', [])] + [c.get('truth', '')]   # 重要的放前面，超過 300 字就截掉
        add(repo, int(c['n']), c.get('t', ''), '｜'.join(clean(x) for x in parts if x), '#ch=%d' % int(c['n']))
# 2. 點心系
for repo in ['321truth', '321soul', '321ot', '321devotion']:
    for f in sorted(glob.glob(os.path.join(R, repo, 'data', 'zh-*.json'))):
        try: L = json.load(open(f, encoding='utf8'))
        except Exception: continue
        for x in (L if isinstance(L, list) else []):
            if isinstance(x, dict) and x.get('n') and x.get('t'):
                add(repo, int(x['n']), x['t'], clean(x.get('ref', '')), '#/read/%d' % int(x['n']))
# 3. 落實321
p = os.path.join(R, '321', 'data.zh.index.json')
if os.path.exists(p):
    for u in json.load(open(p, encoding='utf8')).get('units', []):
        for i, l in enumerate(u.get('lessons', [])):
            n = int(re.sub(r'\D', '', l.get('id', '')) or 0)
            add('321', n, l.get('title', ''), clean(l.get('subtitle', '')) + '｜' + clean(u.get('title', '')) + '｜' + ' '.join((l.get('kw') or {}).keys()), '')
# 4. 教會歷史
for f in sorted(glob.glob(os.path.join(R, '321history', 'L*.json'))):
    try: x = json.load(open(f, encoding='utf8'))
    except Exception: continue
    if x.get('n') and x.get('t'): add('321history', int(x['n']), x['t'], clean(x.get('era', '')) + '｜' + clean(x.get('axis', '')) + '｜' + clean(' '.join(x.get('card', []) if isinstance(x.get('card'), list) else [])), '')
# 繁→簡單字對照
try:
    from opencc import OpenCC
    cc = OpenCC('t2s'); chars = sorted({ch for it in items for ch in it[2] + it[3] if '\u3400' <= ch <= '\u9fff'})
    ts = ''.join(a + b for a, b in ((c, cc.convert(c)) for c in chars) if a != b and len(b) == 1 and ord(b) <= 0xFFFF)   # 超出基本平面的字在 JavaScript 佔兩格，會讓後面的配對全部錯位
except Exception as e:
    print('沒有 opencc，沿用舊的對照表：', e)
    try: ts = json.load(open(os.path.join(HERE, '..', 'search321.json'), encoding='utf8')).get('ts', '')
    except Exception: ts = ''
out = {'v': 1, 'ts': ts, 'items': items}
json.dump(out, open(os.path.join(HERE, '..', 'search321.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print('筆數', len(items), '｜App 數', len(stat), '｜對照字', len(ts) // 2, '｜大小', os.path.getsize(os.path.join(HERE, '..', 'search321.json')))
print({k: v for k, v in stat.items() if not k.startswith('321-') and k not in reg['books'].values()})
