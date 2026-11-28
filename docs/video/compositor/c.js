await scene('s09-closed', 'teacher', async ({ go, cap, mark, fr, scroll, W, api }) => {
  await go('desk', '/teacher/class');
  await cap(3, "School closes: who hasn't been reached in 7+ days", 'The teacher sees which children went quiet, and logs each call as reached or not');
  await mark(fr().getByText('Not reached in 7+ days').first(), 'Call these families first', 'right', false, 3000);
  await api('clear');
  const open = fr().getByRole('button', { name: /open the kit/ }).first();
  await cap(3, "The teacher's school-closed kit", 'Children are grouped by level, not age, and each group gets one short SMS for parents');
  await mark(open, 'Open the kit', 'left', false, 1500);
  try { await open.click({ timeout: 3000 }); } catch {}
  await W(1500); await api('clear');
  await mark(fr().getByText(/Simulated: no SMS gateway/).first(), 'Simulated: no real SMS is sent', 'bottom', true, 3200);
  await api('clear');
  await mark(fr().locator('textarea').first(), 'One SMS per level group', 'right', false, 3000);
  await api('clear');
  const send = fr().getByRole('button', { name: /Send to families/ }).first();
  await mark(send, 'Send (simulated)', 'right', true, 1500);
  try { await send.click({ timeout: 3000 }); } catch {}
  await W(2000); await api('clear');
  await mark(fr().getByText(/logged, not sent/).first(), 'Logged, not sent: shown honestly', 'top', true, 3400);
});
await scene('s08-phonebg', null, async ({ api, cap, W }) => {
  await api('app', 'phone', 'about:blank'); await W(300);
  await cap(3, "A child opens Setu on a parent's phone", "The home page puts today's learning first");
  await W(6000);
  await cap(3, 'Save for offline, then Both languages', "The lesson's own Hindi next to the English. No machine translation");
  await W(6000);
  await cap(3, 'A hard word? Tap it', "Until the teacher approves a card, the child sees only the lesson's own meaning, never an unchecked AI draft");
  await W(6000);
  await cap(3, 'No internet? The saved lesson still opens', 'Answers wait on the phone and are sent exactly once when the connection returns (tested in Step 5)');
  await W(6000);
  await cap(3, 'Reading comfort, for every child', 'Bigger text, more space, line focus and read-aloud. Chosen by the child: no test, no label');
  await W(9500);
});
return log.join('\n'); }
