import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(Draggable);

const CARDS_PER_DRAG_PX = 0.01; // a 100px drag moves one card

// After https://demos.gsap.com/demo/infinite-card-slider/ : the centre card is full size, each step away
// shifts 80% of a card and shrinks by (1 - distance / 5)². Dragging loops forever and snaps to a card;
// tapping a side card brings it to the centre. Page scrolling does not move the cards.
export function cardSlider(section) {
  const list = section.querySelector('.snap-row');
  const cards = gsap.utils.toArray(list.children);
  const nearest = gsap.utils.wrap(-cards.length / 2, cards.length / 2); // signed distance the short way round the loop

  const view = { pos: 0 }; // what is on screen; eases after `target`
  let target = 0;

  const render = () => {
    cards.forEach((card, i) => {
      const d = nearest(i - view.pos);
      const size = Math.max(0, 1 - Math.abs(d) / 5) ** 2;
      // Fades faster than it shrinks, so the side cards stay in the background.
      gsap.set(card, { xPercent: 80 * d, scale: size, opacity: size ** 2, zIndex: Math.round(size * 100) });
      card.toggleAttribute('data-current', Math.abs(d) < 0.5);
    });
  };
  const moveTo = (pos) => {
    target = pos;
    gsap.to(view, { pos, duration: 0.5, ease: 'power3', overwrite: true, onUpdate: render });
  };
  const centre = (card) => {
    const from = Math.round(target);
    moveTo(from + nearest(cards.indexOf(card) - from));
  };
  render();

  let dragFrom = 0;
  const [drag] = Draggable.create(document.createElement('div'), {
    type: 'x',
    trigger: list,
    onPress() { dragFrom = target; },
    onDrag() { moveTo(dragFrom + (this.startX - this.x) * CARDS_PER_DRAG_PX); },
    onDragEnd() { moveTo(Math.round(target)); },
  });

  // A side card only moves to the centre; the centre card keeps its normal link click.
  const onClick = (e) => {
    const card = e.target.closest('li');
    if (!card || card.hasAttribute('data-current')) return;
    e.preventDefault();
    e.stopPropagation(); // keeps SoonNotice quiet
    centre(card);
  };
  // Tabbing to a card that is small or hidden brings it to the centre.
  const onFocus = (e) => {
    if (e.target.matches(':focus-visible')) centre(e.target.closest('li'));
  };
  list.addEventListener('click', onClick);
  list.addEventListener('focusin', onFocus);

  return () => {
    list.removeEventListener('click', onClick);
    list.removeEventListener('focusin', onFocus);
    drag.kill();
    gsap.killTweensOf(view);
    gsap.set(cards, { clearProps: 'transform,opacity,zIndex' });
    list.removeAttribute('style');
    cards.forEach((card) => card.removeAttribute('data-current'));
  };
}
