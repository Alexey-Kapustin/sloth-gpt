import type { Theme } from '@/shared/lib/theme/types';
import { readStorage, writeStorage } from '@/shared/lib/storage';

export const themeStorageKey = 'sloth.theme';

export function readStoredTheme(): Theme | null {
  const stored = readStorage('local', themeStorageKey);
  return stored === 'light' || stored === 'dark' ? stored : null;
}

export function systemTheme(): Theme {
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function storeTheme(theme: Theme) {
  writeStorage('local', themeStorageKey, theme);
}
