import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLang } from '../lang.jsx';

const pad = (n) => String(n).padStart(2, '0');

// "Animate auto height" (GSAP demo): the panel opens from 0 to its natural height, then the thumbnails fade in
// one by one. The tweens are built on each toggle so 'auto' is measured at the current width.
export default function HeroPreview({ slides, index, open, onSelect, onClose }) {
  const { t } = useLang();
  const panelRef = useRef(null);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const thumbs = panel.querySelectorAll('.hero-preview-item');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (open) {
        gsap
          .timeline()
          .to(panel, { height: 'auto', duration: reduce ? 0 : 1.2, delay: reduce ? 0 : 0.1, ease: 'power4.out' })
          .fromTo(thumbs, { opacity: 0 }, { opacity: 1, duration: reduce ? 0 : 1, ease: 'power4.inOut', stagger: 0.05 }, reduce ? 0 : 0.3);
      } else {
        gsap
          .timeline()
          .to(thumbs, { opacity: 0, duration: reduce ? 0 : 0.3, ease: 'power2.out' })
          .to(panel, { height: 0, duration: reduce ? 0 : 0.8, ease: 'power4.inOut' }, reduce ? 0 : 0.1);
      }
    });
    return () => ctx.kill();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div className="wrap hero-preview-wrap">
      <div id="hero-preview" className="hero-preview" ref={panelRef} inert={!open}>
        <ul className="hero-preview-list">
          {slides.map((slide, i) => (
            <li key={slide.eyebrow} className="hero-preview-item">
              <button
                type="button"
                className="hero-preview-btn"
                aria-label={`${t({ ko: `${i + 1}번 슬라이드`, en: `Slide ${i + 1}` })}: ${t(slide.title).join(' ')}`}
                aria-current={i === index}
                onClick={() => onSelect(i)}
              >
                <img src={slide.img} alt="" />
                <span className="hero-preview-caption">
                  <strong>{pad(i + 1)}</strong> {slide.eyebrow}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
