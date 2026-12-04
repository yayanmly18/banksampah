import { chromium } from 'playwright';

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  args: ['--no-sandbox', '--disable-gpu'],
});
const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
const page = await context.newPage();
const base = 'http://127.0.0.1:8443/';
const out = 'public/textures/';
const layout = {};

async function saveLayout(name, selectors) {
  layout[name] = await page.evaluate((items) => {
    const bounds = {};
    for (const [key, selector] of Object.entries(items)) {
      const element = document.querySelector(selector);
      if (!element) continue;
      const r = element.getBoundingClientRect();
      bounds[key] = { x:r.x + window.scrollX, y:r.y + window.scrollY, w:r.width, h:r.height };
    }
    return { pageH: document.documentElement.scrollHeight, elements: bounds };
  }, selectors);
}

async function stable() {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2800);
}

await page.goto(base, { waitUntil: 'domcontentloaded' });
await stable();
await page.screenshot({ path: `${out}landing.png` });
await saveLayout('landing', { hero:'.hero', title:'.hero h1', mascot:'.hero-visual img', nav:'.nav' });
await page.locator('.hero-visual img').screenshot({ path:`${out}hero-character-cutout.png`, omitBackground:true }).catch(()=>{});

await page.getByRole('button', { name: /Mulai Sekarang/i }).click();
await page.waitForTimeout(650);
await page.locator('.role-picker button').nth(0).click();
await page.getByRole('button', { name: /Lihat demo sebagai Nasabah/i }).click();
await stable();
await page.evaluate(() => {
  const title = document.querySelector('.customer-dashboard .page-head h1');
  if (title) title.textContent = 'Halo, Nasabah Demo!';
  const profile = document.querySelector('.profile');
  if (profile) {
    const name = profile.querySelector('b, strong');
    const role = profile.querySelector('small');
    if (name) name.textContent = 'Nasabah Demo';
    if (role) role.textContent = 'Akun demonstrasi';
  }
  const values = document.querySelectorAll('.customer-dashboard .kpi>b');
  ['Rp 248.000', '84,2 kg', '18 kali', '21,4 kgCO₂e'].forEach((value, i) => { if (values[i]) values[i].textContent = value; });
});
await page.waitForTimeout(250);
await page.screenshot({ path: `${out}dashboard.png` });
await saveLayout('dashboard', { profile:'.profile', kpis:'.customer-dashboard .kpi-grid', quickActions:'.customer-dashboard .quick-row' });
await page.locator('.customer-dashboard .kpi-grid').screenshot({ path:`${out}dashboard-kpis-cutout.png`, omitBackground:true }).catch(()=>{});
await page.getByRole('button', { name: /Setor sampah/i }).first().click();
await stable();
await page.evaluate(() => {
  const session = document.querySelector('.live-panel .card-title small'); if (session) session.textContent = 'Sesi demonstrasi';
  const vals = document.querySelectorAll('.live-panel .detected-values b'); ['1,20 kg','Rp 6.000'].forEach((v,i)=>{ if(vals[i]) vals[i].textContent=v; });
  const sums = document.querySelectorAll('.live-panel .session-summary b'); ['2 item','1,20 kg','Rp 6.000'].forEach((v,i)=>{ if(sums[i]) sums[i].textContent=v; });
  const profile = document.querySelector('.profile'); if(profile){ const name=profile.querySelector('b,strong'); const role=profile.querySelector('small'); if(name) name.textContent='Nasabah Demo'; if(role) role.textContent='Akun demonstrasi'; }
});
await page.waitForTimeout(250);
await page.screenshot({ path: `${out}deposit.png` });
await saveLayout('deposit', { device:'.device-select', stepper:'.stepper', liveStatus:'.live-panel', detection:'.live-panel .detection' });
await page.locator('.live-panel .detection').screenshot({ path:`${out}deposit-detection-cutout.png`, omitBackground:true }).catch(()=>{});

await page.goto(base, { waitUntil: 'domcontentloaded' });
await stable();
await page.getByRole('button', { name: /Mulai Sekarang/i }).click();
await page.waitForTimeout(500);
await page.locator('.role-picker button').nth(2).click();
await page.getByRole('button', { name: /Masuk ke akun/i }).click();
await stable();
await page.evaluate(() => { const profile=document.querySelector('.profile'); if(profile){ const name=profile.querySelector('b,strong'); const role=profile.querySelector('small'); if(name) name.textContent='Tim Data Demo'; if(role) role.textContent='Akun demonstrasi'; } });
await page.waitForTimeout(250);
await page.screenshot({ path: `${out}intelligence.png` });
await saveLayout('intelligence', { insight:'.insight-banner', kpis:'.intel-grid', chart:'.chart-card' });
await page.locator('.insight-banner').screenshot({ path:`${out}intelligence-insight-cutout.png`, omitBackground:true }).catch(()=>{});

await import('node:fs/promises').then(({writeFile})=>writeFile(`${out}layout.json`, JSON.stringify(layout,null,2)));

await browser.close();

