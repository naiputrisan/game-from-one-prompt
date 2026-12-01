import puppeteer from '/home/hatch/workspace/tools/puppeteer/node_modules/puppeteer/lib/puppeteer/puppeteer.js';
import fs from 'node:fs';
const EXE = '/home/hatch/workspace/tools/puppeteer/chrome-headless-shell/linux-157.0.8103.50/chrome-headless-shell-linux64/chrome-headless-shell';
const FR = '/home/hatch/workspace/makefun/micro-game-video/frames/game';
const browser = await puppeteer.launch({ executablePath: EXE, headless: true, args: ['--no-sandbox','--disable-gpu','--window-size=1920,1080','--force-device-scale-factor=1'] });
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });
page.on('pageerror', e => console.log('PAGEERROR:', e.message));
await page.goto('http://127.0.0.1:8123/star-hop.html?manual=1&autoplay=1', { waitUntil: 'load' });
let gi = 0;
async function gameFrame(ticks) {
  await page.evaluate(n => window.__step(n), ticks);
  await page.screenshot({ type: 'jpeg', quality: 85, path: `${FR}/f-${String(gi++).padStart(4,'0')}.jpg` });
}
// phase A: autoplay plays, 18 s
for (let i = 0; i < 360; i++) await gameFrame(3);
console.log('phase A done:', JSON.stringify(await page.evaluate(() => window.__state())));
// phase B: autoplay off -> crash (max 5 s)
await page.evaluate(() => window.__setAuto(false));
let dead = false;
for (let i = 0; i < 100 && !dead; i++) { await gameFrame(3); dead = (await page.evaluate(() => window.__state())).dead; }
console.log('phase B dead =', dead, 'at frame', gi);
// hold GAME OVER 2.5 s
for (let i = 0; i < 50; i++) await gameFrame(3);
// phase C: restart + autoplay, 6 s
await page.evaluate(() => { window.__press(); window.__setAuto(true); });
for (let i = 0; i < 120; i++) await gameFrame(3);
console.log('game captured', gi, 'frames, final:', JSON.stringify(await page.evaluate(() => window.__state())));
await browser.close();
console.log('GAME CAPTURE DONE');
