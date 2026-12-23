import SectionHead from '../components/SectionHead.jsx';
import { useLang } from '../lang.jsx';
import './News.css';

export const NEWS = [
  { tag: { ko: '보도자료', en: 'Press release' }, tagWidth: 80, title: { ko: '게이밍 컬렉션 라인업', en: 'The gaming collection lineup' }, date: '2026.10.29' },
  { tag: { ko: '제품', en: 'Product' }, tagWidth: 52, title: { ko: '퍼포먼스 체어 5종', en: 'Five performance chairs' }, date: '2026.10.15' },
  { tag: { ko: '출판', en: 'Publishing' }, tagWidth: 52, title: { ko: 'A Way of Living', en: 'A Way of Living' }, date: '2026.09.30' },
  { tag: { ko: '작가 인터뷰', en: 'Artist interview' }, tagWidth: 108, title: { ko: '제시 슐레진저의 작업실', en: "Inside Jesse Schlesinger's studio" }, date: '2026.09.12' },
];

export default function News() {
  const { lang, t } = useLang();
  return (
    <section id="news" className="section news card-slider">
      <div className="wrap">
        <SectionHead label="NEWSROOM" lines={[t({ ko: '소식', en: 'News' })]} link={t({ ko: '전체 소식 보기', en: 'View all news' })} />
        <ul className="snap-row news-list">
          {NEWS.map((n, i) => (
            <li key={n.date} className="news-card zoom-on-hover">
              <a href="#" aria-disabled="true" data-soon={t(n.title)} data-reveal>
                <div className="media">
                  <img src={`/images/news-${i + 1}.png`} alt="" />
                </div>
                <span className="news-tag" style={lang === 'ko' ? { width: n.tagWidth } : { paddingInline: 14 }}>{t(n.tag)}</span>
                <div className="news-info">
                  <strong>{t(n.title)}</strong>
                  <time dateTime={n.date.replaceAll('.', '-')}>{n.date}</time>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
