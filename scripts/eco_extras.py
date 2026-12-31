#!/usr/bin/env python3
"""apps321.json 的兩份附加資料：成長路徑（path）與書卷表（bk）。
build-apps321.py 產生總表後會呼叫 add()；也可以單獨執行，直接補進現有的 apps321.json：
    python3 scripts/eco_extras.py
成長路徑的分法由主耀確認（2026-12-30 草稿）；要調整就改下面的 PATH。"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
PATH = [
 ('seek', '慕道', '慕道', 'Seeking', '還在認識信仰的朋友', '还在认识信仰的朋友', 'For friends who are exploring the faith',
  ['321gospel', '321seekerlife', '321creation', '321gospelsong', '321Cristmassong', '321xiaozhi'], []),
 ('new', '初信', '初信', 'New believer', '剛信主，建立每天讀經靈修的習慣', '刚信主，建立每天读经灵修的习惯', 'Just believed: build a daily habit of Scripture and devotion',
  ['chendu321', '321', 'bible', '321biblemusic', '321truth', '321soul', '321spirituallife'], []),
 ('disc', '門徒', '门徒', 'Disciple', '深入聖經，在生活各方面操練', '深入圣经，在生活各方面操练', 'Go deep in Scripture and practise it in every part of life',
  ['321ot', '321devotion', '321-O.T.overview', '321N.T.overview', '321life', '321familylife', '321marriagelife', '321worklife', '321churchlife', '321sociallife', '321lovelife', '321overcomer'], ['ot', 'nt']),
 ('serve', '同工', '同工', 'Co-worker', '裝備真理，學習服事', '装备真理，学习服事', 'Be equipped in truth and learn to serve',
  ['321theology', '321theology2', '321theology3', '321theology-parts', '321care', '321pray', '321shepherd', '321mission', '321preaching', '321parents'],['theo']),
 ('lead', '領袖', '领袖', 'Leader', '帶領小組與團隊，建造教會', '带领小组与团队，建造教会', 'Lead groups and teams and build up the church',
  ['321leadership', '235leader', '321seminary', '321leader', '321assistant', '321head', '321helper'], []),
]
# 321學神神學・二十部（321theology-parts/pNN，每一部是獨立的 App；主耀 2026-12-30：也要加入）
PARTS = [('神學導論', '神学导论', 'Prolegomena'), ('聖經論', '圣经论', 'Bibliology'), ('釋經學', '释经学', 'Hermeneutics'), ('聖約論', '圣约论', 'Covenant Theology'),
         ('神論', '神论', 'Theology Proper'), ('三一神論', '三一神论', 'The Trinity'), ('創造論與護理論', '创造论与护理论', 'Creation and Providence'), ('人論', '人论', 'Anthropology'),
         ('罪論', '罪论', 'Hamartiology'), ('苦難神學', '苦难神学', 'Theology of Suffering'), ('基督論', '基督论', 'Christology'), ('救恩論', '救恩论', 'Soteriology'),
         ('屬靈操練', '属灵操练', 'Spiritual Disciplines'), ('聖靈論', '圣灵论', 'Pneumatology'), ('教會論', '教会论', 'Ecclesiology'), ('基督教倫理', '基督教伦理', 'Christian Ethics'),
         ('華人處境神學', '华人处境神学', 'Chinese Contextual Theology'), ('神國論', '神国论', 'The Kingdom of God'), ('末世論', '末世论', 'Eschatology'), ('無己', '无己', 'Selflessness')]
def add_parts(out):
    out['apps'] = [a for a in out['apps'] if a.get('cat') != 'theo']
    out['cats'] = [c for c in out['cats'] if c['id'] != 'theo']
    i = next((k for k, c in enumerate(out['cats']) if c['id'] == 'equip'), len(out['cats']) - 1)
    out['cats'].insert(i + 1, {'id': 'theo', 'zh': '學神神學・二十部', 'zs': '学神神学・二十部', 'en': 'Theology in twenty parts', 'grid': True})
    for n, (zh, zs, en) in enumerate(PARTS, 1):
        out['apps'].append({'id': '321theology-parts/p%02d' % n, 'cat': 'theo', 'zh': '%02d %s' % (n, zh), 'zs': '%02d %s' % (n, zs), 'en': '%02d %s' % (n, en), 'icon': 'icon-192.png',
                            'pre': {'zh': '學神神學', 'zs': '学神神学', 'en': 'Theology'}})   # pre：在「接著上次」這種單獨出現的地方加在名稱前面
# 通用雲端備份（eco321.js 的 sync）開放給哪些 App：App 代號陣列，或 '*'（全部）。先試點，主耀在手機上驗證後再擴大。
SYNC = ['321-php', '321truth']
def add(out, toc):
    add_parts(out)
    out['sync'] = SYNC
    ids = {a['id'] for a in out['apps']}
    out['path'] = [{'id': i, 'zh': z, 'zs': s, 'en': e, 'd': {'zh': dz, 'zs': ds, 'en': de}, 'apps': [x for x in ap if x in ids], 'cats': ct}
                   for i, z, s, e, dz, ds, de, ap, ct in PATH]
    miss = [x for st in PATH for x in st[7] if x not in ids]
    out['bk'] = [[b['id'], b['zh'], b['zs'], b['azh'], b['azs'], b['en'], b['ch']] for b in toc]
    return miss
if __name__ == '__main__':
    p = os.path.join(HERE, '..', 'apps321.json'); out = json.load(open(p, encoding='utf8'))
    toc = json.load(open(os.path.join(HERE, '..', 'toc.json'), encoding='utf8'))
    miss = add(out, toc)
    json.dump(out, open(p, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    print('path', [(s['zh'], len(s['apps'])) for s in out['path']], 'bk', len(out['bk']), 'missing', miss)
