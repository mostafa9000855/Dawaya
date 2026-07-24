import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('dawaya_theme');
    return saved === 'dark';
  });

  const [dir, setDir] = useState(() => {
    return localStorage.getItem('dawaya_dir') || 'rtl';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('dawaya_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('dawaya_theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = dir === 'rtl' ? 'ar' : 'en';
    localStorage.setItem('dawaya_dir', dir);
  }, [dir]);

  const toggleTheme = () => setDarkMode(prev => !prev);

  const toggleLanguage = (lang) => {
    const newDir = lang === 'ar' ? 'rtl' : 'ltr';
    setDir(newDir);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme, dir, toggleLanguage }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
