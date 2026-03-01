import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import i18n from '@/i18n';

type Language = 'en' | 'ta';

interface LanguageContextType {
  language: Language;
  toggleLang: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(
    (i18n.resolvedLanguage as Language) || 'en'
  );

  useEffect(() => {
    const savedLang = (localStorage.getItem('language') as Language) || undefined;
    if (savedLang && (savedLang === 'en' || savedLang === 'ta')) {
      setLanguageState(savedLang);
      void i18n.changeLanguage(savedLang);
    }
  }, []);

  const toggleLang = () => {
    setLanguageState((prev) => {
      const next = prev === 'en' ? 'ta' : 'en';
      localStorage.setItem('language', next);
      void i18n.changeLanguage(next);
      return next;
    });
  };

  const t = useMemo(() => {
    return (key: string) => {
      return i18n.t(key);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
};
