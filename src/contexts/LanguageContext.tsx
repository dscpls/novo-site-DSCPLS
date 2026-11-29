import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from '../lib/i18n';
import { detectLanguageByLocation, guessLanguageFromBrowser } from '../lib/geoLanguage';

const MANUAL_OVERRIDE_KEY = 'dscpls_lang_override';
const GEO_SESSION_KEY = 'dscpls_geo_lang';

function isValidLanguage(value: string | null): value is Language {
  return value === 'pt' || value === 'en' || value === 'es';
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'pt';

  const manual = localStorage.getItem(MANUAL_OVERRIDE_KEY);
  if (isValidLanguage(manual)) {
    return manual;
  }

  const sessionGeo = sessionStorage.getItem(GEO_SESSION_KEY);
  if (isValidLanguage(sessionGeo)) {
    return sessionGeo;
  }

  return guessLanguageFromBrowser();
}

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: keyof typeof translations.pt) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>(() => getInitialLanguage());

  useEffect(() => {
    const manual = localStorage.getItem(MANUAL_OVERRIDE_KEY);
    if (isValidLanguage(manual)) {
      return;
    }

    let cancelled = false;
    detectLanguageByLocation().then((detected) => {
      if (cancelled) return;
      if (localStorage.getItem(MANUAL_OVERRIDE_KEY)) return;
      sessionStorage.setItem(GEO_SESSION_KEY, detected);
      setLang(detected);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    }
  }, [lang]);

  const changeLang = (l: Language) => {
    setLang(l);
    localStorage.setItem(MANUAL_OVERRIDE_KEY, l);
    localStorage.setItem('dscpls_lang', l);
  };

  const t = (key: keyof typeof translations.pt) => {
    const dict = translations[lang] || translations.pt;
    return dict[key] || translations.pt[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
