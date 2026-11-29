// Video recorder (Playwright). Replace SETU_DIR with the absolute path of this repository before running.
async (page) => {
const browser = page.context().browser();
const B = 'http://localhost:3400', OUT = 'SETU_DIR/docs/video/compositor/rec', WRAP = 'SETU_DIR/docs/video/compositor/wrap.html';
const log = []; const SL = (p, ms) => p.waitForTimeout(ms);
async function scene(name, as, fn, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: OUT, size: { width: 1280, height: 720 } }, serviceWorkers: opts.sw ? 'allow' : 'block' });
  await ctx.route(B + '/__wrap', (r) => r.fulfill({ path: WRAP, contentType: 'text/html' }));
  await ctx.route((u) => u.href.startsWith(B) && !u.href.endsWith('/__wrap'), async (r) => { if (r.request().resourceType() !== 'document') return r.continue(); try { const res = await r.fetch(); const h = { ...res.headers() }; delete h['x-frame-options']; delete h['content-security-policy']; return r.fulfill({ response: res, headers: h }); } catch { return r.continue().catch(() => {}); } });
  if (as) { const r = await ctx.request.post(B + '/api/auth/demo', { data: { as }, headers: { Origin: B } }); if (!r.ok()) log.push(name + ' login ' + r.status()); }
  const p = await ctx.newPage(); const t0 = Date.now(); let startAt = null; const cuts = []; const now = () => (Date.now() - t0) / 1000; await p.goto(B + '/__wrap');
  const api = (m, ...a) => p.evaluate(([m, a]) => window.api[m](...a), [m, a]);
  const fr = () => p.frameLocator('#app');
  const frame = () => p.frames().find((x) => x !== p.mainFrame());
  const W = (ms) => SL(p, ms);
  const mark = async (loc, label, side, sim, hold = 2600) => { try { await loc.scrollIntoViewIfNeeded({ timeout: 9000 }); await W(500); const b = await loc.boundingBox(); if (b) { await api('mark', b, label, side || 'right', !!sim); await W(hold); } else log.push(name + ' nobox ' + label); } catch (e) { log.push(name + ' miss: ' + label); } };
  const hide = async (fn, wait = 1500) => { await api('clear'); await api('fade', true); await W(650); const a = now(); await fn(); try { await frame().waitForLoadState('networkidle', { timeout: 15000 }); } catch {} for (let i = 0; i < 50; i++) { const ok = await frame().evaluate(() => { const t = document.body ? document.body.innerText : ''; return t.length > 200 && !/Loading/.test(t) && !document.querySelector('.setu-skeleton, .animate-pulse, [aria-busy=true]'); }).catch(() => false); if (ok) break; await W(500); } await W(wait); const b = now(); await api('fade', false); cuts.push([+a.toFixed(2), +b.toFixed(2)]); await W(700); };
  const go = async (layout, path, wait = 2500) => { await hide(async () => { await api('app', layout, B + path); await W(1500); }, wait); };
  const scroll = async (n, dy = 280, ms = 1300) => { await api('clear'); for (let i = 0; i < n; i++) { await frame().evaluate((d) => window.scrollBy({ top: d, behavior: 'smooth' }), dy).catch(() => {}); await W(ms); } };
  const cap = (s, t, sub) => api('caption', s, t, sub);
  const slide = async (n, ms) => { await api('slide', n); await W(ms); };
  try { await fn({ p, ctx, api, fr, frame, mark, go, hide, scroll, cap, slide, W }); log.push(name + ' ok cuts=' + JSON.stringify(cuts)); } catch (e) { log.push(name + ' ERR ' + String(e).slice(0, 220)); }
  await api('fade', true).catch(() => {}); await SL(p, 800);
  const v = p.video(); await ctx.close(); await v.saveAs(OUT + '/' + name + '.webm'); await v.delete();
}
