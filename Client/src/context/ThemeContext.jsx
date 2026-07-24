import React, { createContext, useContext, useState, useEffect } from 'react';
import i18n from '../locales/i18n';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('dawaya_theme');
    return saved === 'dark';
  });

  const [lang, setLang] = useState(() => {
    return localStorage.getItem('dawaya_lang') || 'ar';
  });

  // Derived direction from language
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Sync dark mode with <html> class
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

  // Sync language + direction + i18next whenever lang changes
  useEffect(() => {
    const root = document.documentElement;
    root.dir = dir;
    root.lang = lang;
    localStorage.setItem('dawaya_lang', lang);

    // ← This is the missing piece: tell i18next to actually switch language
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang, dir]);

  const toggleTheme = () => setDarkMode(prev => !prev);

  // Toggle between Arabic and English
  const toggleLanguage = (targetLang) => {
    // Accept 'ar' / 'en' or legacy 'ar' string
    const next = targetLang === 'en' ? 'en' : 'ar';
    setLang(next);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme, dir, lang, toggleLanguage }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
