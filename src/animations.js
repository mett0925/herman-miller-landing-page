import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { cardSlider } from './cardSlider.js';
import './cardSlider.css';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const ARRIVE = 'expo.out';
const WIPE = 'power4.inOut';
// Play once and stay played. Not `once: true`: a once-trigger that is already past its start when the page
// loads scrolled down kills itself mid-refresh, and ScrollTrigger 3.15 then reads `.end` of a removed trigger and throws.
const PLAY_ONCE = { toggleActions: 'play none none none' };

// "Red thread": the brand red leads every reveal, content follows it left to right.
function sectionHeads() {
  gsap.utils.toArray('.section').forEach((section) => {
    const bar = section.querySelector('[data-head-bar]');
    if (!bar) return;
    gsap
      .timeline({ scrollTrigger: { trigger: bar, start: 'top 85%', ...PLAY_ONCE } })
      .fromTo(bar, { scaleY: 0, transformOrigin: 'top' }, { scaleY: 1, duration: 0.5, ease: ARRIVE })
      .fromTo(section.querySelectorAll('[data-head-line]'), { yPercent: 105 }, { yPercent: 0, duration: 0.9, stagger: 0.08, ease: ARRIVE }, 0.15)
      .fromTo(section.querySelectorAll('[data-head-fade]'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.06, ease: ARRIVE }, 0.1);
  });
}

function featurePhotos() {
  gsap.utils.toArray('[data-reveal-img]').forEach((el) => {
    const img = el.querySelector('img');
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: 'top 85%', ...PLAY_ONCE } })
      .fromTo(el, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: WIPE, clearProps: 'clipPath' })
      // clearProps hands transform back to CSS so the hover zoom works afterwards.
      .fromTo(img, { x: 80, scale: 1.08 }, { x: 0, scale: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transform' }, 0);
  });

  // About: the red block slides out from behind the photo once it has opened.
  gsap
    .timeline({ scrollTrigger: { trigger: '.about-accent', start: 'top 85%', ...PLAY_ONCE } })
    .from('.about-accent', { x: 24, y: -24, duration: 0.8, ease: ARRIVE }, 0.6);
}

// Supporting copy, buttons and card lists: a short, quiet rise. Lists stagger as lists.
// The delay keeps content behind its section head's red bar and title (red leads, content follows).
function supportingCopy() {
  // opacity, not autoAlpha: visibility:hidden would drop unrevealed links from the tab order and screen readers.
  // Tabbing to one scrolls it into view, which fires its trigger.
  gsap.set('[data-reveal]', { y: 24, opacity: 0 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    // No `once` (see PLAY_ONCE). Re-entering replays a tween to the same resting values, so nothing moves.
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, delay: 0.4, ease: ARRIVE, stagger: { each: 0.06, amount: 0.3 } }),
  });
}

function careersDepth() {
  gsap.fromTo(
    '.careers-bg img',
    { scale: 1.2, yPercent: -8 },
    { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.careers', start: 'top bottom', end: 'bottom top', scrub: true } }
  );
}

// Smooth scrolling (GSAP ScrollSmoother). The page scrolls natively underneath, so ScrollTriggers keep working;
// the content inside #smooth-wrapper / #smooth-content eases after it.
function smoothScroll() {
  const smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1 });

  // The browser's own anchor jump cannot see through the smoothed layer: in-page links go through the smoother,
  // landing just below the fixed header.
  const onClick = (e) => {
    const link = e.target.closest('a[href^="#"]');
    const hash = link?.getAttribute('href');
    if (!link || hash.length < 2 || link.getAttribute('aria-disabled') === 'true') return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    const headerHeight = document.querySelector('.header')?.offsetHeight ?? 0;
    smoother.scrollTo(target, true, hash === '#top' ? 'top top' : `top ${headerHeight}px`);
    history.replaceState(null, '', hash);
  };
  // Keyboard focus: anything not fully on screen (below the fixed header) is brought to the middle.
  // ScrollSmoother's own focus handling only nudges the element to the screen edge; this runs a frame later and wins.
  const onFocus = (e) => {
    const el = e.target;
    if (!el.closest?.('#smooth-content')) return;
    const r = el.getBoundingClientRect();
    const headerHeight = document.querySelector('.header')?.offsetHeight ?? 0;
    if (r.top < headerHeight || r.bottom > window.innerHeight) requestAnimationFrame(() => smoother.scrollTo(el, true, 'center center'));
  };
  document.addEventListener('click', onClick);
  window.addEventListener('focusin', onFocus);
  return () => {
    document.removeEventListener('click', onClick);
    window.removeEventListener('focusin', onFocus);
  };
}

export function initScrollAnimations() {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const stopSmoothScroll = smoothScroll();
    sectionHeads();
    featurePhotos();
    supportingCopy();
    careersDepth();
    return stopSmoothScroll;
  });
  // Mobile: products and news turn into the looping card slider (layout in cardSlider.css).
  mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
    const stops = gsap.utils.toArray('.card-slider').map(cardSlider);
    return () => stops.forEach((stop) => stop());
  });
  return mm;
}
