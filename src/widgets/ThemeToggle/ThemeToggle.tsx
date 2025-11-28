import React, { useEffect, useState } from 'react';
import styles from './ThemeToggle.module.scss';

const STORAGE_KEY = 'app-theme';
export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<'light'|'dark'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return (saved === 'dark') ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('theme-dark');
    } else {
      root.classList.remove('theme-dark');
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {}
  }, [theme]);

  const toggle = () => setTheme((t) => t === 'dark' ? 'light' : 'dark');

  return (
    <button
      className={styles.btn}
      onClick={toggle}
      aria-pressed={theme === 'dark'}
      aria-label="Переключатель тема день/ночь"
      title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
    >
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  );
};

export default ThemeToggle;
