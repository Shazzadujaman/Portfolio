'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

// ─── Types ───────────────────────────────────────────────────────────────────
type Theme = 'dark' | 'light';

interface ThemeContextValue {
  /** Current active theme */
  theme: Theme;
  /** Toggle between dark and light */
  toggleTheme: () => void;
  /** Set a specific theme */
  setTheme: (theme: Theme) => void;
}

const STORAGE_KEY = 'portfolio-theme';

// ─── Context ─────────────────────────────────────────────────────────────────
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/**
 * getInitialTheme
 *
 * Determines the initial theme by checking (in order):
 * 1. Saved preference in localStorage
 * 2. System color scheme preference
 * 3. Falls back to 'dark'
 */
function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';

  // Check localStorage first
  const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
  if (stored === 'dark' || stored === 'light') return stored;

  // Check system preference
  if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }

  return 'dark';
}

/**
 * applyTheme
 *
 * Adds/removes the 'dark' class on <html> and persists to localStorage.
 */
function applyTheme(theme: Theme) {
  const root = document.documentElement;

  if (theme === 'dark') {
    root.classList.add('dark');
    root.classList.remove('light');
  } else {
    root.classList.remove('dark');
    root.classList.add('light');
  }

  localStorage.setItem(STORAGE_KEY, theme);
}

// ─── Provider Component ──────────────────────────────────────────────────────

/**
 * ThemeProvider
 *
 * Wraps the application to provide dark/light theme management.
 * Persists the user's preference in localStorage and respects
 * the system's color scheme preference on first visit.
 *
 * @example
 * // In your root layout:
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 *
 * // In any child component:
 * const { theme, toggleTheme } = useTheme();
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  // Initialize theme on mount (client-side only)
  useEffect(() => {
    const initial = getInitialTheme();
    setThemeState(initial);
    applyTheme(initial);
    setMounted(true);
  }, []);

  // ── Set a specific theme ──
  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    applyTheme(newTheme);
  }, []);

  // ── Toggle between dark and light ──
  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      return next;
    });
  }, []);

  // Listen for system theme changes (in case user changes OS preference)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent) => {
      // Only auto-switch if user hasn't set a manual preference
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        const systemTheme: Theme = e.matches ? 'dark' : 'light';
        setThemeState(systemTheme);
        applyTheme(systemTheme);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Prevent flash of wrong theme by not rendering children until mounted
  // The HTML already has the correct class from the useEffect above
  if (!mounted) {
    return null;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ─── Hook ────────────────────────────────────────────────────────────────────

/**
 * useTheme
 *
 * Access the current theme and theme-switching functions.
 * Must be used within a <ThemeProvider>.
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within a <ThemeProvider>');
  }

  return context;
}

export default ThemeProvider;
