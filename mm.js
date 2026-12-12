/* 321互動聖經 — 默想音樂（mm.js）
   邊讀聖經邊聽默想音樂。播放功能仿照 321音樂靈修：上一首／下一首、連續播放、單曲循環、進度、
   睡眠定時（淡出）、音量、鎖屏控制。音檔放在 meditation/（mp3 128 kbps），同源載入。
   全部是外掛：不改宿主函式；唯一的掛鉤是閱讀工具列的 #rdMm 按鈕（呼叫 MM321.open()）。
   朗讀（TTS）開始時音樂自動降低音量，朗讀結束再恢復。
   加歌：把 mp3 放進 meditation/，在下方 SERIES 補一筆（f＝檔名）。 */
(function(){
'use strict';
if (window.MM321) return;
var DIR = 'meditation/';
var SERIES = 
[{"id":"shepherd","n":"安歇在牧者懷中","ns":"安歇在牧者怀中","ne":"Resting in the Shepherd’s Arms","inst":"排笛與鋼琴二重奏（弦樂四重奏與豎琴輕輕襯底）","insts":"排笛与钢琴二重奏（弦乐四重奏与竖琴轻轻衬底）","inste":"Pan flute and piano duo (string quartet and harp)","tr":[{"no":1,"f":"shepherd-01.mp3","n":"耶和華是我的牧者","ns":"耶和华是我的牧者","ne":"The LORD Is My Shepherd","ref":"詩篇 23:1","rs":"诗篇 23:1","v":"耶和華是我的牧者，我必不至缺乏。","vs":"耶和华是我的牧者，我必不至缺乏。","mood":"牧人的呼喚、不再缺乏","ms":"牧人的呼唤、不再缺乏","me":"The shepherd’s call, lacking nothing"},{"no":2,"f":"shepherd-02.mp3","n":"青草地","ns":"青草地","ne":"Green Pastures","ref":"詩篇 23:2","rs":"诗篇 23:2","v":"他使我躺臥在青草地上。","vs":"他使我躺卧在青草地上。","mood":"躺臥、放鬆","ms":"躺卧、放松","me":"Lying down, relaxing"}]},{"id":"sleep","n":"安然躺下","ns":"安然躺下","ne":"Lying Down in Peace","inst":"豎琴與鋼琴","insts":"竖琴与钢琴","inste":"Harp and piano","tr":[{"no":1,"f":"sleep-01.mp3","n":"安然躺下","ns":"安然躺下","ne":"I Will Lie Down in Peace","ref":"詩篇 4:8","rs":"诗篇 4:8","v":"我必安然躺下睡覺，因為獨有你耶和華使我安然居住。","vs":"我必安然躺下睡觉，因为独有你耶和华使我安然居住。","mood":"夜幕低垂、放下一天","ms":"夜幕低垂、放下一天","me":"Dusk, laying down the day"}]},{"id":"praise","n":"獻上讚美","ns":"献上赞美","ne":"Offering Praise","inst":"長笛與鋼琴（弦樂四重奏與豎琴輕輕襯底）","insts":"长笛与钢琴（弦乐四重奏与竖琴轻轻衬底）","inste":"Flute and piano (string quartet and harp)","tr":[{"no":1,"f":"praise-01.mp3","n":"凡有氣息的都要讚美","ns":"凡有气息的都要赞美","ne":"Let Everything That Has Breath","ref":"詩篇 150:6","rs":"诗篇 150:6","v":"凡有氣息的都要讚美耶和華！你們要讚美耶和華！","vs":"凡有气息的都要赞美耶和华！你们要赞美耶和华！","mood":"開口讚美","ms":"开口赞美","me":"Opening our mouths in praise"},{"no":2,"f":"praise-02.mp3","n":"稱頌他的聖名","ns":"称颂他的圣名","ne":"Bless His Holy Name","ref":"詩篇 103:1","rs":"诗篇 103:1","v":"我的心哪，你要稱頌耶和華！我的全心，也要稱頌他的聖名！","vs":"我的心哪，你要称颂耶和华！我的全心，也要称颂他的圣名！","mood":"從心裡發出","ms":"从心里发出","me":"From the heart"},{"no":4,"f":"praise-04.mp3","n":"向拯救我們的磐石歡呼","ns":"向拯救我们的磐石欢呼","ne":"Shout to the Rock of Our Salvation","ref":"詩篇 95:1","rs":"诗篇 95:1","v":"來啊，我們要向耶和華歌唱，向拯救我們的磐石歡呼！","vs":"来啊，我们要向耶和华歌唱，向拯救我们的磐石欢呼！","mood":"明亮的歡唱","ms":"明亮的欢唱","me":"Bright singing"},{"no":5,"f":"praise-05.mp3","n":"以聖潔的禮服敬拜","ns":"以圣洁的礼服敬拜","ne":"Worship in Holy Attire","ref":"詩篇 29:2","rs":"诗篇 29:2","v":"要將耶和華的名所當得的榮耀歸給他，以聖潔的禮服敬拜耶和華。","vs":"要将耶和华的名所当得的荣耀归给他，以圣洁的礼服敬拜耶和华。","mood":"莊重、敬畏","ms":"庄重、敬畏","me":"Solemn and reverent"},{"no":6,"f":"praise-06.mp3","n":"你的名何其美","ns":"你的名何其美","ne":"How Majestic Is Your Name","ref":"詩篇 8:1","rs":"诗篇 8:1","v":"耶和華我們的主啊，你的名在全地何其美！你將你的榮耀彰顯於天。","vs":"耶和华我们的主啊，你的名在全地何其美！你将你的荣耀彰显于天。","mood":"驚嘆","ms":"惊叹","me":"Wonder"},{"no":7,"f":"praise-07.mp3","n":"諸天述說神的榮耀","ns":"诸天述说神的荣耀","ne":"The Heavens Declare God’s Glory","ref":"詩篇 19:1","rs":"诗篇 19:1","v":"諸天述說神的榮耀；穹蒼傳揚他的手段。","vs":"诸天述说神的荣耀；穹苍传扬他的手段。","mood":"寬廣、開闊","ms":"宽广、开阔","me":"Wide and open"},{"no":8,"f":"praise-08.mp3","n":"永永遠遠稱頌你的名","ns":"永永远远称颂你的名","ne":"I Will Praise Your Name Forever","ref":"詩篇 145:1","rs":"诗篇 145:1","v":"我的神我的王啊，我要尊崇你；我要永永遠遠稱頌你的名。","vs":"我的神我的王啊，我要尊崇你；我要永永远远称颂你的名。","mood":"堅定、穩固","ms":"坚定、稳固","me":"Firm and steady"},{"no":9,"f":"praise-09.mp3","n":"慈愛比生命更好","ns":"慈爱比生命更好","ne":"Your Love Is Better Than Life","ref":"詩篇 63:3","rs":"诗篇 63:3","v":"因你的慈愛比生命更好，我的嘴唇要頌讚你。","vs":"因你的慈爱比生命更好，我的嘴唇要颂赞你。","mood":"深深的感動","ms":"深深的感动","me":"Deeply moved"},{"no":10,"f":"praise-10.mp3","n":"頌讚歸給坐寶座的和羔羊","ns":"颂赞归给坐宝座的和羔羊","ne":"Praise to the One on the Throne and the Lamb","ref":"啟示錄 5:13","rs":"启示录 5:13","v":"願頌讚、尊貴、榮耀、權勢，都歸給坐寶座的和羔羊，直到永永遠遠！","vs":"愿颂赞、尊贵、荣耀、权势，都归给坐宝座的和羔羊，直到永永远远！","mood":"光亮、榮耀","ms":"光亮、荣耀","me":"Radiant glory"}]}]
;
var KEY = 'ib_mm1';
var ST = { vol: 0.7, mode: 'auto', sid: SERIES[0].id, cur: null };   /* mode: auto 連續／one 單曲循環／stop 播完停止 */
try { var sv = JSON.parse(localStorage.getItem(KEY) || '{}'); if (sv.vol >= 0 && sv.vol <= 1) ST.vol = sv.vol; if (/^(auto|one|stop)$/.test(sv.mode)) ST.mode = sv.mode; if (sv.sid) ST.sid = sv.sid; } catch (e) { }
function save() { try { localStorage.setItem(KEY, JSON.stringify({ vol: ST.vol, mode: ST.mode, sid: ST.sid })); } catch (e) { } }

/* ---------- 小工具 ---------- */
function T(zh, zs, en) { try { if (typeof L3 === 'function') return L3(zh, zs, en); } catch (e) { } return zh; }
function lg() { try { var l = state.lang; if (l === 'zh') return 'zh'; if (l === 'zs') return 'zs'; } catch (e) { } return 'en'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function fmt(t) { t = Math.floor(t || 0); return Math.floor(t / 60) + ':' + pad(t % 60); }
function pick(o, k) { var l = lg(); return l === 'zs' ? (o[k + 's'] || o[k]) : l === 'en' ? (o[k + 'e'] || o[k]) : o[k]; }
function sName(s) { var l = lg(); return l === 'zs' ? s.ns : l === 'en' ? (s.ne || s.n) : s.n; }
function sInst(s) { var l = lg(); return l === 'zs' ? s.insts : l === 'en' ? (s.inste || s.inst) : s.inst; }
function tName(t) { var l = lg(); return l === 'zs' ? t.ns : l === 'en' ? (t.ne || t.n) : t.n; }
function tMood(t) { var l = lg(); return l === 'zs' ? t.ms : l === 'en' ? (t.me || t.mood) : t.mood; }
function tRef(t) {
  var l = lg(); if (l === 'zs') return t.rs;
  if (l !== 'en') return t.ref;
  return t.ref.replace('詩篇', 'Psalm').replace('啟示錄', 'Revelation');
}
function tVerse(t) { var l = lg(); return l === 'zs' ? t.vs : l === 'zh' ? t.v : ''; }   /* 經文只放和合本；其他語言只顯示出處 */
function ser(id) { for (var i = 0; i < SERIES.length; i++) if (SERIES[i].id === id) return SERIES[i]; return SERIES[0]; }
function track(sid, i) { var s = ser(sid); return s.tr[i]; }
function toastMsg(m) { try { toast(m); } catch (e) { } }

/* ---------- 單一 <audio>（iPhone：play() 要在點擊當下同步呼叫） ---------- */
var au = null, playing = false, duck = false, timer = { end: 0, tick: null, vol: null, afterTrack: false };
function el() {
  if (au) return au;
  au = document.createElement('audio');
  au.preload = 'none'; au.playsInline = true;
  au.setAttribute('playsinline', ''); au.setAttribute('webkit-playsinline', '');
  au.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';
  au.id = 'mmAudio';
  document.body.appendChild(au);
  au.onplay = function () { playing = true; msSet(); paint(); };
  au.onpause = function () { playing = false; paint(); };
  au.onerror = function () { if (au.getAttribute('data-k')) toastMsg(T('音檔載入失敗，請稍後再試', '音频载入失败，请稍后再试', 'The audio failed to load. Please try again.')); playing = false; paint(); };
  au.ontimeupdate = function () { paintTime(); };
  au.onloadedmetadata = function () { paintTime(); };
  au.onended = function () {
    playing = false;
    if (timer.afterTrack) { timer.afterTrack = false; paint(); toastMsg(T('定時結束，音樂已停止', '定时结束，音乐已停止', 'Timer finished — music stopped')); return; }
    if (ST.mode === 'one') { au.currentTime = 0; var p = au.play(); if (p && p['catch']) p['catch'](function () { }); return; }
    if (ST.mode === 'auto') { if (!step(1, true)) { toastMsg(T('這個系列播完了', '这个系列播完了', 'End of this series')); } }
    paint();
  };
  applyVol();
  return au;
}
function applyVol() { if (!au) return; try { au.volume = Math.max(0, Math.min(1, ST.vol * (duck ? 0.22 : 1))); } catch (e) { } }

/* ---------- 載入／播放 ---------- */
function load(sid, i, auto) {
  var s = ser(sid); if (i < 0 || i >= s.tr.length) return false;
  ST.cur = { sid: sid, i: i }; ST.sid = sid; save();
  var a = el(), k = sid + i;
  if (a.getAttribute('data-k') !== k) { a.setAttribute('data-k', k); a.src = DIR + s.tr[i].f; }
  if (auto) { var p = a.play(); if (p && p['catch']) p['catch'](function (e) { if (e && e.name !== 'AbortError') { playing = false; paint(); } }); }
  msSet(); paint(); return true;
}
function toggle() {
  if (!ST.cur) { load(ST.sid, 0, true); return; }
  var a = el(); if (!a.getAttribute('data-k')) { load(ST.cur.sid, ST.cur.i, true); return; }
  if (a.paused) { var p = a.play(); if (p && p['catch']) p['catch'](function () { }); } else a.pause();
}
function step(d, quiet) {
  if (!ST.cur) return false; var s = ser(ST.cur.sid), n = ST.cur.i + d;
  if (n < 0 || n >= s.tr.length) { if (!quiet) toastMsg(T(d > 0 ? '已經是最後一首' : '已經是第一首', d > 0 ? '已经是最后一首' : '已经是第一首', d > 0 ? 'This is the last piece' : 'This is the first piece')); return false; }
  load(ST.cur.sid, n, true); return true;
}
function stopAll() {
  if (au) { try { au.pause(); } catch (e) { } au.removeAttribute('src'); au.removeAttribute('data-k'); try { au.load(); } catch (e) { } }
  ST.cur = null; playing = false; clearTimer(true); paint();
  try { if ('mediaSession' in navigator) { navigator.mediaSession.playbackState = 'none'; } } catch (e) { }
}

/* ---------- 鎖屏／耳機控制 ---------- */
function msSet() {
  if (!('mediaSession' in navigator) || !ST.cur) return;
  try {
    var s = ser(ST.cur.sid), t = track(ST.cur.sid, ST.cur.i);
    navigator.mediaSession.metadata = new MediaMetadata({ title: tName(t), artist: T('默想音樂', '默想音乐', 'Meditation music') + '・' + sName(s), album: T('321互動聖經', '321互动圣经', '321 Interactive Bible'), artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] });
    navigator.mediaSession.playbackState = 'playing';
    var H = function (n, f) { try { navigator.mediaSession.setActionHandler(n, f); } catch (e) { } };
    H('play', function () { toggle(); }); H('pause', function () { toggle(); });
    H('previoustrack', function () { step(-1); }); H('nexttrack', function () { step(1); });
    H('seekto', function (d) { if (au && d && d.seekTime != null) au.currentTime = d.seekTime; });
    H('stop', null);
  } catch (e) { }
}

/* ---------- 睡眠定時 ---------- */
function clearTimer(silent) { clearTimeout(timer.tick); clearInterval(timer.vol); timer.end = 0; timer.afterTrack = false; if (!silent) paint(); }
function setTimer(min) {
  clearTimer(true);
  if (min === 'track') { timer.afterTrack = true; toastMsg(T('這一首播完就停止', '这一首播完就停止', 'Stops after this piece')); paint(); return; }
  if (!min) { toastMsg(T('已取消定時', '已取消定时', 'Timer cancelled')); paint(); return; }
  timer.end = Date.now() + min * 60000;
  toastMsg(T('將在 ' + min + ' 分鐘後淡出停止', '将在 ' + min + ' 分钟后淡出停止', 'Fades out and stops in ' + min + ' min'));
  var loop = function () {
    var left = timer.end - Date.now();
    if (left <= 0) { fadeOut(); return; }
    var e = document.getElementById('mmLeft'); if (e) e.textContent = Math.ceil(left / 60000) + T(' 分', ' 分', ' min');
    timer.tick = setTimeout(loop, 15000);
  };
  loop(); paint();
}
function fadeOut() {
  timer.end = 0; if (!au) { paint(); return; }
  var start = ST.vol, v = start;
  timer.vol = setInterval(function () {
    v -= start / 15;
    if (v <= 0.01) { clearInterval(timer.vol); try { au.pause(); } catch (e) { } ST.vol = start; applyVol(); paint(); return; }
    try { au.volume = Math.max(0, v * (duck ? 0.22 : 1)); } catch (e) { }
  }, 1000);
}

/* ---------- 朗讀時自動降低音量 ---------- */
setInterval(function () {
  var want = false;
  try { want = !!(typeof spk !== 'undefined' && spk && spk.on && !spk.paused); } catch (e) { }
  if (want !== duck) { duck = want; if (!timer.vol) applyVol(); }
}, 700);

/* ---------- 畫面 ---------- */
var css = document.createElement('style');
css.textContent = [
  '#mmBar{position:fixed;left:8px;right:8px;bottom:calc(var(--tabbar-h,62px) + env(safe-area-inset-bottom) + 8px);z-index:60;display:none;align-items:center;gap:6px;padding:6px 8px 6px 12px;background:var(--surface,#fff);color:var(--ink);border:1px solid var(--border-strong,#C6B48C);border-radius:14px;box-shadow:0 6px 22px rgba(0,0,0,.22);max-width:620px;margin:0 auto}',
  '#mmBar.on{display:flex}',
  '#mmBar .mi{flex:1;min-width:0;cursor:pointer;line-height:1.35}',
  '#mmBar .mi b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '#mmBar .mi span{display:block;font-size:11.5px;color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '#mmBar button{width:36px;height:36px;border-radius:50%;border:1px solid var(--border-strong,#C6B48C);background:var(--bg,#fff);color:var(--ink);font-size:15px;cursor:pointer;padding:0}',
  '#mmBar .pp{background:var(--gold,#96682A);border-color:var(--gold,#96682A);color:#fff}',
  '#mmBar .pg{position:absolute;left:12px;right:12px;bottom:0;height:2px;background:transparent}',
  '#mmBar .pg i{display:block;height:2px;width:0;background:var(--gold,#96682A);border-radius:2px}',
  '#mmMask{position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}',
  '#mmMask .mmcard{background:var(--surface,#fff);color:var(--ink);width:100%;max-width:640px;max-height:88vh;max-height:88dvh;overflow:auto;border-radius:18px 18px 0 0;padding:16px 18px calc(18px + env(safe-area-inset-bottom))}',
  '#mmMask h3{margin:0;font-size:17px}',
  '#mmMask .mm-x{float:right;border:1px solid var(--border-strong,#C6B48C);background:var(--bg,#fff);color:var(--ink);border-radius:9px;height:34px;min-width:34px;font-size:15px;cursor:pointer}',
  '#mmMask .mm-note{font-size:12.5px;line-height:1.7;color:var(--ink-soft);margin:6px 0 10px}',
  '#mmMask .mm-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}',
  '#mmMask .mm-chip{border:1px solid var(--border-strong,#C6B48C);background:var(--bg,#fff);color:var(--ink);border-radius:999px;padding:5px 12px;font-size:13px;cursor:pointer}',
  '#mmMask .mm-chip.on{background:var(--gold,#96682A);border-color:var(--gold,#96682A);color:#fff}',
  '#mmMask .mm-now{border:1px solid var(--border,#DCCEAC);border-radius:14px;padding:12px 14px;margin:8px 0;background:var(--bg,#fff)}',
  '#mmMask .mm-now b{display:block;font-size:17px}',
  '#mmMask .mm-now .ref{font-size:12.5px;color:var(--gold,#96682A);margin-top:2px}',
  '#mmMask .mm-now .vs{font-size:14px;line-height:1.8;margin:6px 0 2px;color:var(--ink)}',
  '#mmMask .mm-seek{display:flex;align-items:center;gap:8px;margin:8px 0 2px;font-size:12px;color:var(--ink-soft)}',
  '#mmMask .mm-seek input{flex:1;accent-color:var(--gold,#96682A)}',
  '#mmMask .mm-ctl{display:flex;justify-content:center;align-items:center;gap:14px;margin:6px 0}',
  '#mmMask .mm-ctl button{width:46px;height:46px;border-radius:50%;border:1px solid var(--border-strong,#C6B48C);background:var(--bg,#fff);color:var(--ink);font-size:18px;cursor:pointer;padding:0}',
  '#mmMask .mm-ctl .pp{width:56px;height:56px;background:var(--gold,#96682A);border-color:var(--gold,#96682A);color:#fff;font-size:22px}',
  '#mmMask .mm-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}',
  '#mmMask .mm-vol{display:flex;align-items:center;gap:8px;font-size:13px;margin:8px 0}',
  '#mmMask .mm-vol input{flex:1;accent-color:var(--gold,#96682A)}',
  '#mmMask ol{list-style:none;margin:6px 0 0;padding:0}',
  '#mmMask li{display:flex;align-items:center;gap:10px;padding:9px 6px;border-top:1px solid var(--border,#DCCEAC);cursor:pointer}',
  '#mmMask li .no{width:26px;text-align:center;font-size:13px;color:var(--ink-faint)}',
  '#mmMask li .tt{flex:1;min-width:0;line-height:1.4}',
  '#mmMask li .tt b{display:block;font-size:15px}',
  '#mmMask li .tt em{display:block;font-style:normal;font-size:12px;color:var(--ink-soft)}',
  '#mmMask li.cur .tt b{color:var(--gold,#96682A)}',
  '#mmMask li .eq{font-size:14px;width:20px;text-align:center}'
].join('\n');
document.head.appendChild(css);

function bar() {
  var b = document.getElementById('mmBar');
  if (!b) {
    b = document.createElement('div'); b.id = 'mmBar';
    b.onclick = function (e) {
      var t = e.target.closest('button'); 
      if (t) { if (t.id === 'mmbP') toggle(); else if (t.id === 'mmbN') step(1); else if (t.id === 'mmbX') stopAll(); return; }
      if (e.target.closest('.mi')) open();
    };
    document.body.appendChild(b);
  }
  return b;
}
function paintBar() {
  var b = bar();
  if (!ST.cur) { b.className = ''; b.innerHTML = ''; return; }
  var s = ser(ST.cur.sid), t = track(ST.cur.sid, ST.cur.i);
  b.className = 'on';
  b.innerHTML = '<div class="mi"><b>🎧 ' + esc(tName(t)) + '</b><span>' + esc(sName(s)) + '・' + esc(tRef(t)) + '</span></div>' +
    '<button id="mmbP" class="pp" aria-label="' + esc(T('播放或暫停', '播放或暂停', 'Play or pause')) + '">' + (playing ? '⏸' : '▶') + '</button>' +
    '<button id="mmbN" aria-label="' + esc(T('下一首', '下一首', 'Next')) + '">⏭</button>' +
    '<button id="mmbX" aria-label="' + esc(T('關閉音樂', '关闭音乐', 'Close music')) + '">✕</button>' +
    '<div class="pg"><i id="mmbG"></i></div>';
  paintTime();
}
function paintTime() {
  if (!au) return; var d = au.duration, c = au.currentTime;
  var g = document.getElementById('mmbG'); if (g && d) g.style.width = Math.min(100, c / d * 100) + '%';
  var sk = document.getElementById('mmSeek');
  if (sk && d && !sk.getAttribute('data-d')) sk.value = Math.round(c / d * 1000);
  var a = document.getElementById('mmCur'); if (a) a.textContent = fmt(c);
  var z = document.getElementById('mmDur'); if (z) z.textContent = d ? fmt(d) : '--:--';
}
function paint() {
  paintBar();
  var tb = document.getElementById('rdMm'); if (tb) tb.classList.toggle('on', !!ST.cur);
  var m = document.getElementById('mmMask'); if (m) paintSheet(m);
}

function modeLabel() {
  return ST.mode === 'auto' ? T('🔁 連續播放', '🔁 连续播放', '🔁 Play on') : ST.mode === 'one' ? T('🔂 單曲循環', '🔂 单曲循环', '🔂 Repeat one') : T('⏹ 播完停止', '⏹ 播完停止', '⏹ Stop at end');
}
function timerLabel() {
  if (timer.end) return T('😴 定時 ', '😴 定时 ', '😴 Timer ') + '<span id="mmLeft">' + Math.max(1, Math.ceil((timer.end - Date.now()) / 60000)) + T(' 分', ' 分', ' min') + '</span>';
  if (timer.afterTrack) return T('😴 播完這首停止', '😴 播完这首停止', '😴 Stop after this piece');
  return T('😴 睡眠定時', '😴 睡眠定时', '😴 Sleep timer');
}
function paintSheet(m) {
  var card = m.querySelector('.mmcard'); if (!card) return;
  var keepScroll = card.scrollTop;
  var cur = ST.cur, s = ser(ST.sid);
  var h = '<button class="mm-x" id="mmX" aria-label="' + esc(T('關閉', '关闭', 'Close')) + '">✕</button><h3>🎧 ' + esc(T('默想音樂', '默想音乐', 'Meditation music')) + '</h3>' +
    '<div class="mm-note">' + esc(T('一邊讀聖經，一邊在安靜的音樂裡默想。關掉這個視窗，音樂仍會繼續播放；朗讀經文時音樂會自動變小聲。', '一边读圣经，一边在安静的音乐里默想。关掉这个窗口，音乐仍会继续播放；朗读经文时音乐会自动变小声。', 'Read the Bible while meditating to quiet music. Close this window and the music keeps playing; it lowers automatically while the Bible is read aloud.')) + '</div>';
  if (cur) {
    var cs = ser(cur.sid), ct = track(cur.sid, cur.i), v = tVerse(ct);
    h += '<div class="mm-now"><b>' + esc(tName(ct)) + '</b><div class="ref">' + esc(sName(cs)) + '・' + esc(tRef(ct)) + '・' + esc(tMood(ct)) + '</div>' + (v ? '<div class="vs">' + esc(v) + '</div>' : '') +
      '<div class="mm-seek"><span id="mmCur">0:00</span><input id="mmSeek" type="range" min="0" max="1000" value="0" aria-label="' + esc(T('播放進度', '播放进度', 'Progress')) + '"><span id="mmDur">--:--</span></div>' +
      '<div class="mm-ctl"><button id="mmP0" aria-label="' + esc(T('上一首', '上一首', 'Previous')) + '">⏮</button><button id="mmPP" class="pp" aria-label="' + esc(T('播放或暫停', '播放或暂停', 'Play or pause')) + '">' + (playing ? '⏸' : '▶') + '</button><button id="mmN0" aria-label="' + esc(T('下一首', '下一首', 'Next')) + '">⏭</button></div>' +
      '<div class="mm-row"><button class="mm-chip" id="mmMode">' + modeLabel() + '</button><button class="mm-chip" id="mmTimer">' + timerLabel() + '</button></div>' +
      '<div class="mm-vol"><span>🔈</span><input id="mmVol" type="range" min="0" max="100" value="' + Math.round(ST.vol * 100) + '" aria-label="' + esc(T('音量', '音量', 'Volume')) + '"><span>🔊</span></div></div>';
  } else {
    h += '<div class="mm-row"><button class="mm-chip" id="mmMode">' + modeLabel() + '</button><button class="mm-chip" id="mmTimer">' + timerLabel() + '</button></div>';
  }
  h += '<div class="mm-tabs">' + SERIES.map(function (x) { return '<button class="mm-chip' + (x.id === ST.sid ? ' on' : '') + '" data-s="' + x.id + '">' + esc(sName(x)) + '</button>'; }).join('') + '</div>' +
    '<div class="mm-note" style="margin-top:0">' + esc(sInst(s)) + '</div><ol>' +
    s.tr.map(function (t, i) {
      var on = cur && cur.sid === s.id && cur.i === i;
      return '<li data-i="' + i + '" class="' + (on ? 'cur' : '') + '"><span class="no">' + pad(t.no) + '</span><span class="tt"><b>' + esc(tName(t)) + '</b><em>' + esc(tRef(t)) + '・' + esc(tMood(t)) + '</em></span><span class="eq">' + (on ? (playing ? '🔊' : '⏸') : '▶') + '</span></li>';
    }).join('') + '</ol>';
  card.innerHTML = h; card.scrollTop = keepScroll; paintTime();
}
function timerMenu() {
  var d = document.createElement('div'); d.id = 'mmTM';
  d.style.cssText = 'position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:20px';
  var opts = [15, 30, 45, 60, 90];
  d.innerHTML = '<div style="background:var(--surface,#fff);color:var(--ink);border-radius:16px;padding:16px 18px;max-width:360px;width:100%"><b style="font-size:16px">' + esc(T('睡眠定時', '睡眠定时', 'Sleep timer')) + '</b><div class="mm-note" style="font-size:12.5px;color:var(--ink-soft);margin:6px 0 10px">' + esc(T('時間到音樂會慢慢淡出再停止。', '时间到音乐会慢慢淡出再停止。', 'The music fades out slowly, then stops.')) + '</div><div class="mm-tabs" style="display:flex;gap:6px;flex-wrap:wrap">' +
    opts.map(function (n) { return '<button class="mm-chip" data-t="' + n + '">' + n + T(' 分鐘', ' 分钟', ' min') + '</button>'; }).join('') +
    '<button class="mm-chip" data-t="track">' + esc(T('播完這首', '播完这首', 'After this piece')) + '</button><button class="mm-chip" data-t="0">' + esc(T('取消定時', '取消定时', 'Cancel timer')) + '</button></div></div>';
  d.onclick = function (e) {
    var b = e.target.closest('[data-t]');
    if (b) { var v = b.getAttribute('data-t'); setTimer(v === 'track' ? 'track' : +v); d.remove(); return; }
    if (e.target === d) d.remove();
  };
  document.body.appendChild(d);
}
function open() {
  var old = document.getElementById('mmMask'); if (old) { old.remove(); return; }
  var m = document.createElement('div'); m.id = 'mmMask';
  m.innerHTML = '<div class="mmcard"></div>';
  document.body.appendChild(m);
  el();
  m.onclick = function (e) {
    var t = e.target;
    if (t === m || t.closest('#mmX')) { m.remove(); return; }
    var b;
    if ((b = t.closest('#mmPP'))) { toggle(); return; }
    if (t.closest('#mmP0')) { if (au && au.currentTime > 4) { au.currentTime = 0; } else step(-1); return; }
    if (t.closest('#mmN0')) { step(1); return; }
    if (t.closest('#mmMode')) { ST.mode = ST.mode === 'auto' ? 'one' : ST.mode === 'one' ? 'stop' : 'auto'; save(); paint(); return; }
    if (t.closest('#mmTimer')) { timerMenu(); return; }
    if ((b = t.closest('[data-s]'))) { ST.sid = b.getAttribute('data-s'); save(); paint(); return; }
    if ((b = t.closest('li[data-i]'))) {
      var i = +b.getAttribute('data-i');
      if (ST.cur && ST.cur.sid === ST.sid && ST.cur.i === i) { toggle(); return; }
      load(ST.sid, i, true);
    }
  };
  m.addEventListener('input', function (e) {
    if (e.target.id === 'mmVol') { ST.vol = e.target.value / 100; applyVol(); }
    else if (e.target.id === 'mmSeek' && au && au.duration) { e.target.setAttribute('data-d', '1'); au.currentTime = e.target.value / 1000 * au.duration; }
  });
  m.addEventListener('change', function (e) {
    if (e.target.id === 'mmVol') save();
    if (e.target.id === 'mmSeek') e.target.removeAttribute('data-d');
  });
  paintSheet(m);
}

window.MM321 = { open: open, toggle: toggle, next: function () { step(1); }, prev: function () { step(-1); }, stop: stopAll, load: load,
  playing: function () { return !!ST.cur; }, isPlaying: function () { return playing; }, current: function () { return ST.cur; }, series: SERIES };
})();
