await scene('s01-title', null, async ({ slide }) => slide('title', 6500));
await scene('s02-problem', null, async ({ slide }) => slide('problem', 10000));
await scene('s03-persona', null, async ({ slide }) => slide('persona', 9500));
await scene('s04-solution', null, async ({ slide }) => slide('solution', 11000));
await scene('s06-demo', null, async ({ slide }) => slide('demo', 6000));
await scene('s13-trace', null, async ({ slide }) => slide('trace', 12000));
await scene('s14-tests', null, async ({ slide }) => slide('tests', 11000));
await scene('s15-ai', null, async ({ slide }) => slide('ai', 11500));
await scene('s16-real', null, async ({ slide }) => slide('real', 13000));
await scene('s17-end', null, async ({ slide }) => slide('end', 5500));
return log.join('\n'); }
