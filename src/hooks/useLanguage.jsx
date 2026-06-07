import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  // Set default state based on localStorage or fallback to English
  const [language, setLanguageState] = useState(() => {
    try {
      const stored = localStorage.getItem('adv_lang');
      return stored === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  // Apply language tags and conditional font settings to root DOM node
  useEffect(() => {
    try {
      localStorage.setItem('adv_lang', language);
    } catch (e) {
      console.warn("localStorage is not accessible", e);
    }

    const rootElement = document.documentElement;
    const bodyElement = document.body;

    if (language === 'hi') {
      rootElement.setAttribute('lang', 'hi');
      bodyElement?.classList.add('lang-hi');
    } else {
      rootElement.setAttribute('lang', 'en');
      bodyElement?.classList.remove('lang-hi');
    }
  }, [language]);

  const setLanguage = (lang) => {
    if (lang === 'en' || lang === 'hi') {
      setLanguageState(lang);
    }
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  // Safe translation helper
  const t = (keyPath) => {
    if (!keyPath) return '';
    
    // Support nested keys like "home.hero.title"
    const keys = keyPath.split('.');
    let value = translations[language];
    
    for (const key of keys) {
      if (value && Object.prototype.hasOwnProperty.call(value, key)) {
        value = value[key];
      } else {
        // Fallback to English if translation is missing in Hindi
        let fallbackValue = translations['en'];
        for (const fallbackKey of keys) {
          if (fallbackValue && Object.prototype.hasOwnProperty.call(fallbackValue, fallbackKey)) {
            fallbackValue = fallbackValue[fallbackKey];
          } else {
            return keyPath; // Return the path if key not found anywhere
          }
        }
        return fallbackValue;
      }
    }
    
    return typeof value === 'string' ? value : keyPath;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
