import { useLang } from '../lang.jsx';
import './Careers.css';

export default function Careers() {
  const { t } = useLang();
  return (
    <section id="careers" className="section careers">
      <div className="careers-bg">
        <img src="/images/careers.png" alt="" />
      </div>
      <div className="careers-dim" />
      <div className="wrap careers-body">
        <h2 className="careers-title" data-reveal>{t({ ko: '함께 다음 디자인을 만들어 갈 사람을 찾습니다', en: 'We are looking for people to create the next design with us' })}</h2>
        <p className="careers-desc" data-reveal>{t({ ko: '디자인으로 사람의 삶을 바꾸고 싶은 분이라면, 허먼밀러와 함께해 주세요.', en: "If you want to change people's lives through design, join Herman Miller." })}</p>
        <div className="careers-actions">
          <a className="careers-btn" href="#" aria-disabled="true" data-reveal>
            {t({ ko: '채용 공고', en: 'Job openings' })} <span aria-hidden="true">→</span>
          </a>
          <a className="careers-btn" href="#" aria-disabled="true" data-reveal>
            {t({ ko: '인재상 보기', en: 'Who we look for' })} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
