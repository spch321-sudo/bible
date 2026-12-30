#!/usr/bin/env python3
"""產生 321 App 總表 apps321.json（放在 bible repo，各 App 的「更多 321 App」面板都讀這一份）。
新增 App：在 APPS 加一列；講義由 bible/toc.json 與各 repo 自動對出來。"""
import json,os,re
from opencc import OpenCC
cc=OpenCC('t2s'); R='/home/claude'
toc=json.load(open(R+'/bible/toc.json',encoding='utf8'))
CATS=[('daily','每日靈修','Daily devotion'),('bible','聖經','Bible'),('ot','舊約講義','Old Testament notes'),('nt','新約講義','New Testament notes'),
      ('life','生活操練','Life practice'),('gospel','福音與慕道','Gospel & seekers'),('equip','神學與裝備','Theology & training'),
      ('serve','服事','Ministry'),('fellow','團契與小智','Fellowship & Xiaozhi'),('world','認識世界','Knowing the world'),('church','教會專屬版','Church editions')]
# (repo, 類別, 名稱, English, 一句話, English 一句話)
APPS=[
 ('chendu321','daily','晨讀321','321 Morning Devotion','每天一課，落實 321 理念','One lesson a day on living out 321'),
 ('321','daily','落實321','Living Out 321','晨讀 321 的 173 課操練手冊','173 practice lessons that go with Morning Devotion'),
 ('321planner','daily','321每日得勝','321 Daily Victory','每日靈修與計畫，天天得勝','Daily devotion and planning'),
 ('321truth','daily','321真理點心','321 Truth Bites','一天一口真理，短短幾分鐘','A few minutes of truth each day'),
 ('321soul','daily','321心靈快餐','321 Soul Snack','給忙碌的心一份安靜的餵養','Quiet nourishment for a busy heart'),
 ('321ot','daily','321舊約導讀','321 Old Testament Guide','舊約逐章導讀','A chapter-by-chapter guide to the Old Testament'),
 ('321devotion','daily','靈修會主','Meeting the Lord','新約逐章靈修','Chapter-by-chapter devotions through the New Testament'),
 ('321music','daily','321音樂靈修','321 Music Devotion','默想音樂配一篇靈修短文','Meditation music with a short devotional'),
 ('321biblesong','daily','321聖經詩歌靈修','321 Scripture Song Devotion','靜、讀、唱、想、行、禱，用詩歌讀聖經','Read the Bible with songs: be still, read, sing, reflect, act, pray'),
 ('bible','bible','321互動聖經','321 Interactive Bible','讀經、朗讀、畫線、問小智、做美圖','Read, listen, highlight, ask Xiaozhi, make verse cards'),
 ('321biblemusic','bible','321讀經音樂','321 Bible Reading Music','讀經時的背景音樂與朗讀','Background music and read-aloud for Bible reading'),
 ('321-O.T.overview','bible','舊約概論講義','Old Testament Survey','舊約三十九卷的全貌','The big picture of the Old Testament'),
 ('321N.T.overview','bible','新約概論講義','New Testament Survey','新約二十七卷的全貌','The big picture of the New Testament'),
 ('321worldgeo','bible','321世界地理','321 World Geography','聖經地名、地圖與行蹤','Bible places, maps and journeys'),
 ('321life','life','321生命操練','321 Life Practice','每天操練脫去舊人、穿上新人','Daily practice of putting off the old self and putting on the new'),
 ('321healthylife','life','321健康新生活','321 NEW START Healthy Life','NEW START 八大健康原則','The eight NEW START principles of health'),
 ('321spirituallife','life','321屬靈生活','321 Spiritual Life','五十二週屬靈生活操練','52 weeks of spiritual life practice'),
 ('321familylife','life','321家庭生活','321 Family Life','五十二週家庭生活操練','52 weeks of family life practice'),
 ('321marriagelife','life','321婚姻生活','321 Married Life','五十二週婚姻生活操練','52 weeks of married life practice'),
 ('321worklife','life','321職場生活','321 Work Life','五十二週職場生活操練','52 weeks of work life practice'),
 ('321churchlife','life','321教會生活','321 Church Life','五十二週教會生活操練','52 weeks of church life practice'),
 ('321sociallife','life','321社交生活','321 Social Life','五十二週社交生活操練','52 weeks of social life practice'),
 ('321lovelife','life','321戀愛生活','321 Dating Life','五十二週戀愛生活操練','52 weeks of dating life practice'),
 ('321couples','life','321夫妻成長營','321 Couples Growth Camp','夫妻一起成長的營會手冊','A camp handbook for couples growing together'),
 ('321marriage-win','life','321婚姻得勝者','321 Marriage Overcomers','二人成為一體','The two shall become one'),
 ('321couples-together','life','321夫妻同行','321 Couples Together','夫妻同樂會之後的八週跟進','Eight weeks of follow-up after the couples gathering'),
 ('321parenting','life','321親子同行','321 Parenting Together','父母與孩子一起走','Parents and children walking together'),
 ('321overcomer','life','321得勝者','321 Overcomers','無己覺醒，成為得勝者','Awakening to selflessness'),
 ('321seekerlife','gospel','321慕道生活','321 Seeker Life','給慕道朋友的五十二週','52 weeks for those exploring faith'),
 ('321gospel','gospel','321福音同行','321 Gospel Companion','陪朋友認識福音','Walking with a friend toward the gospel'),
 ('321creation','gospel','321萬象見神','321 Creation Speaks','從受造之物認識神','Knowing God through what He has made'),
 ('321gospelsong','gospel','福音詩歌','Gospel Songs','觸動心弦的福音詩歌','Gospel songs that touch the heart'),
 ('321Cristmassong','gospel','聖誕詩歌','Christmas Songs','以馬內利・聖誕音樂祝福卡','Emmanuel: Christmas music blessing cards'),
 ('321theology','equip','321學神神學（一）','321 Theology I','系統神學第一冊','Systematic theology, volume one'),
 ('321theology2','equip','321學神神學（二）','321 Theology II','系統神學第二冊','Systematic theology, volume two'),
 ('321theology3','equip','321學神神學（三）','321 Theology III','系統神學第三冊','Systematic theology, volume three'),
 ('321theology-parts','equip','321學神神學・二十部書架','321 Theology: the 20-part shelf','學神神學分成二十部，一部一部讀','Theology in twenty parts, one at a time'),
 ('321seminary','equip','321學神院','321 Seminary','課程、學習小家與學習紀錄','Courses, study groups and records'),
 ('321student','equip','321學神院學員','321 Seminary: Student','學員手冊','Handbook for students'),
 ('321leader','equip','321學神院小家長','321 Seminary: Group Leader','小家長手冊','Handbook for group leaders'),
 ('321assistant','equip','321學神院助教','321 Seminary: Teaching Assistant','助教手冊','Handbook for teaching assistants'),
 ('321head','equip','321學神院負責人','321 Seminary: Director','負責人手冊','Handbook for directors'),
 ('321history','equip','321教會歷史','321 Church History','兩千年教會歷史','Two thousand years of church history'),
 ('321leadership','equip','321領導力','321 Leadership','321 建造・教會領導力','Building on 321: church leadership'),
 ('235leader','equip','帶領235小組','Leading a 235 Group','組長必讀','Required reading for group leaders'),
 ('321parents','equip','屬靈父母手冊','Spiritual Parents Handbook','作屬靈父母、帶屬靈兒女','Being spiritual parents'),
 ('321shepherd','serve','321牧養服事','321 Shepherding','牧養的服事手冊','A handbook for shepherding'),
 ('321pray','serve','321禱告服事','321 Prayer Ministry','禱告的服事手冊','A handbook for prayer ministry'),
 ('321preaching','serve','321講道服事','321 Preaching','講道的服事手冊','A handbook for preaching'),
 ('321care','serve','321愛的關懷','321 Loving Care','探訪與關懷','Visiting and caring'),
 ('321mission','serve','321宣教服事','321 Missions','宣教的服事手冊','A handbook for missions'),
 ('321helper','serve','321牧會助理','321 Pastoral Assistant','牧者的日常助手','A daily helper for pastors'),
 ('321steward','serve','321管家','321 Steward','共用帳號與資料管理','Shared account and data'),
 ('321fellowship','fellow','國度321空中團契','Kingdom 321 Air Fellowship','聚會、小家、奉獻與 321 App','Meetings, small groups, giving and the 321 apps'),
 ('321xiaozhi','fellow','小智問答','Ask Xiaozhi','有問題，問小智','Have a question? Ask Xiaozhi'),
 ('321worldhistory','world','321世界歷史','321 World History','從神的眼光看世界歷史','World history in the light of God'),
 ('321civilization','world','321人類文明史','321 History of Civilization','人類文明的來龍去脈','How human civilization unfolded'),
 ('321lifehistory','world','321生活文明史','321 History of Daily Life','食衣住行育樂的故事','The story of food, clothing, shelter and more'),
 ('321universe','world','321認識宇宙','321 Knowing the Universe','諸天述說神的榮耀','The heavens declare the glory of God'),
 ('321language','world','語言學習通','Language Learning','學語言的小幫手','A helper for learning languages'),
# 主耀 2026-12-30：先不要加入　('TWFC','church','挹芬結果','Bearing Fruit (TWFC)','十二課認識貴格會','Twelve lessons on the Friends Church'),
# 主耀 2026-12-30：先不要加入　('321Xinpu','church','新埔家','Xinpu Home','貴格會新埔教會的專屬 App','The app of Xinpu Friends Church'),
# 主耀 2026-12-30：教會專屬版先不要加入　('321planner-twfc','church','321每日得勝（台灣貴格會聯會版）','321 Daily Victory (TWFC edition)','每日靈修與計畫','Daily devotion and planning'),
# 主耀 2026-12-30：教會專屬版先不要加入　('321planner-xinpu','church','321每日得勝（新埔教會版）','321 Daily Victory (Xinpu edition)','每日靈修與計畫','Daily devotion and planning'),
# 主耀 2026-12-30：教會專屬版先不要加入　('321healthylife-twfc','church','321健康新生活（台灣貴格會聯會版）','321 Healthy Life (TWFC edition)','NEW START 八大健康原則','The eight NEW START principles of health'),
# 主耀 2026-12-30：教會專屬版先不要加入　('321HealthyLife_SP','church','321健康新生活（新埔教會版）','321 Healthy Life (Xinpu edition)','NEW START 八大健康原則','The eight NEW START principles of health'),
]
SPECIAL={'Mark':'321mark','Romans':'321romans','Revelation':'321revelation','1Peter':'321-1pe','Nahum':'321nahum'}
def icon_of(repo):
    d=R+'/'+repo
    if not os.path.isdir(d): d=R+'/'+repo.lower()
    for mf in ['manifest.json','manifest.webmanifest','site.webmanifest']:
        p=d+'/'+mf
        if os.path.exists(p):
            try:
                m=json.load(open(p,encoding='utf8'));ics=m.get('icons') or []
                ic=[i for i in ics if '192' in str(i.get('sizes',''))] or ics
                if ic:
                    src=ic[0]['src'].split('?')[0].lstrip('./')
                    sparse=os.path.exists(d+'/.git/info/sparse-checkout')
                    if os.path.exists(d+'/'+src) or (sparse and '/' in src): return src   # 精簡下載的 repo 沒有子資料夾，照 manifest 寫的用
            except Exception: pass
    for c in ['icon-192.png','icons/icon-192.png','img/icon192.png','apple-touch-icon.png','icon-180.png','icon.png','img/icon.png','icon-512.png']:
        if os.path.exists(d+'/'+c): return c
    return ''
# 講義：用各 repo 的 manifest 名稱對卷名
name2repo={}
for d in os.listdir(R):
    p=next((R+'/'+d+'/'+f for f in ['manifest.json','manifest.webmanifest','site.webmanifest'] if os.path.exists(R+'/'+d+'/'+f)),None)
    ix=R+'/'+d+'/index.html'
    if p and os.path.exists(ix) and os.path.getsize(ix)>20000:
        try: n=json.load(open(p,encoding='utf8')).get('name','')
        except Exception: continue
        m=re.match(r'^(.+?)(講義|讲义)$',n.strip())
        if m and d not in {x[0] for x in APPS}: name2repo.setdefault(m.group(1),d)
apps=[];books={};miss=[]
for repo,cat,zh,en,dz,de in APPS:
    apps.append({'id':repo,'cat':cat,'zh':zh,'zs':cc.convert(zh),'en':en,'d':{'zh':dz,'zs':cc.convert(dz),'en':de},'icon':icon_of(repo)})
    if repo=='321theology-parts': apps[-1]['icon']='../321theology/icon-192.png'   # 這個 App 自己沒有圖示，借用學神神學的
    if not apps[-1]['icon']: miss.append(repo)
for b in toc:
    repo=SPECIAL.get(b['id']) or name2repo.get(b['zh']) or name2repo.get(b['zs'])
    if not repo or not os.path.isdir(R+'/'+repo): miss.append('BOOK '+b['id']);continue
    apps.append({'id':repo,'cat':b['t'],'zh':b['zh']+'講義','zs':b['zs']+'讲义','en':b['en']+' Notes','book':b['id'],'icon':icon_of(repo)})
    books[b['id']]=repo
out={'v':1,'cats':[{'id':i,'zh':z,'zs':cc.convert(z),'en':e} for i,z,e in CATS],'apps':apps,'books':books}
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import eco_extras   # 成長路徑與書卷表
miss+=['PATH '+x for x in eco_extras.add(out,toc)]
json.dump(out,open(R+'/bible/apps321.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print(len(apps),'apps;',len(books),'books; missing:',miss)
