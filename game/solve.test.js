// Proves every level can be finished: searches the real player physics for a
// route to the exit, opening doors only once their key has been reached.
// Run with: node game/solve.test.js   (needs Playwright and Chromium)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), pg = await b.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + __dirname + '/index.html');
  const out = await pg.evaluate(() => buck.LV.map((L, li) => {
    const w = L.make(), T = 16;
    for (const [t, x, y, a] of w.e) {
      if (t === 'lift') for (let j = y; j >= a; j--) if ((j - a) % 3 === 0) for (const i of [x, x + 1]) if (w.t[j][i] === ' ') w.t[j][i] = '=';
      if (t === 'mover') for (let i = x; i < a + 3; i++) w.t[y][i] = '=';
    }
    w.t = w.t.map(r => r.map(c => c === 'b' ? ' ' : c));
    const things = w.e.filter(e => /^(key|let|boots|exit|flag|hint)/.test(e[0])), got = new Set();
    let boots = li > 1;
    for (let round = 0; round < 8; round++) {
      const before = got.size, seen = new Set();
      const q = [{ x: L.start[0] * T + 3, y: (L.start[1] + 1) * T - 26, w: 10, h: 26, vx: 0, vy: 0, ground: true, under: ' ', coy: 0, buf: 0, up: false, boots, dir: 1 }];
      while (q.length) {
        const s = q.pop();
        for (const m of [0, 1, 2]) for (const j of [0, 1]) {
          const p = { ...s };
          for (let n = 0; n < 4; n++) buck.stepPlayer(w, p, { l: m === 1, r: m === 2, j, jp: j && n === 0 && p.ground });
          if (p.y > w.H * T) continue;
          for (const e of things) if (p.x < e[1] * T + 14 && p.x + 10 > e[1] * T + 2 && p.y < e[2] * T + 16 && p.y + 26 > e[2] * T + 4) got.add(e[0] + '@' + e[1]);
          const k = (p.x / 3 | 0) + ',' + (p.y / 4 | 0) + ',' + Math.round(p.vy) + ',' + p.ground + p.up;
          if (!seen.has(k)) { seen.add(k); q.push(p); }
        }
      }
      for (const c of 'RGB') if ([...got].some(g => g.startsWith('key' + c))) w.t = w.t.map(r => r.map(t => t === c ? ' ' : t));
      if ([...got].some(g => g.startsWith('boots'))) boots = true;
      if (got.size === before) break;
    }
    return { level: L.name, exit: li === 3 || [...got].some(g => g.startsWith('exit')), missing: things.map(e => e[0] + '@' + e[1]).filter(k => !got.has(k)) };
  }));
  console.log(out, errs);
  await b.close();
  if (errs.length || out.some(o => !o.exit || o.missing.length)) process.exit(1);
})();
