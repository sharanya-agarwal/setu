const L = '/learn/science/gen-science-g12-food-water-and-air-l3';
await scene('t09-detail', 'student', async ({ go, hide, cap, mark, fr, frame, W, api, scroll }) => {
  // 1. practice question answered and marked
  await go('desk', L, 1500);
  const sp = fr().getByRole('button', { name: /Start practice/ }).first();
  await hide(async () => { try { await sp.click({ timeout: 4000 }); } catch {} await W(1500); }, 800);
  await cap(3, 'Practice: the child answers in their own words', 'Questions come from the lesson the child just read');
  const inp = fr().locator('input[type=text], textarea').first();
  await mark(inp, 'Type an answer', 'bottom', false, 600);
  try { await inp.click({ timeout: 3000 }); await inp.pressSequentially('for drinking and cooking', { delay: 60 }); } catch {}
  await W(500); await api('clear');
  const chk = fr().getByRole('button', { name: /Check/ }).first();
  await mark(chk, 'Check', 'left', false, 700);
  try { await chk.click({ timeout: 3000 }); } catch {}
  await W(1800); await api('clear');
  await cap(3, 'Marked straight away, with the reason', 'Right or wrong, the child sees why, and mistakes go to the mistake notebook');
  await W(3200);
  // 2. interactive explainer, used for real
  await go('desk', '/library/interactive', 1500);
  await cap(3, 'Interactive explainers: learn by doing', 'Drag the slider and watch the ratio split change, then answer a check question');
  const sl = fr().locator('input[type=range]').first();
  await mark(sl, 'Drag me', 'top', false, 800);
  await api('clear');
  try { await sl.focus(); for (let i = 0; i < 6; i++) { await sl.press('ArrowRight'); await W(350); } for (let i = 0; i < 3; i++) { await sl.press('ArrowLeft'); await W(350); } } catch {}
  await W(1500);
  // 3. reading shelf: open a book
  await go('desk', '/library/readers', 1500);
  await cap(3, 'Reading shelf: short levelled books', 'A child opens a book and reads it page by page, or has it read aloud');
  const book = fr().locator('main button, main a').filter({ hasText: /\w{4,}/ }).nth(2);
  try { const b = fr().getByRole('button').filter({ hasText: /Seeds|Kite|Night|Tree|Rain|Sun|Moon|Little|Day/i }).first(); await mark(b, 'Open a book', 'right', false, 900); await api('clear'); await hide(async () => { await b.click({ timeout: 3000 }); await W(800); }, 600); } catch {}
  await W(3500);
  // 4. the whole app in Hindi
  await go('desk', '/', 1200);
  await cap(3, 'The whole app works in Hindi too', 'One tap switches every menu and button, for children and parents who read Hindi');
  const hi = fr().getByRole('button', { name: /हिन्दी|हिंदी|Hindi/ }).first();
  await mark(hi, 'Switch to Hindi', 'left', false, 900);
  await api('clear');
  await hide(async () => { try { await hi.click({ timeout: 3000 }); } catch { await frame().evaluate(() => { try { localStorage.setItem('setu-lang', 'hi'); } catch {} location.reload(); }).catch(() => {}); } await W(1200); }, 600);
  await W(3500);
});
return log.join('|'); }
