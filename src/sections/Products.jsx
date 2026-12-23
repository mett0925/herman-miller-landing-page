import SectionHead from "../components/SectionHead.jsx";
import { useLang } from "../lang.jsx";
import "./Products.css";

const PRODUCTS = [
  {
    en: "Heritage",
    ko: "헤리티지",
    desc: {
      ko: "1948년부터 이어진 디자인 유산",
      en: "A design legacy since 1948",
    },
    img: "/images/product-5.png",
  },
  {
    en: "Seating",
    ko: "의자",
    desc: {
      ko: "몸을 연구해 만든 업무용 의자",
      en: "Work chairs shaped by studying the body",
    },
    img: "/images/product-1.png",
  },
  {
    en: "Workspaces",
    ko: "워크스페이스",
    desc: {
      ko: "함께 일하는 공간을 위한 시스템",
      en: "Systems for working together",
    },
    img: "/images/product-2.png",
  },
  {
    en: "Tables",
    ko: "테이블",
    desc: {
      ko: "회의와 협업을 위한 테이블",
      en: "Tables for meetings and teamwork",
    },
    img: "/images/product-3.png",
  },
  {
    en: "Storage",
    ko: "수납",
    desc: {
      ko: "공간을 정돈하는 수납 가구",
      en: "Storage that keeps spaces in order",
    },
    img: "/images/product-4.png",
  },
];

export default function Products() {
  const { lang, t } = useLang();
  return (
    <section id="products" className="section products card-slider">
      <div className="wrap">
        <SectionHead
          label="PRODUCTS"
          lines={[t({ ko: "허먼밀러의 제품", en: "Herman Miller products" })]}
          link={t({ ko: "전체 제품 보기", en: "View all products" })}
        />
        <ul className="snap-row product-list">
          {PRODUCTS.map((p, i) => (
            <li key={p.en} className="product-card zoom-on-hover">
              <a href="#" aria-disabled="true" data-soon={p[lang]} data-reveal>
                <div className="media">
                  <img src={p.img} alt="" />
                </div>
                <span className="product-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="product-info">
                  {lang === "ko" && <span className="product-en">{p.en}</span>}
                  <strong className="product-ko">{p[lang]}</strong>
                  <span className="product-desc">{t(p.desc)}</span>
                </div>
                <span className="product-bar" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
