# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: the instructor or evaluator who grades this coursework, and recruiters or reviewers who later see it as portfolio evidence. They judge two things: how faithfully the provided design was reproduced and how good the front-end work is. They will open it on a desktop and may also check it on a phone.

The page's own subject audience is Herman Miller's: people looking at office furniture, spaces and showrooms. The copy speaks to them, but they are not the people evaluating the work.

## Product Purpose

A coursework submission: a Herman Miller brand landing page in Korean, with an English version, built from a provided design comp (the "page7" frame, with its hero slides taken from the "Herman Miller v2" frame). Success means the comp is reproduced faithfully, motion is polished, the code is clean, and the page holds up on mobile.

## Positioning

This is not a product with a market position. It is a demonstration of craft. What sets it apart is faithful reproduction of the comp, considered GSAP motion and production-quality React, rather than any original brand claim.

## Operating Context

- It is evaluated in a browser, mostly on a 1920px desktop because the comp is 1920 wide, and should also be checked on tablet and mobile.
- The sections are a hero slider with exactly 4 slides, then Products, About, Showrooms, Sustainability, News, Careers and Footer.
- The header has a KOR | ENG language toggle. It works: every text exists in Korean and English, and `?lang=en` in the URL opens the English version.

## Capabilities and Constraints

- **Stack (assignment constraint):** Vite, React and JavaScript, with plain CSS only. GSAP is the only animation library allowed. Do not add CSS frameworks, TypeScript or other UI or animation libraries.
- **Responsive:** mobile support is required. The layout uses normal flow inside a 1440px wrap and reproduces the comp's coordinates exactly at 1920 (the page is 7145px tall, the same as the comp). Breakpoints are at 1200, 1024 and 768.
- **Font:** Pretendard, loaded from the jsDelivr CDN.
- **Undecided:** where it will be deployed.

## Brand Commitments

- Herman Miller's name, logo (`public/images/logo.svg`), product names (Aeron, OE1) and imagery come from the provided comp. The work is coursework and must not be presented or deployed as an official Herman Miller site.
- Korean copy is the default and follows the comp's wording; English copy translates it. Both use a calm, plain tone.

## Evidence on Hand

- `public/images/`: hero-1 to hero-4, product-1 to product-5, about, showroom-1 and 2, sus-1 to sus-3, news-1 to news-4, careers, and logo.svg. All of these were exported from the comp.
- The Korean copy is the comp's text. The English copy is our translation of it.
- There are no real prices, store data, testimonials, statistics or product specs. Do not invent any.

## Product Principles

1. **The comp is the authority.** Deviate only where mobile adaptation or accessibility requires it, and keep the comp's intent when you do.
2. **Show craft in the details.** Smooth, interruptible motion that respects reduced-motion; semantic markup; clean component structure. An evaluator will read the code.
3. **Stay inside the stack.** Solve problems with React, CSS and GSAP rather than new dependencies.
4. **Never fabricate.** Use only content from the comp.

## Accessibility & Inclusion

The page should meet WCAG AA as a quality signal for evaluators. That means meaningful alt text, keyboard-operable slider and navigation, visible focus, and `prefers-reduced-motion` support. Much of this is already in place.
