#!/usr/bin/env node
/* 默想音樂測試（v2.77.9）：開啟面板、播放、換首、連續播放、模式、定時、音量、迷你播放條、朗讀降音、手機寬度。
   用法：node scripts/mm-test.js [chrome路徑] */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => {
  const p = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()){ r.writeHead(404); return r.end(); }
  const st = fs.statSync(p), rg = q.headers.range;
  if (rg){ const m = /bytes=(\d*)-(\d*)/.exec(rg), a = +m[1] || 0, e = m[2] ? +m[2] : st.size - 1;
    r.writeHead(206, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream', 'Content-Range': `bytes ${a}-${e}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': e - a + 1 });
    return fs.createReadStream(p, { start: a, end: e }).pipe(r); }
  r.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Content-Length': st.size }); fs.createReadStream(p).pipe(r);
});
(async () => {
  await new Promise(ok => srv.listen(0, ok)); const base = 'http://localhost:' + srv.address().port + '/index.html';
  const b = await chromium.launch(process.argv[2] ? { executablePath: process.argv[2] } : { args: ['--autoplay-policy=no-user-gesture-required'] });
  let bad = 0; const ck = (ok, name, extra) => { console.log((ok ? '✓ ' : '✗ ') + name + (extra ? '  ' + extra : '')); if (!ok) bad++; };
  for (const lang of ['zh', 'zs', 'en', 'ko']) {
    const c = await b.newContext({ viewport: { width: 360, height: 780 }, serviceWorkers: 'block' });
    await c.addInitScript(`localStorage.setItem('ib_state', JSON.stringify({lang:'${lang}'}))`);
    const pg = await c.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
    await pg.goto(base); await pg.waitForSelector('nav.tabbar', { timeout: 20000 });
    await pg.evaluate(() => { location.hash = '#/read/Psalms/23'; }); await pg.waitForSelector('#rdMm', { timeout: 15000 });
    ck(true, `[${lang}] 閱讀頁有 🎧 按鈕`);
    await pg.click('#rdMm'); await pg.waitForSelector('#mmMask li');
    let n = await pg.evaluate(() => document.querySelectorAll('#mmMask li').length);
    ck(n === 2, `[${lang}] 預設系列「安歇在牧者懷中」有 2 首`, 'n=' + n);
    const tabs = await pg.evaluate(() => [...document.querySelectorAll('#mmMask [data-s]')].map(e => e.textContent));
    ck(tabs.length === 3, `[${lang}] 三個系列分頁`, tabs.join('｜'));
    await pg.click('#mmMask li[data-i="0"]');
    await pg.waitForFunction(() => { const a = document.getElementById('mmAudio'); return a && a.currentTime > 0.5; }, null, { timeout: 15000 }).catch(() => {});
    const pl = await pg.evaluate(() => { const a = document.getElementById('mmAudio'); return { t: a.currentTime, p: !a.paused, src: a.src.split('/').pop(), d: a.duration }; });
    ck(pl.p && pl.t > 0.3 && /shepherd-01\.mp3/.test(pl.src), `[${lang}] 點第 1 首開始播放`, JSON.stringify(pl));
    if (lang === 'zh') {
      const ref = await pg.evaluate(() => document.querySelector('.mm-now .ref').textContent + '｜' + (document.querySelector('.mm-now .vs') || {}).textContent);
      ck(/詩篇 23:1/.test(ref) && /耶和華是我的牧者/.test(ref), '顯示出處與和合本經文', ref);
    }
    if (lang === 'en') { const r = await pg.evaluate(() => document.querySelector('.mm-now .ref').textContent); ck(/Psalm 23:1/.test(r), '英文顯示 Psalm 23:1', r); }
    /* 下一首 */
    await pg.click('#mmN0'); await pg.waitForTimeout(400);
    let k = await pg.evaluate(() => document.getElementById('mmAudio').src.split('/').pop());
    ck(/shepherd-02/.test(k), `[${lang}] ⏭ 下一首`, k);
    await pg.click('#mmP0'); await pg.waitForTimeout(400);   // 剛開始 <4 秒 → 回上一首
    k = await pg.evaluate(() => document.getElementById('mmAudio').src.split('/').pop());
    ck(/shepherd-01/.test(k), `[${lang}] ⏮ 上一首`, k);
    /* 暫停 */
    await pg.click('#mmPP'); await pg.waitForTimeout(300);
    ck(await pg.evaluate(() => document.getElementById('mmAudio').paused), `[${lang}] 按 ⏸ 暫停`);
    await pg.click('#mmPP'); await pg.waitForTimeout(400);
    ck(!(await pg.evaluate(() => document.getElementById('mmAudio').paused)), `[${lang}] 再按 ▶ 繼續`);
    /* 拖曳進度 */
    await pg.evaluate(() => { const s = document.getElementById('mmSeek'); s.value = 500; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); });
    await pg.waitForTimeout(300);
    const half = await pg.evaluate(() => { const a = document.getElementById('mmAudio'); return a.currentTime / a.duration; });
    ck(half > 0.4 && half < 0.62, `[${lang}] 拖曳進度到一半`, half.toFixed(2));
    /* 音量 */
    await pg.evaluate(() => { const s = document.getElementById('mmVol'); s.value = 30; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); });
    ck(Math.abs((await pg.evaluate(() => document.getElementById('mmAudio').volume)) - 0.3) < 0.02, `[${lang}] 音量 30%`);
    /* 模式輪替 */
    const m0 = await pg.evaluate(() => document.getElementById('mmMode').textContent);
    await pg.click('#mmMode'); const m1 = await pg.evaluate(() => document.getElementById('mmMode').textContent);
    await pg.click('#mmMode'); const m2 = await pg.evaluate(() => document.getElementById('mmMode').textContent);
    await pg.click('#mmMode'); const m3 = await pg.evaluate(() => document.getElementById('mmMode').textContent);
    ck(m0 !== m1 && m1 !== m2 && m3 === m0, `[${lang}] 連續／單曲循環／播完停止 輪替`, [m0, m1, m2].join(' → '));
    /* 播完自動下一首：把曲子跳到快結束 */
    await pg.evaluate(() => { const a = document.getElementById('mmAudio'); a.currentTime = a.duration - 1.2; });
    await pg.waitForFunction(() => /shepherd-02/.test(document.getElementById('mmAudio').src), null, { timeout: 15000 }).catch(() => {});
    k = await pg.evaluate(() => document.getElementById('mmAudio').src.split('/').pop());
    ck(/shepherd-02/.test(k), `[${lang}] 播完自動接下一首`, k);
    /* 系列切換 */
    await pg.click('#mmMask [data-s="praise"]');
    n = await pg.evaluate(() => document.querySelectorAll('#mmMask li').length);
    ck(n === 9, `[${lang}] 獻上讚美 9 首`, 'n=' + n);
    await pg.click('#mmMask li[data-i="8"]'); await pg.waitForTimeout(500);
    k = await pg.evaluate(() => document.getElementById('mmAudio').src.split('/').pop());
    ck(/praise-10/.test(k), `[${lang}] 獻上讚美第 9 項＝十 頌讚歸給坐寶座的和羔羊（praise-10）`, k);
    /* 定時 */
    await pg.click('#mmTimer'); await pg.click('#mmTM [data-t="15"]');
    ck(await pg.evaluate(() => /15|14/.test(document.getElementById('mmLeft') ? document.getElementById('mmLeft').textContent : '')), `[${lang}] 睡眠定時 15 分`);
    await pg.click('#mmTimer'); await pg.click('#mmTM [data-t="0"]');
    /* 關視窗 → 迷你播放條，音樂不中斷 */
    await pg.click('#mmX'); await pg.waitForTimeout(200);
    const bar = await pg.evaluate(() => { const e = document.getElementById('mmBar'); const r = e.getBoundingClientRect(); const tb = document.querySelector('nav.tabbar').getBoundingClientRect(); return { on: e.classList.contains('on'), playing: !document.getElementById('mmAudio').paused, above: r.bottom <= tb.top + 1, w: r.width, txt: e.textContent }; });
    ck(bar.on && bar.playing && bar.above, `[${lang}] 關閉視窗後出現迷你播放條且在分頁列上方、音樂繼續`, JSON.stringify(bar));
    /* 換章後迷你條仍在，工具列 🎧 亮起 */
    await pg.evaluate(() => { location.hash = '#/read/Psalms/24'; }); await pg.waitForTimeout(800);
    ck(await pg.evaluate(() => document.getElementById('mmBar').classList.contains('on') && document.getElementById('rdMm').classList.contains('on')), `[${lang}] 換章後迷你條仍在、🎧 亮起`);
    /* 朗讀降音 */
    const dk = await pg.evaluate(async () => { window.spk = window.spk || {}; const was = typeof spk !== 'undefined' ? spk.on : null; const a = document.getElementById('mmAudio'); const v0 = a.volume; try { spk.on = true; spk.paused = false; } catch (e) { return { err: String(e) }; } await new Promise(r => setTimeout(r, 1000)); const v1 = a.volume; spk.on = was; await new Promise(r => setTimeout(r, 1000)); return { v0, v1, v2: a.volume }; });
    ck(!dk.err && dk.v1 < dk.v0 * 0.5 && Math.abs(dk.v2 - dk.v0) < 0.02, `[${lang}] 朗讀時音樂降低、結束後恢復`, JSON.stringify(dk));
    /* 版面不爆 */
    const sw = await pg.evaluate(() => document.documentElement.scrollWidth);
    ck(sw <= 360, `[${lang}] 360px 不橫向捲動`, 'scrollWidth=' + sw);
    /* ✕ 關閉音樂 */
    await pg.click('#mmbX'); await pg.waitForTimeout(200);
    ck(await pg.evaluate(() => !document.getElementById('mmBar').classList.contains('on') && document.getElementById('mmAudio').paused), `[${lang}] ✕ 關閉音樂`);
    ck(errs.length === 0, `[${lang}] 無頁面錯誤`, errs.join('；'));
    await c.close();
  }
  await b.close(); srv.close();
  console.log(bad ? '✗ 有 ' + bad + ' 項失敗' : '全部通過'); process.exit(bad ? 1 : 0);
})();
