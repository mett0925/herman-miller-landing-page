import SectionHead from '../components/SectionHead.jsx';
import { useLang } from '../lang.jsx';
import './Showrooms.css';

const SHOWROOMS = [
  {
    name: { ko: '밀라노 쇼룸', en: 'Milan Showroom' },
    meta: 'Milan | 2023',
    img: '/images/showroom-1.png',
    alt: { ko: '포스터가 걸린 어두운 전시 공간', en: 'Dark exhibition space hung with posters' },
    title: { ko: '디자인이 살아 숨쉬는 공간', en: 'A space where design comes alive' },
    desc: {
      ko: ['밀라노 디자인 위크 기간, 허먼밀러의 대표 컬렉션을', '실제 생활 공간처럼 꾸며 선보였습니다.'],
      en: ['During Milan Design Week, Herman Miller presented its', 'signature collections in settings styled like real homes.'],
    },
  },
  {
    name: { ko: '시카고 쇼룸', en: 'Chicago Showroom' },
    meta: 'Chicago | 1939',
    img: '/images/showroom-2.png',
    alt: { ko: '곡선 벽이 있는 흑백 쇼룸 사진', en: 'Black-and-white photo of a showroom with a curved wall' },
    title: { ko: '모던 디자인의 첫 무대', en: 'The first stage for modern design' },
    desc: {
      ko: ['1939년 시카고 머천다이즈 마트에 문을 연 쇼룸은', '길버트 로드가 직접 설계했습니다.'],
      en: ['The showroom that opened in 1939 at the Merchandise Mart', 'in Chicago was designed by Gilbert Rohde himself.'],
    },
  },
];

export default function Showrooms() {
  const { t } = useLang();
  return (
    <section id="showrooms" className="section showrooms">
      <div className="wrap">
        <SectionHead label="SHOWROOMS" lines={[t({ ko: '공간과 쇼룸', en: 'Spaces and showrooms' })]} link={t({ ko: '전체 쇼룸 보기', en: 'View all showrooms' })} />
        <div className="showroom-list">
          {SHOWROOMS.map((s) => (
            <article key={s.img} className="showroom">
              <figure className="media zoom-on-hover showroom-media" data-reveal-img>
                <img src={s.img} alt={t(s.alt)} />
                <figcaption>
                  <strong>{t(s.name)}</strong>
                  <span>{s.meta}</span>
                </figcaption>
              </figure>
              <div className="showroom-text">
                <h3 data-reveal>{t(s.title)}</h3>
                <p className="body-text" data-reveal>
                  {t(s.desc)[0]}{' '}
                  <br />
                  {t(s.desc)[1]}
                </p>
                <a className="btn-outline" href="#" aria-disabled="true" data-soon={t(s.name)} data-reveal>
                  {t({ ko: '자세히 보기', en: 'Learn more' })} <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
