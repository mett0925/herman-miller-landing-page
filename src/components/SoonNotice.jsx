import { useEffect, useRef, useState } from 'react';
import { useLang } from '../lang.jsx';
import './SoonNotice.css';

const NOTICE_MS = 2400;

// Links to pages this coursework page does not have are marked aria-disabled="true".
// One delegated listener stops them from jumping to the top and says why, instead of failing silently.
export default function SoonNotice() {
  const { t } = useLang();
  const [label, setLabel] = useState('');
  const [shown, setShown] = useState(false);
  const timer = useRef(0);

  useEffect(() => {
    const onClick = (e) => {
      const target = e.target.closest('[aria-disabled="true"]');
      if (!target) return;
      e.preventDefault();
      setLabel(target.dataset.soon || target.textContent.replace('→', '').trim());
      setShown(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setShown(false), NOTICE_MS);
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className={`soon-notice${shown ? ' is-shown' : ''}`} role="status">
      {shown && (
        <p>
          <strong>{label}</strong>{t({ ko: ' 페이지는 준비 중입니다.', en: ': this page is coming soon.' })}
        </p>
      )}
    </div>
  );
}
