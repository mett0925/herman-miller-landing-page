import { useEffect, useRef, useState } from 'react';
import { useLang } from '../lang.jsx';

const SITES = [
  { name: 'MillerKnoll', href: 'https://www.millerknoll.com/' },
  { name: 'Knoll', href: 'https://www.knoll.com/' },
  { name: 'Design Within Reach', href: 'https://www.dwr.com/' },
  { name: 'HAY', href: 'https://www.hay.com/' },
  { name: 'Muuto', href: 'https://www.muuto.com/' },
];

export default function FamilySite() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const btnRef = useRef(null);

  // Open: a click or focus outside closes it, and so does Escape, which hands focus back to the button.
  useEffect(() => {
    if (!open) return undefined;
    const onOutside = (e) => !rootRef.current.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      btnRef.current.focus();
    };
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={`family${open ? ' is-open' : ''}`} ref={rootRef}>
      <button className="family-site" type="button" ref={btnRef} aria-expanded={open} aria-controls="family-list" onClick={() => setOpen((o) => !o)}>
        FAMILY SITE <span aria-hidden="true">⌄</span>
      </button>
      <ul id="family-list" className="family-list">
        {SITES.map(({ name, href }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              {name}
              <span className="sr-only">{t({ ko: ' (새 탭에서 열림)', en: ' (opens in a new tab)' })}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
