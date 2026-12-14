import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-core';

const { color } = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'));
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const url = new URL('../style-guide/index.html', import.meta.url).href;
let browser;

before(async () => {
  browser = await chromium.launch({ channel: 'chrome' });
});
after(() => browser?.close());

async function openGuide(t, colorScheme = 'light') {
  const page = await browser.newPage({ colorScheme });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  // Keep tests independent of OS clipboard permissions and user clipboard contents.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async value => { window.copied = value; } },
    });
  });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

test('the guide shows every token once in both system themes', async t => {
  const page = await openGuide(t);
  assert.ok((await page.textContent('#repo')).includes(`v${version}`));
  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme });
    const theme = colorScheme === 'light' ? 'paper' : 'night';
    await page.waitForSelector(`[data-theme="${theme}"][aria-pressed="true"]`);
    const swatches = await page.locator('.swatch').evaluateAll(buttons =>
      buttons.map(button => [button.dataset.token, button.querySelector('.value').textContent]));
    assert.equal(swatches.length, color.tokens.length);
    assert.deepEqual(Object.fromEntries(swatches),
      Object.fromEntries(color.tokens.map(token => [token.name, token.value[colorScheme]])));
  }
});

test('the real switch persists a keyboard choice and previews stay at native size', async t => {
  const page = await openGuide(t, 'dark');
  await page.locator('#live button').press('Space');
  await page.reload();
  assert.equal(await page.getAttribute('html', 'data-theme'), 'paper');
  await page.locator('#theme button').press('Enter');
  assert.equal(await page.getAttribute('html', 'data-theme'), 'night');
  for (const width of [320, 390, 768, 801, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    const sizes = await page.locator('.drawing, .drawing svg:visible').evaluateAll(elements =>
      elements.map(el => [el.getBoundingClientRect().width, el.getBoundingClientRect().height]));
    assert.deepEqual(sizes, [[44, 44], [32, 32], [44, 44], [32, 32]]);
  }
});

test('accent, selection and chart fill follow the preset and theme', async t => {
  const page = await openGuide(t);
  for (const [index, roles] of Object.values(color.palettes).entries()) {
    await page.locator('#presets button').nth(index).click();
    for (const theme of ['night', 'paper']) {
      await page.click(`.specimens [data-theme="${theme}"]`);
      const actual = await page.locator('#activity').evaluate(el => {
        const style = getComputedStyle(el);
        return ['--accent', '--selection', '--fill'].map(name => style.getPropertyValue(name).trim());
      });
      const key = theme === 'night' ? 'dark' : 'light';
      assert.deepEqual(actual, [roles.accent, roles.selection, roles.chartFill].map(name =>
        color.tokens.find(token => token.name === name).value[key]));
    }
  }
  const first = await page.getAttribute('#line', 'd');
  await page.getByRole('button', { name: 'Ascent' }).press('Enter');
  assert.notEqual(await page.getAttribute('#line', 'd'), first);
});

test('copy formats match CSS, React Native, SwiftUI and the current theme', async t => {
  const page = await openGuide(t, 'dark');
  const expected = {
    css: 'var(--scratch-chart-fill)',
    native: 'colors.night.scratchChartFill',
    swift: 'ScratchTokens.scratchChartFill.color',
    value: color.tokens.find(token => token.name === 'scratch-chart-fill').value.dark,
  };
  for (const [format, value] of Object.entries(expected)) {
    await page.selectOption('#format', format);
    await page.click('[data-token="scratch-chart-fill"]');
    assert.equal(await page.evaluate(() => window.copied), value);
  }
});
