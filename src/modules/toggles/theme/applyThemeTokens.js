import { THEMES } from '../../../core/constants/themes.js';

export function resolveEffectiveTheme(theme) {
  if (theme !== THEMES.SYSTEM) return theme || THEMES.DARK;
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? THEMES.LIGHT : THEMES.DARK;
  }
  return THEMES.DARK;
}

export function applyThemeTokens(theme) {
  if (typeof document === 'undefined') return;
  const effective = resolveEffectiveTheme(theme);
  document.documentElement.setAttribute('data-theme', effective);
}
