import { useLang } from '../lang.jsx';

export default function LangSwitch({ className }) {
  const { lang, switchLang } = useLang();
  return (
    <p className={className}>
      <button type="button" aria-label="한국어 (KOR)" lang="ko" aria-pressed={lang === 'ko'} onClick={() => switchLang('ko')}>
        KOR
      </button>{' '}
      |{' '}
      <button type="button" aria-label="English (ENG)" lang="en" aria-pressed={lang === 'en'} onClick={() => switchLang('en')}>
        ENG
      </button>
    </p>
  );
}
