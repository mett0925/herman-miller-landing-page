import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import LangSwitch from '../components/LangSwitch.jsx';
import { useLang } from '../lang.jsx';
import { NEWS } from './News.jsx';

// GSAP "Timeline clear() and rebuild": one timeline, cleared and rebuilt on every toggle.
// Opening uses fromTo (always starts from a known state); closing uses to (picks up from wherever an interrupted
// open left things) and plays the entrance back in reverse order: copy out, items out, panels slide back out.
export default function MenuPanel({ nav, active, open, menuBtnRef, onClose, onHidden }) {
  const { t } = useLang();
  const rootRef = useRef(null);
  const tlRef = useRef(null);
  const latest = NEWS[0];

  useLayoutEffect(() => {
    tlRef.current = gsap.timeline();
    return () => tlRef.current.kill();
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const tl = tlRef.current;
    const q = gsap.utils.selector(root);
    const bars = menuBtnRef.current.querySelectorAll('span');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    tl.clear();

    if (open) {
      tl.set(root, { visibility: 'visible' })
        .fromTo(q('.menu-bg'), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0)
        .fromTo(q('.menu-panel'), { x: '101%' }, { x: '0%', duration: 0.6, ease: 'back.out', stagger: 0.2 }, 0)
        .fromTo(q('.menu-item'), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 1.2, ease: 'expo.out', stagger: 0.03 }, 0.1)
        // Hamburger to X: outer bars cross, the middle one fades.
        .to(bars[0], { y: 8, rotation: 45, backgroundColor: '#111', duration: 0.35, ease: 'back.out(1.4)' }, 0.06)
        .to(bars[2], { y: -8, rotation: -45, width: 28, backgroundColor: '#111', duration: 0.35, ease: 'back.out(1.4)' }, 0.06)
        .to(bars[1], { opacity: 0, duration: 0.2 }, 0.06)
        .fromTo(q('.menu-fade'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out', stagger: 0.05 }, 0.4);
    } else {
      tl.to(q('.menu-fade'), { opacity: 0, y: 8, duration: 0.2, ease: 'power2.in', stagger: { each: 0.03, from: 'end' } }, 0)
        .to(q('.menu-item'), { opacity: 0, x: -20, duration: 0.3, ease: 'power2.in', stagger: { each: 0.03, from: 'end' } }, 0)
        .to(bars[0], { y: 0, rotation: 0, backgroundColor: '#fff', duration: 0.2, ease: 'power3.in' }, 0)
        .to(bars[2], { y: 0, rotation: 0, width: 18, backgroundColor: '#fff', duration: 0.2, ease: 'power3.in' }, 0)
        .to(bars[1], { opacity: 1, duration: 0.2 }, 0)
        .to(q('.menu-panel'), { x: '101%', duration: 0.5, ease: 'back.in(1.2)', stagger: { each: 0.2, from: 'end' } }, 0.15)
        .to(q('.menu-bg'), { opacity: 0, duration: 0.3, ease: 'power2.in' }, '>-0.3')
        // Hand the bars back to CSS so the hamburger's own hover works again.
        .set(bars, { clearProps: 'transform,width,backgroundColor,opacity' })
        .set(root, { visibility: 'hidden' })
        .call(onHidden);
    }
    // A timeline that already finished has left the global timeline; play(0) puts the rebuilt one back on it.
    tl.play(0);
    if (reduce) tl.progress(1);
  }, [open, menuBtnRef, onHidden]);

  // Open: focus the first link; Escape closes.
  useEffect(() => {
    if (!open) return undefined;
    rootRef.current.querySelector('.menu-link')?.focus({ preventScroll: true });
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div id="site-menu" className="menu" ref={rootRef} inert={!open}>
      <div className="menu-bg" onClick={onClose} aria-hidden="true" />

      <nav className="menu-panel menu-top" aria-label={t({ ko: '전체 메뉴', en: 'Full menu' })}>
        <ul className="menu-list">
          {nav.map(({ label, href }, i) => (
            <li key={href} className="menu-item">
              <a
                className="menu-link"
                href={href}
                aria-current={i === active ? 'location' : undefined}
                onClick={onClose}
              >
                {t(label)}
              </a>
            </li>
          ))}
        </ul>
        <LangSwitch className="menu-lang menu-fade" />
      </nav>

      <div className="menu-panel menu-news">
        <p className="menu-news-label menu-fade">NEWSROOM</p>
        <p className="menu-news-title menu-fade">{t(latest.title)}</p>
        <p className="menu-news-meta menu-fade">
          {t(latest.tag)} · <time dateTime={latest.date.replaceAll('.', '-')}>{latest.date}</time>
        </p>
        <a className="menu-news-link menu-fade" href="#news" onClick={onClose}>
          {t({ ko: '소식 보기', en: 'View news' })} <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="menu-panel menu-foot">
        <ul className="menu-policy menu-fade">
          <li><a href="#" aria-disabled="true">{t({ ko: '개인정보처리방침', en: 'Privacy Policy' })}</a></li>
          <li><a href="#" aria-disabled="true">{t({ ko: '이용약관', en: 'Terms of Use' })}</a></li>
        </ul>
        <p className="menu-copy menu-fade">© 2026 Herman Miller</p>
        <img className="menu-mark" src="/images/logo.svg" alt="" width="39" height="39" />
      </div>
    </div>
  );
}
