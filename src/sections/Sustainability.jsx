import SectionHead from '../components/SectionHead.jsx';
import { useLang } from '../lang.jsx';
import './Sustainability.css';

const POINTS = [
  { title: { ko: '오래 쓰는 설계', en: 'Built to last' }, desc: { ko: '오래 쓸수록 가치가 쌓이도록 단단하게 설계합니다.', en: 'Solid design that gains value the longer you use it.' } },
  { title: { ko: '재활용 소재', en: 'Recycled materials' }, desc: { ko: '다시 쓸 수 있는 소재를 더 많은 제품에 담아 갑니다.', en: 'We are bringing reusable materials to more products.' } },
  { title: { ko: '순환 디자인', en: 'Circular design' }, desc: { ko: '수리하고 되살려 쓰는 순환까지 함께 생각합니다.', en: 'We plan for repair, renewal and reuse.' } },
];

export default function Sustainability() {
  const { t } = useLang();
  return (
    <section id="sustainability" className="section sustainability">
      <div className="wrap">
        <SectionHead
          label="SUSTAINABILITY"
          lines={t({ ko: ['좋은 디자인은', '더 나은 세상을 위한 약속입니다'], en: ['Good design is', 'a promise of a better world'] })}
          link={t({ ko: '지속가능성 더 보기', en: 'Learn more' })}
        />
        <div className="sus-grid">
          <figure className="media zoom-on-hover sus-media" data-reveal-img>
            <img src="/images/sus-1.png" alt={t({ ko: '초록색 소파와 테이블이 놓인 라운지', en: 'Lounge with a green sofa and tables' })} />
          </figure>
          <ol className="sus-points">
            {POINTS.map((p, i) => (
              <li key={i} data-reveal>
                <span className="sus-num">{String(i + 1).padStart(2, '0')}</span>
                <strong className="sus-title">{t(p.title)}</strong>
                <p className="sus-desc">{t(p.desc)}</p>
              </li>
            ))}
          </ol>
          <figure className="sus-photo zoom-on-hover">
            <div className="media" data-reveal-img>
              <img src="/images/sus-2.png" alt={t({ ko: '그림을 그리는 작업실과 의자', en: 'Painting studio with a chair' })} />
            </div>
            <figcaption data-reveal>{t({ ko: '색을 담아 오래 쓰는 작업실', en: 'A studio full of color, made to last' })}</figcaption>
          </figure>
          <figure className="sus-photo zoom-on-hover">
            <div className="media" data-reveal-img>
              <img src="/images/sus-3.png" alt={t({ ko: '색색의 소품으로 채운 작업 공간에 앉은 사람', en: 'Person sitting in a workspace full of colorful objects' })} />
            </div>
            <figcaption data-reveal>{t({ ko: '사람의 이야기가 담긴 작업 공간', en: 'A workspace that tells a personal story' })}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
