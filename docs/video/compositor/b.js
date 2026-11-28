const L = '/learn/science/gen-science-g12-food-water-and-air-l3';
await scene('s05-landing', null, async ({ go, cap, mark, fr, scroll, W }) => {
  await go('desk', '/');
  await cap(2, 'Setu: one place for the teacher and the child', 'Open it as a teacher or as a student. No install, works in a phone browser');
  await mark(fr().getByText('Try as a teacher').first(), 'Start as the teacher', 'right');
  await scroll(3, 300, 1500);
});
await scene('s07-words', 'teacher', async ({ go, cap, mark, fr, scroll, W, api }) => {
  await go('desk', '/teacher/lesson/gen-science-g12-food-water-and-air-l3/words');
  await cap(3, 'The teacher opens the hard words of a real science lesson', 'Each word becomes a card: textbook Hindi, English, a plain explanation and an everyday example');
  const btn = fr().getByRole('button', { name: /Draft with AI/ }).first();
  await mark(btn, 'AI drafts the cards', 'bottom', false, 2200);
  try { await btn.click({ timeout: 3000 }); } catch {}
  await W(7000); await api('clear');
  const card = fr().locator('article[aria-label="जलवाष्प"]').first();
  const tagTxt = await card.innerText().catch(() => '');
  if (/AI draft/i.test(tagTxt)) await cap(3, 'Every AI draft is marked as unchecked', 'Children see nothing until the teacher approves it');
  else await cap(3, 'The AI was unreachable while this was recorded', 'So the cards start from the lesson glossary and the teacher writes them herself. Children see nothing unchecked');
  await mark(card.getByText(/Not yet checked|AI draft|To check/).first(), 'Not checked yet: hidden from children', 'left');
  await api('clear');
  const ta = card.locator('textarea').first();
  await mark(ta, 'Teacher edits it in plain Hindi', 'right', false, 1200);
  try { await ta.click(); await ta.press('End'); await ta.pressSequentially(' जैसे उबलते पानी से उठती भाप।', { delay: 70 }); } catch {}
  await W(1200); await api('clear');
  await mark(card.getByRole('button', { name: /Record/ }).first(), 'An adult can record the word in the home language', 'right', false, 2600);
  await api('clear');
  const ap = card.getByRole('button', { name: /^Approve/ }).first();
  await mark(ap, 'Approve', 'right', false, 1600);
  try { await ap.click({ timeout: 3000 }); } catch {}
  await W(1800); await api('clear');
  await cap(3, 'Approved: now this card can reach the class', 'The teacher stays in control of every explanation a child sees');
  await mark(card.getByText(/checked by teacher|Approved/i).first(), 'Checked by the teacher', 'left', false, 3200);
});
await scene('s08-student', 'student', async ({ go, cap, mark, fr, frame, scroll, W, api, ctx }) => {
  await go('phone', L, 4500);
  await cap(3, "A child opens the same lesson on a parent's phone", 'Saved for offline in one tap, before the network drops');
  await mark(fr().getByRole('button', { name: /Save for offline/ }).first(), 'Save for offline', 'left', false, 1500);
  try { await fr().getByRole('button', { name: /Save for offline/ }).first().click({ timeout: 3000 }); } catch {}
  await W(1500); await api('clear');
  await cap(3, 'Both languages, side by side', "No machine translation: the lesson's own Hindi next to the English");
  const both = fr().getByText('Both languages').first();
  await mark(both, 'Both languages', 'left', false, 1400);
  try { await both.click({ timeout: 3000 }); } catch {}
  await W(1500); await api('clear');
  const w = fr().getByText('जलवाष्प').first();
  await cap(3, 'A hard word? Tap it', 'The child gets the card the teacher checked, in simple words');
  await mark(w, 'Tap the hard word', 'left', false, 1500);
  try { await w.click({ timeout: 3000 }); } catch {}
  await W(1600); await api('clear');
  await mark(fr().getByText(/In English/).first(), 'Simple meaning + English word', 'left', false, 3200);
  await api('clear');
  try { await fr().getByRole('button', { name: /close|बंद/i }).first().click({ timeout: 2000 }); } catch {}
  await W(800);
  await cap(3, 'Now the internet goes off', 'Common in rural areas and when schools shut');
  await ctx.setOffline(true); await W(800);
  await frame().evaluate(() => location.reload()).catch(() => {}); await W(4500);
  await mark(fr().getByText(/Offline|ऑफ़लाइन/).first(), 'No internet, the lesson still opens', 'left', false, 3200);
  await api('clear');
  await cap(3, 'Answers wait safely on the phone', 'When the connection returns they are sent exactly once');
  await scroll(2, 260, 1300);
  await ctx.setOffline(false); await W(2500);
  await cap(3, 'Reading comfort, for every child', 'Bigger text, more space, line focus and read-aloud. No test, no label');
  const rc = fr().locator('button[aria-label*="omfort"], button[aria-label*="eading"]').first();
  await mark(rc, 'Reading comfort', 'left', false, 1500);
  try { await rc.click({ timeout: 3000 }); } catch {}
  await W(1500); await api('clear');
  for (let i = 0; i < 3; i++) { try { await fr().locator('[role=dialog] button[aria-pressed="false"]').nth(i === 0 ? 3 : 1).click({ timeout: 1500 }); } catch {} await W(1100); }
  await mark(fr().locator('[role=dialog]').first(), 'Chosen by the child, saved per child', 'left', false, 3000);
});
await scene('s09-closed', 'teacher', async ({ go, cap, mark, fr, scroll, W, api }) => {
  await go('desk', '/teacher/class');
  await cap(3, "School closes: the teacher's kit", 'Children are grouped by level, not age, and each group gets one short SMS for parents');
  await mark(fr().getByText(/Simulated: no SMS gateway/).first(), 'Simulated: no real SMS is sent', 'bottom', true, 3200);
  await scroll(2, 300, 1300);
  await mark(fr().locator('textarea').first(), 'One SMS per level group', 'right', false, 2800);
  await api('clear');
  const send = fr().getByRole('button', { name: /Send to families/ }).first();
  await mark(send, 'Send (simulated)', 'right', true, 1500);
  try { await send.click({ timeout: 3000 }); } catch {}
  await W(2000); await api('clear');
  await mark(fr().getByText(/logged, not sent/).first(), 'Logged, not sent: shown honestly', 'top', true, 3200);
});
await scene('s10-phone', 'teacher', async ({ go, cap, mark, fr, W, api }) => {
  await go('phone', '/phone');
  await cap(3, 'A family with a basic phone replies by SMS', 'This is a simulator of a basic phone. A real SMS gateway is planned');
  try { await fr().locator('#ph-number').selectOption({ index: 1 }); } catch {}
  await W(1000);
  const inp = fr().locator('main input, main textarea').last();
  try { await inp.click({ timeout: 2000 }); await inp.pressSequentially('1 B', { delay: 260 }); } catch {}
  const send = fr().getByRole('button', { name: /^Send/ }).first();
  await mark(send, 'Send SMS (simulated)', 'left', true, 1500);
  try { await send.click({ timeout: 3000 }); } catch {}
  await W(2500); await api('clear');
  await mark(fr().getByText(/Setu>/).last(), 'Setu replies, in Hindi and English', 'left', false, 3000);
  await api('clear');
  await cap(3, 'If the message makes no sense', 'Setu replies with simple help instead of guessing');
  try { await inp.pressSequentially('hello', { delay: 200 }); await send.click({ timeout: 3000 }); } catch {}
  await W(2500);
  await mark(fr().getByText(/Setu>/).last(), 'Help, not a guess', 'left', false, 3000);
});
await scene('s11-home', 'teacher', async ({ go, cap, mark, fr, scroll, W, api }) => {
  await go('desk', '/teacher');
  await cap(3, "Who hasn't been reached in 7+ days", 'The teacher knows exactly which families to call first, and logs each call');
  await mark(fr().getByText(/Not reached|not been reached|reached in 7/i).first(), 'Call these families first', 'right', false, 3200);
  await api('clear');
  const note = fr().getByText('Prototype, not validated, not a screening').first();
  await cap(3, 'A private note that suggests, never diagnoses', 'e.g. "gets more right with read-aloud on, it might help to keep it on". Teacher-only, on fictional data');
  await mark(note, 'Prototype: not a screening', 'top', true, 3800);
});
return log.join('\n'); }
