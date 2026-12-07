import { useCallback, useState } from 'react';

const STORAGE_KEY = 'theme';
const THEME_COLORS = { dark: '#101b2d', light: '#f8f6f1' };

// index.html sets data-theme before first paint; React simply reads it back.
const readTheme = () =>
    typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light'
        ? 'light'
        : 'dark';

/**
 * Theme state backed by <html data-theme> + localStorage. Default: dark.
 * All colours live in CSS variables (src/index.css), so switching is a single
 * attribute change with no React re-render of the page.
 */
export default function useTheme() {
    const [theme, setThemeState] = useState(readTheme);

    const setTheme = useCallback((next) => {
        const root = document.documentElement;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!reduce) {
            root.classList.add('theme-transition');
            window.setTimeout(() => root.classList.remove('theme-transition'), 400);
        }

        root.setAttribute('data-theme', next);
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next]);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            /* storage unavailable (private mode): theme still applies for this visit */
        }
        setThemeState(next);
    }, []);

    const toggleTheme = useCallback(() => setTheme(readTheme() === 'dark' ? 'light' : 'dark'), [setTheme]);

    return { theme, setTheme, toggleTheme };
}
