export const themeSwitchIcons = `
<svg class="sc-theme-icon sc-theme-icon-paper" viewBox="0 0 32 32" fill="none" aria-hidden="true">
<path transform="translate(1.5 0)" d="M11.5 17a5.5 5.5 0 0 1 11 0" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
<path transform="translate(1.5 0)" d="M17 5v3M9.5 7.2l1.8 2.6M24.5 7.2l-1.8 2.6M5.8 11.8l2.7 1.5M28.2 11.8l-2.7 1.5M5.5 17h2.5M26 17h2.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
<path d="M3 23c3 3 6.5.4 10-2 3.2-2.2 6.1-3.9 8.4-3.1 1.8.6 2.1 2.3 1.1 2.8-.8.4-1.1-.7-2.2-.5-1.4.2-2 1.6-1.5 2.6 1.2 2.5 5.2.9 8.1.9 1.1 0 1.9.2 2.6.6" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
</svg>
<svg class="sc-theme-icon sc-theme-icon-night" viewBox="0 0 32 32" fill="none" aria-hidden="true">
<path d="M23.5 21.5A9 9 0 0 1 12 10a9 9 0 1 0 11.5 11.5Z" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
<path d="M21 5.5v4M19 7.5h4M26 12v3M24.5 13.5h3" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" />
<circle cx="17" cy="14" r=".8" fill="currentColor" />
</svg>
`;

export function connectThemeSwitch(button: HTMLButtonElement): () => void {
  const document = button.ownerDocument;
  const window = document.defaultView!;
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');

  function isNight() {
    const theme = root.dataset.theme;
    return theme === 'night' || theme === 'dark' || (theme === undefined && preference.matches);
  }

  function updateLabel() {
    const night = isNight();
    button.setAttribute('aria-label', night
      ? 'Current theme: Night. Switch to Paper'
      : 'Current theme: Paper. Switch to Night');
  }

  function toggle() {
    const theme = isNight() ? 'paper' : 'night';
    root.dataset.theme = theme;
    try {
      window.localStorage.setItem('small-currents-theme', theme);
    } catch {
      // The document can still switch themes when storage is unavailable.
    }
    updateLabel();
  }

  const observer = new window.MutationObserver(updateLabel);
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  button.addEventListener('click', toggle);
  preference.addEventListener('change', updateLabel);
  updateLabel();

  return () => {
    observer.disconnect();
    button.removeEventListener('click', toggle);
    preference.removeEventListener('change', updateLabel);
  };
}

export function mountThemeSwitch(container: HTMLElement): () => void {
  const button = container.ownerDocument.createElement('button');
  button.type = 'button';
  button.className = 'sc-theme-toggle';
  button.title = 'Switch theme';
  button.innerHTML = themeSwitchIcons;
  const disconnect = connectThemeSwitch(button);
  container.append(button);

  return () => {
    disconnect();
    button.remove();
  };
}
