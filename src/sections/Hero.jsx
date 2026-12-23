import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLang } from '../lang.jsx';
import HeroPreview from './HeroPreview.jsx';
import './Hero.css';

// Slides come from the "Herman Miller v2" page; bg = image box position from each frame.
const SLIDES = [
  {
    eyebrow: 'SINCE 1905',
    title: { ko: ['좋은 디자인으로,', '더 나은 세상을 만듭니다'], en: ['Good design', 'makes a better world'] },
    desc: { ko: '허먼밀러는 100년 넘게 사람과 일, 그리고 공간을 위한 디자인을 만들어 왔습니다.', en: 'For more than 100 years, Herman Miller has designed for people, work and the spaces they share.' },
    img: '/images/hero-1.png',
    bg: { left: -161.2, top: 0, width: 2880, height: 1233 },
  },
  {
    eyebrow: 'HERITAGE',
    title: { ko: ['모던 디자인의 역사가', '시작된 공간'], en: ['Where the history of', 'modern design began'] },
    desc: { ko: '허먼밀러의 옛 쇼룸은 지금도 많은 디자이너에게 영감이 됩니다.', en: "Herman Miller's early showrooms still inspire designers today." },
    img: '/images/hero-2.png',
    bg: { left: 0, top: -60, width: 2880, height: 1620 },
  },
  {
    eyebrow: 'QUALITY',
    title: { ko: ['끝까지 시험하고,', '오래 쓰는 의자를 만듭니다'], en: ['Tested to the limit,', 'built to last'] },
    desc: { ko: '허먼밀러 테스트 랩에서는 매일 의자의 한계를 시험합니다.', en: 'In the Herman Miller test lab, chairs are pushed to their limits every day.' },
    img: '/images/hero-3.png',
    bg: { left: 0, top: -60, width: 2880, height: 1620 },
  },
  {
    eyebrow: 'PEOPLE',
    title: { ko: ['좋아하는 것을 모으는 삶,', '그 곁의 디자인'], en: ['A life of collecting,', 'with design close by'] },
    desc: { ko: '임스와 넬슨의 가구와 함께 사는 컬렉터의 집', en: 'The home of a collector who lives with Eames and Nelson furniture' },
    img: '/images/hero-4.png',
    bg: { left: 0, top: -120, width: 2880, height: 1620 },
  },
];

const SLIDE_SECONDS = 5;
const WIPE_SECONDS = 1.1;
const WIPE_EASE = 'power4.inOut';
const ARRIVE_EASE = 'expo.out';
const SLIDE_TEXT = '[data-hero-fade], [data-hero-line]';

const pad = (n) => String(n).padStart(2, '0');

// Comp positions each photo inside a 1920×960 frame. As percentages of the hero the crop is exact at
// 1920×960; elsewhere object-fit: cover keeps the photo undistorted inside that box.
const FRAME_W = 1920;
const FRAME_H = 960;
const pct = (v, of) => `${(v / of) * 100}%`;
const frameStyle = ({ left, top, width, height }) => ({
  left: pct(left, FRAME_W),
  top: pct(top, FRAME_H),
  width: pct(width, FRAME_W),
  height: pct(height, FRAME_H),
});

// Focal sequence: the red edge leads the wipe, the photo eases in against it,
// then the title lines rise out of their masks once the edge has passed.
function playSlideIn(slides, index, prev, edge) {
  const current = slides[index];
  const bgs = slides.map((s) => s.querySelector('.hero-bg'));
  const bg = bgs[index];
  // An interrupted wipe leaves will-change behind; clear it before starting again.
  gsap.set([...slides, ...bgs], { willChange: 'auto' });
  // Slides still showing behind an interrupted wipe stay underneath until this wipe covers them.
  slides.forEach((s, i) => gsap.set(s, { zIndex: i === index ? 2 : i === prev ? 1 : 0 }));
  gsap.set(current, { autoAlpha: 1 });
  exitText(slides, index, prev, 0.25);

  // Settles exactly when autoplay moves on (the slide change kills this tween), so it never freezes mid-scale.
  gsap.fromTo(bg, { scale: 1.08 }, { scale: 1, duration: SLIDE_SECONDS, ease: 'power1.out' });

  return gsap
    .timeline({
      onStart: () => gsap.set([current, bg], { willChange: 'clip-path, transform' }),
      onComplete: () => {
        gsap.set([current, bg], { willChange: 'auto' });
        slides.forEach((s, i) => {
          if (i !== index) gsap.set(s, { autoAlpha: 0, clearProps: 'clipPath' });
        });
      },
    })
    .fromTo(current, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: WIPE_SECONDS, ease: WIPE_EASE }, 0)
    .fromTo(edge, { x: 0, autoAlpha: 1 }, { x: () => edge.parentElement.offsetWidth, duration: WIPE_SECONDS, ease: WIPE_EASE }, 0)
    .to(edge, { autoAlpha: 0, duration: 0.2 }, WIPE_SECONDS - 0.1)
    .fromTo(bg, { x: 160 }, { x: 0, duration: 1.6, ease: 'power3.out' }, 0)
    .fromTo(current.querySelectorAll('[data-hero-line]'), { yPercent: 105, autoAlpha: 1 }, { yPercent: 0, duration: 0.9, stagger: 0.08, ease: ARRIVE_EASE }, 0.5)
    .fromTo(current.querySelectorAll('[data-hero-fade]'), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, 0.65);
}

// Outgoing text leaves at once (ease-out, so a restarted fade after an interrupt drops immediately);
// text on slides further back is cleared outright so sets of copy never stack.
function exitText(slides, index, prev, duration) {
  slides.forEach((s, i) => {
    if (i === index) return;
    const text = s.querySelectorAll(SLIDE_TEXT);
    if (i === prev) gsap.to(text, { autoAlpha: 0, duration, ease: 'power2.out', overwrite: true });
    else gsap.set(text, { autoAlpha: 0, overwrite: true });
  });
}

// Reduced motion: photos crossfade (outgoing stays opaque underneath, so no brightness dip),
// but text swaps in sequence: old copy out first, then new copy in, never both at once.
function crossfade(slides, index, prev) {
  const first = prev === index;
  slides.forEach((s, i) => gsap.set(s, { zIndex: i === index ? 2 : i === prev ? 1 : 0 }));
  exitText(slides, index, prev, 0.15);
  const incomingText = slides[index].querySelectorAll(SLIDE_TEXT);
  if (first) gsap.set(incomingText, { autoAlpha: 1 });
  else gsap.fromTo(incomingText, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, delay: 0.15, ease: 'power2.out', overwrite: true });
  gsap.fromTo(
    slides[index],
    { autoAlpha: first ? 1 : 0 },
    {
      autoAlpha: 1,
      duration: 0.4,
      onComplete: () => slides.forEach((s, i) => i !== index && gsap.set(s, { autoAlpha: 0 })),
    }
  );
}

export default function Hero() {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [previewOpen, setPreviewOpen] = useState(false);
  const previewBtnRef = useRef(null);
  const rootRef = useRef(null);
  const barRef = useRef(null);
  const edgeRef = useRef(null);
  const countRef = useRef(null);
  const timerRef = useRef(null);
  const haltedRef = useRef(false);
  const prevRef = useRef(0);

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const slides = [...rootRef.current.querySelectorAll('.hero-slide')];
      if (reduce) crossfade(slides, index, prevRef.current);
      else {
        playSlideIn(slides, index, prevRef.current, edgeRef.current);
        gsap.fromTo(countRef.current, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: ARRIVE_EASE });
      }
      prevRef.current = index;

      gsap.to(barRef.current, { xPercent: index * 100, duration: reduce ? 0 : 0.6, ease: 'power3.inOut' });
      timerRef.current = gsap.fromTo(
        barRef.current.firstChild,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: SLIDE_SECONDS,
          ease: 'none',
          paused: haltedRef.current,
          onComplete: () => setIndex((i) => (i + 1) % SLIDES.length),
        }
      );
    }, rootRef);

    // kill, not revert: an interrupted wipe stays where it is under the next slide.
    return () => ctx.kill();
  }, [index]);

  // Autoplay stops while the user paused it, the hero is scrolled away, or the slide preview is open.
  useEffect(() => {
    haltedRef.current = paused || !inView || previewOpen;
    timerRef.current?.paused(haltedRef.current);
  }, [paused, inView, previewOpen]);

  const closePreview = useCallback(() => {
    setPreviewOpen(false);
    previewBtnRef.current?.focus();
  }, []);
  const selectFromPreview = (i) => {
    setIndex(i);
    closePreview();
  };

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="top" className={`section hero${inView ? '' : ' is-offscreen'}${previewOpen ? ' is-previewing' : ''}`} ref={rootRef} aria-roledescription="carousel" aria-label={t({ ko: '메인 비주얼', en: 'Featured stories' })}>
      {/* The comp has no visible page title; the slides' titles rotate, so the page h1 is the brand. */}
      <h1 className="sr-only">Herman Miller</h1>
      {SLIDES.map((slide, i) => (
        <div
          key={slide.eyebrow}
          className="hero-slide"
          aria-roledescription="slide"
          aria-label={`${i + 1} / ${SLIDES.length}`}
          aria-hidden={i !== index}
        >
          <img className="hero-bg" src={slide.img} alt="" style={frameStyle(slide.bg)} />
          <div className="hero-dim" />
          <div className="wrap hero-copy">
            <p className="hero-eyebrow" data-hero-fade>{slide.eyebrow}</p>
            <h2 className="hero-title">
              {t(slide.title).map((line, n) => (
                <span key={n} className="line">
                  <span data-hero-line>{line}</span>{' '}
                </span>
              ))}
            </h2>
            <p className="hero-desc" data-hero-fade>{t(slide.desc)}</p>
            <a className="hero-cta" href="#products" data-hero-fade tabIndex={i === index ? 0 : -1}>
              {t({ ko: '컬렉션 보기', en: 'View collection' })} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      ))}

      <span className="hero-edge" ref={edgeRef} aria-hidden="true" />
      <HeroPreview slides={SLIDES} index={index} open={previewOpen} onSelect={selectFromPreview} onClose={closePreview} />
      <div className="wrap hero-controls">
        <p className="hero-count" aria-live={paused ? 'polite' : 'off'}>
          <strong>
            <span ref={countRef}>{pad(index + 1)}</span>
          </strong>
          <span>/ {pad(SLIDES.length)}</span>
        </p>
        <div className="hero-track">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.eyebrow}
              type="button"
              className="hero-track-btn"
              style={{ left: pct(i, SLIDES.length) }}
              aria-label={t({ ko: `${i + 1}번 슬라이드 보기`, en: `Go to slide ${i + 1}` })}
              aria-current={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
          <span className="hero-bar" ref={barRef} aria-hidden="true">
            <span />
          </span>
        </div>
        <button
          type="button"
          className={`hero-toggle${paused ? ' is-paused' : ''}`}
          aria-label={paused ? t({ ko: '자동 재생 시작', en: 'Start autoplay' }) : t({ ko: '자동 재생 정지', en: 'Stop autoplay' })}
          onClick={() => setPaused((p) => !p)}
        >
          <span />
          <span />
        </button>
        <button
          type="button"
          className={`hero-all${previewOpen ? ' is-open' : ''}`}
          ref={previewBtnRef}
          aria-expanded={previewOpen}
          aria-controls="hero-preview"
          onClick={() => setPreviewOpen((o) => !o)}
        >
          ALL SLIDES <i aria-hidden="true" />
        </button>
        <a className="hero-scroll" href="#about">SCROLL <i aria-hidden="true">↓</i></a>
      </div>
    </section>
  );
}
