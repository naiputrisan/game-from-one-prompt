import puppeteer from '/home/hatch/workspace/tools/puppeteer/node_modules/puppeteer/lib/puppeteer/puppeteer.js';
import fs from 'node:fs';

const EXE = '/home/hatch/workspace/tools/puppeteer/chrome-headless-shell/linux-157.0.8103.50/chrome-headless-shell-linux64/chrome-headless-shell';
const BASE = 'http://127.0.0.1:8123/';
const FR = '/home/hatch/workspace/makefun/micro-game-video/frames';
for (const d of ['prompt', 'code', 'game', 'cta']) fs.mkdirSync(`${FR}/${d}`, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: EXE, headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1920,1080', '--force-device-scale-factor=1'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });
page.on('pageerror', e => console.log('PAGEERROR:', e.message));

async function shoot(dir, count, stepFn) {
  for (let i = 0; i < count; i++) {
    if (stepFn) await stepFn(i);
    await page.screenshot({ type: 'jpeg', quality: 85, path: `${FR}/${dir}/f-${String(i).padStart(4, '0')}.jpg` });
  }
  console.log(dir, 'captured', count, 'frames');
}

// --- Scene 1: the prompt (12 fps, 9 s) ---
await page.goto(BASE + 'scene-prompt.html', { waitUntil: 'load' });
await shoot('prompt', 108, i => page.evaluate(t => window.render(t), i * 1000 / 12));

// --- Scene 2: code being written (12 fps, 14 s) ---
await page.goto(BASE + 'scene-code.html', { waitUntil: 'load' });
await page.waitForFunction(() => window.__ready, { timeout: 15000 });
console.log('code scene source length:', await page.evaluate(() => window.__srcLen()));
await shoot('code', 168, i => page.evaluate(t => window.render(t), i * 1000 / 12));

// --- Scene 3: the game running (20 fps) ---
await page.goto(BASE + 'star-hop.html?manual=1&autoplay=1', { waitUntil: 'load' });
let gi = 0;
async function gameFrame(ticks) {
  await page.evaluate(n => window.__step(n), ticks);
  await page.screenshot({ type: 'jpeg', quality: 85, path: `${FR}/game/f-${String(gi++).padStart(4, '0')}.jpg` });
}
// phase A: autoplay plays, 18 s
for (let i = 0; i < 360; i++) await gameFrame(3);
console.log('game phase A done, state:', JSON.stringify(await page.evaluate(() => window.__state())));
// phase B: autoplay off -> crash into a spike (max 5 s)
await page.evaluate(() => window.__setAuto(false));
let dead = false;
for (let i = 0; i < 100 && !dead; i++) {
  await gameFrame(3);
  dead = (await page.evaluate(() => window.__state())).dead;
}
console.log('game phase B: dead =', dead, 'after frame', gi);
if (!dead) { // force it: stop jumping and wait — should not happen
  for (let i = 0; i < 60 && !dead; i++) { await gameFrame(3); dead = (await page.evaluate(() => window.__state())).dead; }
  console.log('forced dead =', dead);
}
// hold the GAME OVER panel 2.5 s
for (let i = 0; i < 50; i++) await gameFrame(3);
// phase C: restart and play again, 6 s
await page.evaluate(() => { window.__press(); window.__setAuto(true); });
for (let i = 0; i < 120; i++) await gameFrame(3);
console.log('game captured', gi, 'frames, final state:', JSON.stringify(await page.evaluate(() => window.__state())));

// --- Scene 4: CTA (12 fps, 4 s, static) ---
await page.goto(BASE + 'scene-cta.html', { waitUntil: 'load' });
await shoot('cta', 48, null);

await browser.close();
console.log('CAPTURE DONE');
