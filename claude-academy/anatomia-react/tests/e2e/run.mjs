// End-to-end test: builds the app, serves it, and drives it in a real browser.
//
//   npm run test:e2e
//
// Needs Chrome or Edge installed (set CHROME_PATH if it is somewhere unusual).
// The browser runs with a software GL renderer, so it works without a GPU.

import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { preview } from 'vite';

const SHOTS = path.resolve('tests/e2e/screenshots');
fs.mkdirSync(SHOTS, { recursive: true });

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean);
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) throw new Error('No Chrome or Edge found. Set CHROME_PATH.');
  return found;
}

const results = [];
const check = (name, ok, extra = '') => {
  results.push(ok);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? '  -> ' + extra : ''}`);
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

console.log('Building...');
execSync('npx vite build', { stdio: 'ignore' });
const server = await preview({ preview: { port: 4179, strictPort: false, open: false } });
const url = server.resolvedUrls.local[0];

const browser = await puppeteer.launch({
  executablePath: findBrowser(),
  headless: 'new',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--window-size=1500,900'],
  defaultViewport: { width: 1500, height: 900 },
});

try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  page.on('requestfailed', (r) => errors.push(`request failed: ${r.url()}`));
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(`HTTP ${r.status()}: ${r.url()}`);
  });

  const text = (sel) => page.$eval(sel, (n) => n.textContent);
  const x = async (sel) => (await (await page.$(sel)).boundingBox()).x;
  const count = (sel) => page.$$eval(sel, (n) => n.length);

  /* ------------------------------ 2D ------------------------------ */
  await page.goto(url, { waitUntil: 'load' });
  await wait(900);
  check('starts in 2D', await page.$eval('#btn-mode-2d', (b) => b.getAttribute('aria-pressed') === 'true'));
  check('2D list has the structures', (await count('#list .item')) > 50, String(await count('#list .item')));
  check('2D empty panel has no step list, and points to the help button', (await count('#panel .steps')) === 0 && (await text('#panel')).includes('Como usar'));

  // Click the real illustration: the heart, found by its position on the screen.
  const heart = await page.$('#view-body [id="body_UBERON_0000948"]');
  const hb = await heart.boundingBox();
  await page.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2);
  await wait(150);
  check('hovering the illustration shows a tooltip', (await count('.tooltip-box')) === 1, await page.$eval('.tooltip-name', (n) => n.textContent).catch(() => ''));
  await page.mouse.click(hb.x + hb.width / 2, hb.y + hb.height / 2);
  await wait(200);
  const clicked = await text('#panel h2');
  check('clicking the illustration selects a structure', clicked.length > 0, clicked);
  check('list marks the selection', (await count('#list .item[aria-current="true"]')) === 1);

  await page.click('#p2d-tab-clinical');
  check('2D clinical tab opens', await page.$eval('#p2d-content-clinical', (n) => !n.hidden && n.textContent.length > 40));
  await page.click('#p2d-tab-data');
  check('2D data tab has a table', (await count('#p2d-content-data th')) >= 3);

  await page.type('#search', 'hipocampo');
  check('2D search finds the hippocampus', (await count('#list .item')) === 1, await text('#list .item'));
  await page.$eval('#search', (i) => i.select());
  await page.keyboard.press('Backspace');
  await page.type('#search', 'figado');
  check('2D search ignores accents ("figado" finds Fígado)', (await text('#list')).includes('Fígado'));
  await page.$eval('#search', (i) => i.select());
  await page.keyboard.press('Backspace');

  /* ------------------------- header stability ------------------------- */
  const modeX = await x('#btn-mode-2d');
  await page.click('#btn-sound');
  await wait(80);
  check('2D|3D does not move when the sound text changes', Math.abs((await x('#btn-mode-2d')) - modeX) < 0.5);
  await page.click('#btn-sound');

  /* ---------------------------- help dialog ---------------------------- */
  await page.click('#btn-help');
  await wait(200);
  check('help dialog opens with the 2D steps', (await page.$eval('#help', (d) => d.open)) && (await text('#help-title')) === 'Como usar' && (await text('#help')).includes('Troque para a vista do encéfalo'));
  await page.screenshot({ path: path.join(SHOTS, 'help.png') });
  await page.keyboard.press('Escape');
  await wait(200);
  check('Esc closes the help and keeps the selection', !(await page.$eval('#help', (d) => d.open)) && (await text('#panel h2')) === clicked);

  /* ------------------------ prev / next, view switch ------------------------ */
  await page.click('#panel .panel-step button:nth-child(2)');
  await wait(200);
  const next = await text('#panel h2');
  check('"Próxima" selects another structure', next !== clicked, `${clicked} -> ${next}`);
  check('focus stays on "Próxima" after the panel changes', await page.evaluate(() => document.activeElement?.textContent === 'Próxima'));
  await page.click('#panel .panel-step button:nth-child(1)');
  await wait(200);
  check('"Anterior" goes back', (await text('#panel h2')) === clicked);

  await page.click('#btn-brain');
  await wait(300);
  check('brain view switches', await page.evaluate(() => document.querySelector('#view-brain').dataset.active === 'true' && document.querySelector('#view-body').dataset.active === 'false'));
  await page.click('#btn-body');

  /* ------------------------------ 3D ------------------------------ */
  await page.click('#btn-mode-3d');
  await wait(2500);
  check('2D|3D stays in the same place in 3D', Math.abs((await x('#btn-mode-2d')) - modeX) < 0.5);
  check('3D screen is visible and 2D hidden', await page.evaluate(() => document.querySelector('#layout-3d').dataset.active === 'true' && document.querySelector('#layout-2d').dataset.active === 'false'));
  check('region buttons are in the left slot', (await count('[id^="btn-region-"]')) === 5);
  check('canvas created', (await count('#viewer-host canvas')) === 1);
  const groups = await count('#list-3d .group-toggle');
  check('3D index has groups, collapsed', groups >= 10 && (await count('#list-3d .item')) === 0, `${groups} groups`);
  check('muscles and skeleton are on by default', await page.$eval('#btn-layer-muscles', (b) => b.getAttribute('aria-pressed') === 'true') && (await page.$eval('#btn-layer-organs', (b) => b.getAttribute('aria-pressed') === 'false')));
  await wait(1500);
  await page.screenshot({ path: path.join(SHOTS, '3d-default.png') });

  // search by group name
  await page.type('#search-3d', 'quadriceps');
  const quad = await page.$$eval('#list-3d .item', (n) => n.map((x) => x.textContent));
  check('3D search "quadriceps" finds both legs', quad.length === 8 && quad.every((q) => /reto femoral|vasto/.test(q)), `${quad.length}: ${quad.slice(0, 3).join(' | ')}...`);
  await page.click('#list-3d .item[data-key="rectus_femoris.left"]');
  await wait(1200);
  check('picking from the list selects it', (await text('#panel-3d h2')).includes('reto femoral'), await text('#panel-3d h2'));
  await page.click('#p3d-tab-data');
  const rows = await page.$$eval('#p3d-content-data th', (n) => n.map((x) => x.textContent));
  check('muscle data has origin, insertion, nerve and artery', ['Origem', 'Inserção', 'Inervação', 'Irrigação'].every((r) => rows.includes(r)), rows.join(', '));
  await page.screenshot({ path: path.join(SHOTS, '3d-selected.png') });
  await page.$eval('#search-3d', (i) => i.select());
  await page.keyboard.press('Backspace');

  // hover and click in the scene
  const box = await (await page.$('#viewer-host canvas')).boundingBox();
  let hit = null;
  for (let fy = 0.2; fy <= 0.9 && !hit; fy += 0.05) {
    for (let fx = 0.35; fx <= 0.65 && !hit; fx += 0.03) {
      await page.mouse.move(box.x + box.width * fx, box.y + box.height * fy);
      await wait(70);
      if ((await count('#stage-3d .tooltip-box')) === 1) hit = { fx, fy, name: await page.$eval('#stage-3d .tooltip-name', (n) => n.textContent) };
    }
  }
  check('hovering the scene shows a tooltip', Boolean(hit), hit?.name);
  if (hit) {
    await page.mouse.click(box.x + box.width * hit.fx, box.y + box.height * hit.fy);
    await wait(500);
    check('clicking the scene selects that structure', (await count('#list-3d .item[aria-current="true"]')) === 1 && (await text('#panel-3d h2')).length > 0, await text('#panel-3d h2'));
    check('the address records the selection', (await page.evaluate(() => location.search + location.hash)).startsWith('?mode=3d#'));
    await page.keyboard.press('Escape');
    await wait(200);
    check('Esc clears the 3D selection', (await text('#panel-3d')).includes('Nada selecionado'));
  }

  // dragging must not select
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.55, { steps: 6 });
  await page.mouse.up();
  await wait(300);
  check('dragging to rotate does not select', (await text('#panel-3d')).includes('Nada selecionado'));

  // layers: organs are loaded only when turned on
  const requests = [];
  page.on('request', (r) => requests.push(r.url()));
  await page.click('#btn-layer-organs');
  await wait(2000);
  check('turning on "Órgãos" fetches the organ files', requests.some((u) => /digestive\.bin/.test(u)) && requests.some((u) => /cardiac\.bin/.test(u)));
  check('turning on a layer does not load the vessels', !requests.some((u) => /arterial\.bin|venous\.bin/.test(u)));

  // choosing a hidden structure turns its layer on
  await page.click('#btn-layer-vessels');
  await wait(200);
  await page.click('#btn-layer-vessels'); // off again
  await wait(300);
  await page.type('#search-3d', 'aorta');
  await page.click('#list-3d .item[data-key="ascending_aorta"]');
  await wait(1500);
  check('selecting a vessel turns the vessels layer on by itself', await page.$eval('#btn-layer-vessels', (b) => b.getAttribute('aria-pressed') === 'true'));
  await page.$eval('#search-3d', (i) => i.select());
  await page.keyboard.press('Backspace');

  // a structure we wrote text for, and one we did not
  await page.type('#search-3d', 'umero');
  await page.click('#list-3d .item[data-key="humerus.left"]');
  await wait(500);
  check('the humerus has Portuguese text', (await text('#panel-3d h2')).startsWith('Úmero') && (await text('#panel-3d')).includes('colo cirúrgico'), await text('#panel-3d h2'));
  await page.$eval('#search-3d', (i) => i.select());
  await page.keyboard.press('Backspace');
  await page.type('#search-3d', 'hyoid');
  await page.click('#list-3d .item[data-key="hyoid_bone"]');
  await wait(500);
  check('a structure without text says so and keeps the English name', (await text('#panel-3d')).includes('Ainda não escrevi um texto') && (await text('#panel-3d h2')).toLowerCase().includes('hyoid'), await text('#panel-3d h2'));
  await page.$eval('#search-3d', (i) => i.select());
  await page.keyboard.press('Backspace');

  // region buttons
  await page.click('#btn-region-head');
  await wait(900);
  await page.screenshot({ path: path.join(SHOTS, '3d-head.png') });
  await page.click('#btn-region-all');
  await wait(900);

  // prev / next in 3D
  await page.type('#search-3d', 'gluteo');
  await page.click('#list-3d .item[data-key="gluteus_medius.left"]');
  await wait(400);
  await page.click('#panel-3d .panel-step button:nth-child(2)');
  await wait(300);
  const afterNext = await text('#panel-3d h2');
  check('3D "Próxima" follows the index order', afterNext.includes('glúteo médio') || afterNext.includes('glúteo mínimo'), afterNext);
  await page.$eval('#search-3d', (i) => i.select());
  await page.keyboard.press('Backspace');

  /* --------------------------- 2D <-> 3D links --------------------------- */
  await page.click('#btn-mode-2d');
  await wait(400);
  await page.type('#search', 'estomago');
  await page.click('#list .item');
  await wait(300);
  await page.click('#panel .panel-actions .view-action');
  await wait(1500);
  check('"Ver em 3D" opens the 3D mode on the same structure', (await page.$eval('#btn-mode-3d', (b) => b.getAttribute('aria-pressed') === 'true')) && (await text('#panel-3d h2')).toLowerCase().includes('estômago'), await text('#panel-3d h2'));
  check('the 3D panel reuses the 2D text and offers "Ver no 2D"', (await text('#panel-3d .panel-actions .view-action')) === 'Ver no 2D');
  await page.screenshot({ path: path.join(SHOTS, '3d-from-2d.png') });
  await page.click('#panel-3d .panel-actions .view-action');
  await wait(500);
  check('"Ver no 2D" goes back to the stomach in 2D', (await page.$eval('#btn-mode-2d', (b) => b.getAttribute('aria-pressed') === 'true')) && (await text('#panel h2')).toLowerCase().includes('estômago'), await text('#panel h2'));

  /* ---------------------------- address ---------------------------- */
  await page.goto(`${url}?mode=3d#gluteus_medius.left`, { waitUntil: 'load' });
  await wait(3000);
  check('opening the address with ?mode=3d#structure restores it', (await page.$eval('#btn-mode-3d', (b) => b.getAttribute('aria-pressed') === 'true')) && (await text('#panel-3d h2')).includes('glúteo médio'), await text('#panel-3d h2'));
  await page.goto(`${url}#UBERON_0000948`, { waitUntil: 'load' });
  await wait(900);
  check('opening the address with a 2D id restores it', (await text('#panel h2')).length > 0, await text('#panel h2'));

  check('no console errors, page errors or failed requests', errors.length === 0, errors.slice(0, 3).join(' || '));
} finally {
  await browser.close();
  await server.close();
}

const failed = results.filter((r) => !r).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
