import puppeteer from '/home/hatch/workspace/tools/puppeteer/node_modules/puppeteer/lib/puppeteer/puppeteer.js';
const EXE = '/home/hatch/workspace/tools/puppeteer/chrome-headless-shell/linux-157.0.8103.50/chrome-headless-shell-linux64/chrome-headless-shell';
const FR = '/home/hatch/workspace/makefun/micro-game-video/frames/prompt';
const browser = await puppeteer.launch({ executablePath: EXE, headless: true, args: ['--no-sandbox','--disable-gpu','--window-size=1920,1080','--force-device-scale-factor=1'] });
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });
await page.goto('http://127.0.0.1:8123/scene-prompt.html', { waitUntil: 'load' });
for (let i = 0; i < 108; i++) {
  await page.evaluate(t => window.render(t), i * 1000 / 12);
  await page.screenshot({ type: 'jpeg', quality: 85, path: `${FR}/f-${String(i).padStart(4,'0')}.jpg` });
}
console.log('PROMPT RECAPTURE DONE');
await browser.close();
