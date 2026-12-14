import { color } from '../tokens/tokens.json';

const examples = {
  kelp: ['Break', 'break/break-icon.svg'],
  phosphor: ['Trace', 'trace/trace-signal.png'],
  cyanotype: ['Scratch', 'scratch/scratch-stroke.png'],
  slate: ['Gauge', 'gauge/gauge-ticks-night.svg'],
};

const labels = {
  'ink-soft': 'Soft ink', 'rule-strong': 'Outline', 'survey-wash': 'Wash',
};
const title = name => name.charAt(0).toUpperCase() + name.slice(1);
const tokens = new Map(color.tokens.map(token => [token.name, token]));

function swatch(name, label) {
  return `<button class="swatch" type="button" data-token="${name}">
    <span style="background:var(--${name})"></span>
    <span class="role">${label}</span>
    <code class="value"></code>
  </button>`;
}

function renderPalette() {
  const families = Object.entries(color.palettes);
  const accents = new Set(families.flatMap(([, roles]) => Object.values(roles)));
  document.querySelector('#shared').innerHTML = [...tokens.keys()]
    .filter(name => !accents.has(name))
    .map(name => swatch(name, labels[name] ?? title(name))).join('');

  document.querySelector('#accents').innerHTML = families.map(([name, roles]) =>
    `<div>${swatch(roles.accent, title(name))}${swatch(roles.selection, title(name) + ' selection')}${swatch(roles.chartFill, title(name) + ' chart fill')}</div>`
  ).join('');

  const presets = document.querySelector('#presets');
  for (const [name, roles] of families) {
    const button = document.createElement('button');
    button.type = 'button';
    button.style.setProperty('--accent', `var(--${roles.accent})`);
    const example = examples[name];
    button.innerHTML = `${example ? `<img src="../icons/${example[1]}" width="36" height="36" alt="">` : ''}
      <span>${title(name)}${example ? `<small>Used in ${example[0]}</small>` : ''}</span>`;
    button.addEventListener('click', () => {
      for (const option of presets.children) option.setAttribute('aria-pressed', option === button);
      const style = document.querySelector('#activity').style;
      style.setProperty('--accent', `var(--${roles.accent})`);
      style.setProperty('--selection', `var(--${roles.selection})`);
      style.setProperty('--fill', `var(--${roles.chartFill})`);
    });
    presets.append(button);
  }
  presets.firstElementChild.click();
}

function setupActivity() {
  const metrics = document.querySelector('.metrics');
  const series = [
    ['Distance', 'km', [3.6, 5.8, 4.5, 8.1, 5.7, 6.4, 8.3]],
    ['Moving time', 'min', [30, 41, 38, 64, 48, 83, 60]],
    ['Ascent', 'm', [84, 148, 72, 95, 48, 181, 125]],
  ];
  for (const [label, unit, values] of series) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      for (const option of metrics.children) option.setAttribute('aria-pressed', option === button);
      const total = values.reduce((sum, n) => sum + n, 0);
      document.querySelector('#reading').innerHTML =
        `${Number(total.toFixed(1))} <span class="label">${unit}</span>`;
      const peak = Math.max(...values);
      const path = values.map((n, i) => `${i * 70},${96 - n / peak * 88}`).join(' L');
      document.querySelector('#line').setAttribute('d', 'M' + path);
      document.querySelector('#area').setAttribute('d', `M${path} L420,96 H0 Z`);
      document.querySelector('.plot svg').setAttribute('aria-label',
        `${label}, Monday through Sunday, in ${unit}: ${values.join(', ')}`);
    });
    metrics.append(button);
  }
  metrics.firstElementChild.click();
}

export function setupPalette(copy) {
  renderPalette();
  setupActivity();
  const format = document.querySelector('#format');
  const swatches = document.querySelectorAll('.swatch');
  let current = swatches[0];
  let theme;

  function reference(button) {
    const name = button.dataset.token;
    const key = name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
    switch (format.value) {
      case 'native': return `colors.${theme}.${key}`;
      case 'swift': return `ScratchTokens.${key}.color`;
      case 'value': return button.querySelector('.value').textContent;
      default: return `var(--${name})`;
    }
  }

  function inspect(button) {
    current = button;
    document.querySelector('#reference').textContent = reference(button);
    document.querySelector('#purpose').textContent = tokens.get(button.dataset.token).usage;
  }

  for (const button of swatches) {
    button.addEventListener('focus', () => inspect(button));
    button.addEventListener('mouseenter', () => inspect(button));
    button.addEventListener('click', () => {
      inspect(button);
      const value = reference(button);
      copy(value, `Copied ${value}`);
    });
  }

  function refresh() {
    const styles = getComputedStyle(document.documentElement);
    for (const button of swatches) {
      const name = button.dataset.token;
      const value = styles.getPropertyValue('--' + name).trim();
      button.querySelector('.value').textContent = value;
      button.title = `Copy ${reference(button)}`;
      button.setAttribute('aria-label', `${button.querySelector('.role').textContent}, ${value}. ${button.title}`);
    }
    inspect(current);
  }
  format.addEventListener('change', refresh);
  return nextTheme => {
    theme = nextTheme;
    refresh();
  };
}
