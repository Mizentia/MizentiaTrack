export function applyFontTokens(fontFamily = 'hind', fontScale = 100) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-font', fontFamily);
  document.documentElement.setAttribute('data-font-scale', String(fontScale));
}
