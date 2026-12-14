import { mountThemeSwitch, themeSwitchIcons } from '../exports/web/theme-switch.ts';
import { setupPalette } from './color.js';
import { version } from '../package.json';
import { type, spacing, radius } from '../tokens/tokens.json';

document.querySelector('#repo').textContent = `v${version} · Tags ↗`;

// Supersample the shallow curves so a one-pixel rise doesn't look like a break.
const currents = document.querySelector('.currents');
function drawCurrents() {
  const width = currents.clientWidth;
  if (!width) return;
  const styles = getComputedStyle(currents);
  currents.width = Math.round(width * window.devicePixelRatio);
  currents.height = Math.round(currents.width * 220 / 600);
  const buffer = document.createElement('canvas');
  const samples = window.devicePixelRatio < 2 ? 4 : 2;
  buffer.width = currents.width * samples;
  buffer.height = currents.height * samples;
  const scale = buffer.width / 600;
  const ctx = buffer.getContext('2d');
  ctx.scale(scale, scale);
  ctx.strokeStyle = styles.color;
  ctx.lineWidth = 1.25 * 600 / width;
  ctx.globalAlpha = 0.82;
  for (let i = 0; i < 14; i++) {
    const y = 83 + i * 7;
    const trough = 110 + i * 6;
    const crest = 39 + i * 9;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(72, y, 105, trough, 177, trough);
    ctx.bezierCurveTo(265, trough, 318, crest, 396, crest);
    ctx.bezierCurveTo(473, crest, 488, y + 16, 600, y + 16);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.fillStyle = styles.getPropertyValue('--survey');
  ctx.beginPath();
  ctx.arc(396, 15, 8, 0, Math.PI * 2);
  ctx.fill();

  const output = currents.getContext('2d');
  output.imageSmoothingQuality = 'medium';
  output.drawImage(buffer, 0, 0, currents.width, currents.height);
}
new ResizeObserver(drawCurrents).observe(currents);

mountThemeSwitch(document.querySelector('#theme'));
const live = document.querySelector('#live');
mountThemeSwitch(live);
const toggle = live.querySelector('button');
toggle.id = 'toggle';

const specimens = document.querySelectorAll('.specimens button');
for (const specimen of specimens) {
  const drawing = document.createElement('span');
  drawing.className = 'drawing';
  drawing.innerHTML = themeSwitchIcons;
  specimen.append(drawing);
  specimen.addEventListener('click', () => {
    if (specimen.getAttribute('aria-pressed') === 'false') toggle.click();
  });
}

const examples = document.querySelectorAll('.toolbar [aria-controls]');
for (const button of examples) {
  button.addEventListener('click', () => {
    for (const option of examples) {
      option.setAttribute('aria-pressed', option === button);
      document.getElementById(option.getAttribute('aria-controls')).hidden = option !== button;
    }
  });
}

let dismiss;
async function copy(value, message) {
  const notice = document.querySelector('#notice');
  try {
    await navigator.clipboard.writeText(value);
    notice.textContent = message;
  } catch {
    notice.textContent = 'Clipboard unavailable. Select the text to copy it.';
  }
  clearTimeout(dismiss);
  dismiss = setTimeout(() => { notice.textContent = ''; }, 2500);
}

document.querySelector('#copy').addEventListener('click', () => {
  copy(document.querySelector('.toolbar ~ pre:not([hidden]) code').textContent, 'Code copied');
});

const updatePalette = setupPalette(copy);

const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: dark)');
function showTheme() {
  drawCurrents();
  const theme = root.dataset.theme ?? (system.matches ? 'night' : 'paper');
  for (const specimen of specimens) {
    specimen.setAttribute('aria-pressed', specimen.dataset.theme === theme);
  }
  updatePalette(theme);
}
new MutationObserver(showTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
system.addEventListener('change', showTheme);
showTheme();

const scale = document.querySelector('#scale');
for (const group of type.groups) {
  for (const style of group.styles) {
    const family = type.families[style.family ?? group.family];
    const row = document.createElement('div');
    row.innerHTML = `<div><code>${style.name}</code>
      <span>${family.split('"')[1]} · ${style.fontWeight} · ${style.fontSize}</span></div>
      <div class="sample"></div>`;
    const sample = row.querySelector('.sample');
    sample.textContent = style.sample;
    Object.assign(sample.style, {
      fontFamily: family,
      fontSize: style.fontSize,
      fontWeight: style.fontWeight,
      lineHeight: style.lineHeight,
      letterSpacing: style.letterSpacing ?? 'normal',
    });
    scale.append(row);
  }
}

function showScale(id, tokens) {
  document.getElementById(id).innerHTML = tokens.map(({name, value}) =>
    `<div><code>${name}</code><span style="--size:${value}"></span><code>${value}</code></div>`
  ).join('');
}
showScale('spacing', spacing.tokens);
showScale('radius', radius.tokens);
