import { createElement, useEffect, useRef } from 'react';
import { connectThemeSwitch, themeSwitchIcons } from './theme-switch';

export function ThemeSwitch() {
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (button.current) return connectThemeSwitch(button.current);
  }, []);

  return createElement('button', {
    ref: button,
    type: 'button',
    className: 'sc-theme-toggle',
    title: 'Switch theme',
    'aria-label': 'Switch theme',
    dangerouslySetInnerHTML: { __html: themeSwitchIcons },
  });
}
