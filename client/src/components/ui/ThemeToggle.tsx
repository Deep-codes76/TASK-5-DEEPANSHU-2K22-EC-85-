import React, { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, setTheme } = useContext(ThemeContext);
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      onClick={() => setTheme(next)}
      aria-pressed={theme === 'dark'}
      className="theme-toggle"
      style={{ padding: '6px 10px', borderRadius: 6 }}
    >
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}