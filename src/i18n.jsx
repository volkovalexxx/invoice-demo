import { createContext, useContext, useState, useEffect } from 'react';
import enTranslations from './locales/en.json';
import ruTranslations from './locales/ru.json';

const translations = {
  en: enTranslations,
  ru: ruTranslations
};

const I18nContext = createContext();

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    // Check localStorage first
    const stored = localStorage.getItem('bybit-language');
    if (stored && (stored === 'en' || stored === 'ru')) return stored;
    
    // Auto-detect from browser
    const browserLang = navigator.language || navigator.userLanguage || '';
    return browserLang.toLowerCase().includes('ru') ? 'ru' : 'en';
  });

  useEffect(() => {
    localStorage.setItem('bybit-language', language);
  }, [language]);

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }
    return value || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ru' : 'en');
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within I18nProvider');
  }
  return context;
}
