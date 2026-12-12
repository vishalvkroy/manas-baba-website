const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  for (const path of ['/', '/en/katha-abroad', '/events', '/about']) {
    const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
    const reqs = [], bad = [];
    pg.on('request', r => reqs.push(r.url().replace('https://manas-ji-maharaj.astrastudio-in.workers.dev','')));
    pg.on('response', r => { if (r.status() >= 400 && r.url().includes('workers.dev')) bad.push(r.status() + ' ' + r.url().slice(50, 140)); });
    await pg.goto('https://manas-ji-maharaj.astrastudio-in.workers.dev' + path, { waitUntil: 'load' });
    for (let i = 0; i < 15; i++) { await pg.mouse.wheel(0, 900); await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1500);
    const local = reqs.filter(u => u.startsWith('/'));
    const worker = local.filter(u => !u.startsWith('/_next/static'));
    const broken = await pg.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.currentSrc).map(i => i.currentSrc).slice(0, 3));
    console.log(path, 'local', local.length, 'worker', worker.length, worker.slice(0, 4).join(' '), 'bad', bad.length, bad.slice(0,2).join(' '), 'brokenImgs', broken.length);
    
    await pg.close();
  }
  // nav still works: hover then click
  const pg = await b.newPage(); await pg.goto('https://manas-ji-maharaj.astrastudio-in.workers.dev/', { waitUntil: 'load' });
  const link = pg.locator('header a[href="/katha"]').first();
  await link.hover(); await pg.waitForTimeout(500); await link.click(); await pg.waitForURL('**/katha'); console.log('nav ok', pg.url(), await pg.title());
  await b.close();
})();
