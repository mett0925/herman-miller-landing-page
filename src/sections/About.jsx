import SectionHead from "../components/SectionHead.jsx";
import { useLang } from "../lang.jsx";
import "./About.css";

export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className="section about">
      <div className="wrap about-grid">
        <div className="about-text">
          <SectionHead
            label="ABOUT US"
            lines={t({
              ko: ["사무실의 모습을", "바꾼", "디자인"],
              en: ["The design", "that changed", "the office"],
            })}
          />
          <p className="body-text about-desc" data-reveal>
            {t({
              ko: (
                <>
                  1968년 ‘액션 오피스’로 개방형 사무 공간을 열었고, <br />
                  1994년 에어론 체어로 일하는 몸을 위한 의자의 <br />
                  새로운 기준을 세웠습니다.
                </>
              ),
              en: (
                <>
                  In 1968, Action Office opened up the workplace. <br />
                  In 1994, the Aeron Chair set a new standard <br />
                  for seating that supports the body at work.
                </>
              ),
            })}
          </p>
          <a
            className="btn-outline about-btn"
            href="#"
            aria-disabled="true"
            data-soon={t({ ko: '회사소개', en: 'About' })}
            data-reveal
          >
            {t({ ko: '자세히 보기', en: 'Learn more' })} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="about-visual">
          <span className="about-accent" aria-hidden="true" />
          <figure className="media zoom-on-hover about-media" data-reveal-img>
            <img
              src="/images/about.png"
              alt={t({ ko: '에어론 체어와 OE1 데스크가 놓인 밝은 사무 공간', en: 'Bright office with Aeron Chairs and OE1 desks' })}
            />
            <figcaption>{t({ ko: '에어론 체어와 OE1 데스크로 꾸민 협업 공간', en: 'A collaborative space with Aeron Chairs and OE1 desks' })}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
