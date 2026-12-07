import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import useTheme from '../../hooks/useTheme';
import styles from './ThemeToggle.module.css';

/**
 * The icon always shows the action available:
 * dark theme → Sun ("switch to light"), light theme → Moon ("switch to dark").
 */
const ThemeToggle = ({ className = '' }) => {
    const { theme, toggleTheme } = useTheme();
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const Icon = theme === 'dark' ? Sun : Moon;

    return (
        <button
            type="button"
            className={`${styles.toggle} ${className}`}
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
            data-testid="theme-toggle"
            data-theme-current={theme}
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={theme}
                    className={styles.icon}
                    initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                    <Icon aria-hidden="true" />
                </motion.span>
            </AnimatePresence>
        </button>
    );
};

export default ThemeToggle;
