import { createContext, useContext, useLayoutEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const LangContext = createContext(null);

// The language lives in the URL (?lang=en), so a reload or a shared link keeps it. Korean is the default.
const langFromUrl = () => (new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ko');

export function LangProvider({ children }) {
  const [lang, setLang] = useState(langFromUrl);

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    ScrollTrigger.refresh(); // the other language wraps differently, so sections move
  }, [lang]);

  const switchLang = (next) => {
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    window.history.replaceState(null, '', url);
    setLang(next);
  };

  return <LangContext value={{ lang, switchLang }}>{children}</LangContext>;
}

// t picks the current language from a { ko, en } pair.
// Lists of translated text use language-independent keys: a remounted element would lose the state GSAP set on it.
export function useLang() {
  const { lang, switchLang } = useContext(LangContext);
  return { lang, switchLang, t: (text) => text[lang] };
}
