import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ar from './ar.json';
import en from './en.json';

// Read saved language from localStorage (set by ThemeContext)
const savedLang = localStorage.getItem('dawaya_lang') || 'ar';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      ar: { translation: ar },
      en: { translation: en },
    },
    lng: savedLang,         // ← Respect user's last chosen language on reload
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,   // Prevents blank screen flash on language change
    },
  });

export default i18n;
