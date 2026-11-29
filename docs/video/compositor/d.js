const L = '/learn/science/gen-science-g12-food-water-and-air-l3';
await scene('t01-landing', null, async ({ go, cap, mark, fr, scroll }) => {
  await go('desk', '/');
  await cap(2, 'Setu: one place for the teacher and the child', 'Open it as a teacher or as a student. No install, it runs in any phone browser');
  await mark(fr().getByText('Try as a teacher').first(), 'Start as the teacher', 'right', false, 2200);
  await scroll(2, 320, 1100);
});
await scene('t02-words', 'teacher', async ({ go, hide, cap, mark, fr, W, api }) => {
  await go('desk', '/teacher/lesson/gen-science-g12-food-water-and-air-l3/words');
  await cap(3, 'The teacher opens the hard words of a real science lesson', 'Each word becomes a card: textbook Hindi, English, a plain explanation and an everyday example');
  const btn = fr().getByRole('button', { name: /Draft with AI/ }).first();
  await mark(btn, 'AI drafts the cards', 'bottom', false, 1800);
  await hide(async () => { try { await btn.click({ timeout: 3000 }); } catch {} await W(5000); }, 800);
  const card = fr().locator('article[aria-label="जलवाष्प"]').first();
  const tagTxt = await card.innerText().catch(() => '');
  if (/AI draft/i.test(tagTxt)) await cap(3, 'Every AI draft is marked as unchecked', 'Children see nothing until the teacher approves it');
  else await cap(3, 'The AI was unreachable while this was recorded', 'So cards start from the lesson glossary and the teacher writes them herself. Children see nothing unchecked');
  await mark(card.getByText(/Not yet checked|AI draft|To check/).first(), 'Not checked yet: hidden from children', 'left', false, 2400);
  await api('clear');
  const ta = card.locator('textarea').first();
  await mark(ta, 'Teacher edits it in plain Hindi', 'right', false, 600);
  try { await ta.click(); await ta.press('End'); await ta.pressSequentially(' जैसे उबलते पानी से उठती भाप।', { delay: 45 }); } catch {}
  await W(700); await api('clear');
  await mark(card.getByRole('button', { name: /Record/ }).first(), 'An adult records the word in the home language', 'right', false, 2200);
  await api('clear');
  const ap = card.getByRole('button', { name: /^Approve/ }).first();
  await mark(ap, 'Approve', 'right', false, 1200);
  try { await ap.click({ timeout: 3000 }); } catch {}
  await W(1200); await api('clear');
  await cap(3, 'Approved: now this card can reach the class', 'The teacher stays in control of every explanation a child sees');
  await mark(card.getByText(/checked by teacher|Approved/i).first(), 'Checked by the teacher', 'left', false, 2600);
});
await scene('t03-student', 'student', async ({ go, cap, mark, fr, W, api }) => {
  await go('phone', L, 3000);
  await cap(3, "A child opens the same lesson on a parent's phone", "The lesson's own Hindi next to the English. No machine translation");
  const both = fr().getByText('Both languages').first();
  await mark(both, 'Both languages', 'left', false, 1400);
  try { await both.click({ timeout: 3000 }); } catch {}
  await W(1300); await api('clear');
  const w = fr().getByText('जलवाष्प').first();
  await cap(3, 'A hard word? Tap it', 'The child sees the card the teacher checked, in simple words, with an English match');
  await mark(w, 'Tap the hard word', 'left', false, 1300);
  try { await w.click({ timeout: 3000 }); } catch {}
  await W(1300); await api('clear');
  await mark(fr().getByText(/In English/).first(), 'Checked by the teacher', 'left', false, 2800);
  await api('clear');
  try { await fr().getByRole('button', { name: /close|बंद/i }).first().click({ timeout: 2000 }); } catch {}
  await W(500);
  await cap(3, 'Reading comfort, for every child', 'Bigger text, more space, line focus and read-aloud. Chosen by the child: no test, no label');
  const rc = fr().locator('button[aria-label*="omfort"], button[aria-label*="eading"]').first();
  await mark(rc, 'Reading comfort', 'left', false, 1200);
  try { await rc.click({ timeout: 3000 }); } catch {}
  await W(1000); await api('clear');
  for (let i = 0; i < 3; i++) { try { await fr().locator('[role=dialog] button[aria-pressed="false"]').nth(i === 0 ? 3 : 1).click({ timeout: 1500 }); } catch {} await W(900); }
  await mark(fr().locator('[role=dialog]').first(), 'Saved per child, follows them on a shared phone', 'left', false, 2600);
});
await scene('t04-closed', 'teacher', async ({ go, cap, mark, fr, W, api }) => {
  await go('desk', '/teacher/class');
  await cap(3, "School closes: who hasn't been reached in 7+ days", 'The teacher sees which children went quiet, and logs each call as reached or not');
  await mark(fr().getByText('Not reached in 7+ days').first(), 'Call these families first', 'right', false, 2600);
  await api('clear');
  const open = fr().getByRole('button', { name: /open the kit/ }).first();
  await cap(3, "The teacher's school-closed kit", 'Children are grouped by level, not age, and each group gets one short SMS for parents');
  await mark(open, 'Open the kit', 'left', false, 1200);
  try { await open.click({ timeout: 3000 }); } catch {}
  await W(1000); await api('clear');
  await mark(fr().getByText(/Simulated: no SMS gateway/).first(), 'Simulated: no real SMS is sent', 'bottom', true, 2600);
  await api('clear');
  await mark(fr().locator('textarea').first(), 'One SMS per level group', 'right', false, 2400);
  await api('clear');
  const send = fr().getByRole('button', { name: /Send to families/ }).first();
  await mark(send, 'Send (simulated)', 'right', true, 1200);
  try { await send.click({ timeout: 3000 }); } catch {}
  await W(1500); await api('clear');
  await mark(fr().getByText(/logged, not sent/).first(), 'Logged, not sent: shown honestly', 'top', true, 2800);
});
await scene('t05-phone', 'teacher', async ({ go, cap, mark, fr, W, api }) => {
  await go('phone', '/phone', 3000);
  await cap(3, 'A family with a basic phone replies by SMS', 'This simulates a basic phone. A real SMS gateway is planned');
  try { await fr().locator('#ph-number').selectOption({ index: 1 }); } catch {}
  await W(600);
  const inp = fr().locator('main input, main textarea').last();
  try { await inp.click({ timeout: 2000 }); await inp.pressSequentially('1 B', { delay: 180 }); } catch {}
  const send = fr().getByRole('button', { name: /^Send/ }).first();
  await mark(send, 'Send SMS (simulated)', 'left', true, 1200);
  try { await send.click({ timeout: 3000 }); } catch {}
  await W(1800); await api('clear');
  await mark(fr().getByText(/Setu>/).last(), 'Setu replies, in Hindi and English', 'left', false, 2600);
  await api('clear');
  await cap(3, 'If the message makes no sense', 'Setu replies with simple help instead of guessing');
  try { await inp.pressSequentially('hello', { delay: 140 }); await send.click({ timeout: 3000 }); } catch {}
  await W(1800);
  await mark(fr().getByText(/Setu>/).last(), 'Help, not a guess', 'left', false, 2600);
});
await scene('t06-note', 'teacher', async ({ go, cap, mark, fr }) => {
  await go('desk', '/teacher');
  await cap(3, 'A private note that suggests, never diagnoses', 'e.g. "gets more right with read-aloud on, it might help to keep it on". Teacher-only, on fictional data');
  await mark(fr().getByText('Prototype, not validated, not a screening').first(), 'Prototype: not a screening', 'top', true, 3400);
});
await scene('t07-tour', 'student', async ({ go, cap, mark, fr, scroll, W, api }) => {
  const stop = async (path, title, sub, hold = 2600, sc = 0) => { await go('desk', path, 2200); await cap(3, title, sub); await W(hold); if (sc) await scroll(sc, 300, 900); };
  await stop('/', 'Backed up by a full learning app', "The child's home: today's lesson first, progress in plain words", 2800, 1);
  await stop('/subjects', 'Subjects with real lessons', 'Maths, science, English, social studies and more, from the early classes up', 2400, 1);
  await go('desk', L, 2200);
  await cap(3, 'Every lesson can be read aloud', 'Setu Didi, the read-aloud teacher, reads the whole lesson for a child who cannot read it yet');
  await mark(fr().getByText(/Read to me/).first(), 'Read the lesson aloud', 'right', false, 2400);
  await api('clear');
  const sp = fr().getByRole('button', { name: /Start practice/ }).first();
  await cap(3, 'Practice with instant marking', 'Short questions after each lesson, marked straight away with an explanation');
  await mark(sp, 'Practice', 'left', false, 1000);
  try { await sp.click({ timeout: 3000 }); } catch {}
  await W(2600); await api('clear');
  await stop('/revision', 'Spaced revision', 'Each question comes back just before the child would forget it', 2400);
  await stop('/mistakes', 'Mistake notebook', 'Every wrong answer is kept with its explanation, to try again later', 2400);
  await stop('/journey', 'A learning journey with a goal', 'The child picks a goal and follows a simple path towards it', 2400);
  await stop('/library', 'The library', 'Short readers, interactive explainers, flashcards, mind maps, summaries and worksheets', 2400, 1);
  await stop('/library/interactive', 'Interactive explainers', 'Hands-on models a child learns by playing with, like a ratio bar or fraction visualiser', 2400, 1);
  await stop('/library/flashcards', 'Flashcards', 'Quick review of key words and facts, topic by topic', 2200);
  await stop('/library/readers', 'Reading shelf', 'Levelled short books for younger readers, read along or read aloud', 2200);
  await stop('/library/misconceptions', 'Common mistakes to avoid', 'The wrong ideas children often have, and why they are wrong', 2200);
  await stop('/library/summaries', 'Revision summaries and worksheets', 'One-page summaries and printable worksheets for each topic', 2200);
  await stop('/settings', 'Settings that follow the child', 'English or Hindi interface, reading comfort, low-data mode, read-aloud voice', 2600, 1);
});
await scene('t08-teacher-lessons', 'teacher', async ({ go, cap }) => {
  await go('desk', '/teacher/words', 2200);
  await cap(3, 'Word cards for every lesson', 'The teacher picks any lesson and checks its hard words before the class meets them');
  await new Promise((r) => setTimeout(r, 3200));
});
return log.join('\n'); }
