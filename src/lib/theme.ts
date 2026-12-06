export const themeKey = 'portfolio-theme';
export const themeColors = { light: '#ffffff', dark: '#0a0a0a' } as const;
export type Theme = keyof typeof themeColors;

// Runs in the document head before the first paint, independently of hydration.
export const initializeTheme = `(() => {
  let dark = false;
  try { dark = localStorage.getItem(${JSON.stringify(themeKey)}) === 'dark'; } catch {}
  if (dark) document.documentElement.dataset.theme = 'dark';
  const meta = document.querySelector('meta[name="theme-color"]') || document.createElement('meta');
  meta.name = 'theme-color';
  meta.content = dark ? ${JSON.stringify(themeColors.dark)} : ${JSON.stringify(themeColors.light)};
  if (!meta.isConnected) document.head.append(meta);
})();`;
