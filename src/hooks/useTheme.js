import { useCallback, useSyncExternalStore } from 'react';

export const THEME_STORAGE_KEY = 'portfolio-theme';
const VALID_THEMES = new Set(['dark', 'light']);
const listeners = new Set();

function isValidTheme(value) {
  return VALID_THEMES.has(value);
}

function readTheme() {
  if (typeof document === 'undefined') return 'dark';
  const current = document.documentElement.dataset.theme;
  return isValidTheme(current) ? current : 'dark';
}

function subscribe(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function applyTheme(next) {
  const root = document.documentElement;
  root.dataset.theme = next;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', next === 'light' ? '#f5f5f7' : '#101114');
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    /* ignore storage restrictions */
  }
  listeners.forEach((fn) => fn());
}

/**
 * Switch between dark and light themes with a diagonal sunrise/nightfall sweep
 * using the View Transitions API when available.
 */
export function setTheme(next) {
  const current = readTheme();
  if (!isValidTheme(next) || next === current) return;

  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startVT = typeof document !== 'undefined' ? document.startViewTransition?.bind(document) : null;

  if (!startVT || reduceMotion) {
    applyTheme(next);
    return;
  }

  const clipFrames =
    next === 'light'
      ? [
          'polygon(100% 0%, 100% 0%, 125% 100%, 125% 100%)',
          'polygon(-25% 0%, 100% 0%, 125% 100%, 0% 100%)',
        ]
      : [
          'polygon(-25% 0%, -25% 0%, 0% 100%, 0% 100%)',
          'polygon(-25% 0%, 100% 0%, 125% 100%, 0% 100%)',
        ];

  const transition = startVT(() => applyTheme(next));
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: clipFrames },
        {
          duration: 560,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    })
    .catch(() => {});
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'dark');

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme]);

  return {
    theme,
    isLight: theme === 'light',
    setTheme,
    toggleTheme,
  };
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY && isValidTheme(event.newValue) && event.newValue !== readTheme()) {
      applyTheme(event.newValue);
    }
  });
}
