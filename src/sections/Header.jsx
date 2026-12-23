import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LangSwitch from '../components/LangSwitch.jsx';
import { useLang } from '../lang.jsx';
import MenuPanel from './MenuPanel.jsx';
import './Header.css';

export const NAV = [
  { label: { ko: '회사소개', en: 'About' }, href: '#about' },
  { label: { ko: '제품', en: 'Products' }, href: '#products' },
  { label: { ko: '지속가능성', en: 'Sustainability' }, href: '#sustainability' },
  { label: { ko: '쇼룸', en: 'Showrooms' }, href: '#showrooms' },
  { label: { ko: '문의', en: 'Contact' }, href: '#footer' },
];

export default function Header() {
  const { lang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuShown, setMenuShown] = useState(false); // stays true until the closing animation has finished
  const [active, setActive] = useState(0);
  const navRef = useRef(null);
  const headerRef = useRef(null);
  const underlineRef = useRef(null);
  const menuBtnRef = useRef(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    // Transparent over the hero; the background comes in as the next section reaches the header, whose white text needs it.
    const scrolled = ScrollTrigger.create({
      trigger: '#about',
      start: () => `top top+=${header.offsetHeight}`,
      onEnter: () => header.classList.add('is-scrolled'),
      onLeaveBack: () => header.classList.remove('is-scrolled'),
    });
    // Once the footer is fully on screen the header slides up out of the way; scrolling back brings it down.
    const hidden = ScrollTrigger.create({
      trigger: '#footer',
      start: 'bottom bottom+=40', // 40px before the end, so it still fires when the very bottom is not quite reached
      onEnter: () => header.classList.add('is-hidden'),
      onLeaveBack: () => header.classList.remove('is-hidden'),
    });
    return () => {
      scrolled.kill();
      hidden.kill();
    };
  }, []);

  // Scroll-sync: the current item is the last nav section whose top has passed the middle of the screen.
  // Above About (the hero) it stays on the first item, as the comp shows it.
  useLayoutEffect(() => {
    const targets = NAV.map(({ href }, i) => [i, document.querySelector(href)]).filter(([, el]) => el);
    const pick = () => {
      const mid = window.innerHeight / 2;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // The footer is shorter than half a screen, so at the very bottom it is current even though its top never reaches the middle.
      const current = atBottom ? targets.at(-1)[0] : targets.reduce((found, [i, el]) => (el.getBoundingClientRect().top <= mid ? i : found), 0);
      setActive(current);
    };
    const trigger = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: pick, onRefresh: pick });
    return () => trigger.kill();
  }, []);

  // Open menu: lock page scroll and take the page out of the tab order; closing hands focus back to the button.
  useEffect(() => {
    if (!menuOpen) return undefined;
    setMenuShown(true);
    const root = document.documentElement;
    const page = document.getElementById('smooth-wrapper');
    root.style.overflow = 'hidden';
    if (page) page.inert = true;
    return () => {
      root.style.overflow = '';
      if (page) page.inert = false;
      menuBtnRef.current?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  // classList, not the className prop: a re-render would wipe the is-scrolled/is-hidden classes ScrollTrigger adds.
  useEffect(() => {
    headerRef.current.classList.toggle('is-menu-open', menuShown);
  }, [menuShown]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const onMenuHidden = useCallback(() => setMenuShown(false), []);

  // The underline sits under the current item and previews the hovered one.
  // It is 9px wider than the label and centred under it. Reduced motion: it jumps there.
  const moveUnderline = (i, instant = false) => {
    const item = navRef.current?.children[i];
    if (!item) return;
    const reduce = instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(underlineRef.current, { x: item.offsetLeft - 4.5, width: item.offsetWidth + 9, duration: reduce ? 0 : 0.45, ease: 'power3.out', overwrite: true });
  };

  const isFirstPlacement = useRef(true);
  useEffect(() => {
    moveUnderline(active, isFirstPlacement.current);
    isFirstPlacement.current = false;
  }, [active, lang]); // label widths change with the language

  return (
    <>
      <header className="header" ref={headerRef}>
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label={t({ ko: 'Herman Miller 홈', en: 'Herman Miller home' })}>
            <img src="/images/logo.svg" alt="" width="39.02" height="39.19" />
            <span>HermanMiller</span>
          </a>
          <nav className="gnb" aria-label={t({ ko: '주요 메뉴', en: 'Main menu' })} onMouseLeave={() => moveUnderline(active)}>
            <ul ref={navRef}>
              {NAV.map(({ label, href }, i) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={i === active ? 'location' : undefined}
                    onMouseEnter={() => moveUnderline(i)}
                    onFocus={() => moveUnderline(i)}
                    onBlur={() => moveUnderline(active)}
                  >
                    {t(label)}
                  </a>
                </li>
              ))}
            </ul>
            <span className="gnb-underline" ref={underlineRef} aria-hidden="true" />
          </nav>
          <LangSwitch className="lang" />
          <button
            className="menu-btn"
            type="button"
            ref={menuBtnRef}
            aria-label={menuOpen ? t({ ko: '전체 메뉴 닫기', en: 'Close menu' }) : t({ ko: '전체 메뉴 열기', en: 'Open menu' })}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <MenuPanel nav={NAV} active={active} open={menuOpen} menuBtnRef={menuBtnRef} onClose={closeMenu} onHidden={onMenuHidden} />
    </>
  );
}
