import FamilySite from '../components/FamilySite.jsx';
import { useLang } from '../lang.jsx';
import './Footer.css';

const FOOTER_NAV = [
  { label: { ko: '회사소개', en: 'About' }, href: '#about' },
  { label: { ko: '제품', en: 'Products' }, href: '#products' },
  { label: { ko: '지속가능성', en: 'Sustainability' }, href: '#sustainability' },
  { label: { ko: '쇼룸', en: 'Showrooms' }, href: '#showrooms' },
  { label: { ko: '소식', en: 'News' }, href: '#news' },
  { label: { ko: '문의', en: 'Contact' }, href: '#footer' },
];

export default function Footer() {
  const { t } = useLang();
  return (
    <footer id="footer" className="section footer">
      <span className="footer-line" aria-hidden="true" />
      <div className="wrap">
        <div className="footer-top">
          <a className="footer-brand" href="#top" aria-label={t({ ko: 'Herman Miller 홈', en: 'Herman Miller home' })}>
            <img src="/images/logo.svg" alt="" width="39.02" height="39.19" />
            <span>HermanMiller</span>
          </a>
          <FamilySite />
        </div>
        <nav className="footer-nav" aria-label={t({ ko: '하단 메뉴', en: 'Footer menu' })}>
          <ul>
            {FOOTER_NAV.map(({ label, href }) => (
              <li key={href}>
                <a href={href}>{t(label)}</a>
              </li>
            ))}
          </ul>
        </nav>
        <span className="footer-divider" aria-hidden="true" />
        <div className="footer-meta">
          <address className="footer-info">
            Herman Miller | 855 East Main Avenue, Zeeland, Michigan, USA
            <br />
            {t({ ko: '포트폴리오 연습용 시안입니다. 이미지', en: 'Practice design for a portfolio. Images' })} © Herman Miller
          </address>
          <ul className="footer-policy">
            <li><a href="#" aria-disabled="true" className="is-strong">{t({ ko: '개인정보처리방침', en: 'Privacy Policy' })}</a></li>
            <li><a href="#" aria-disabled="true">{t({ ko: '이용약관', en: 'Terms of Use' })}</a></li>
          </ul>
        </div>
        <p className="footer-copy">© 2026 Herman Miller. All rights reserved.</p>
      </div>
    </footer>
  );
}
