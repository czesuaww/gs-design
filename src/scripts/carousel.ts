import { find, reducedMotion } from './dom';

const carousel = find('[data-carousel]');
const prev = find<HTMLButtonElement>('[data-carousel-prev]');
const next = find<HTMLButtonElement>('[data-carousel-next]');
const thumb = find('[data-carousel-thumb]');

if (carousel && prev && next && thumb) {
  const cards = [...carousel.children] as HTMLElement[];
  const start = (card: HTMLElement): number => card.offsetLeft - cards[0].offsetLeft;
  const limit = (): number => carousel.scrollWidth - carousel.clientWidth;

  const nearest = (): number => {
    const distances = cards.map((card) => Math.abs(start(card) - carousel.scrollLeft));
    return distances.indexOf(Math.min(...distances));
  };
  const goTo = (index: number): void => {
    const card = cards[Math.max(0, Math.min(index, cards.length - 1))];
    carousel.scrollTo({ left: start(card), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  };
  const sync = (): void => {
    const max = limit();
    prev.disabled = carousel.scrollLeft <= 1;
    next.disabled = carousel.scrollLeft >= max - 1;
    thumb.style.setProperty('--size', String(carousel.clientWidth / carousel.scrollWidth));
    thumb.style.setProperty('--pos', String(max > 0 ? Math.min(1, Math.max(0, carousel.scrollLeft / max)) : 0));
  };

  prev.addEventListener('click', () => goTo(nearest() - 1));
  next.addEventListener('click', () => goTo(nearest() + 1));
  carousel.addEventListener('scroll', sync, { passive: true });
  new ResizeObserver(sync).observe(carousel);

  /** Przeciąganie myszą. Na dotyku działa zwykłe przewijanie palcem. */
  let drag: { x: number; left: number } | null = null;

  carousel.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button === 0) {
      drag = { x: event.clientX, left: carousel.scrollLeft };
    }
  });
  addEventListener('pointermove', (event) => {
    if (!drag) {
      return;
    }
    const moved = event.clientX - drag.x;
    if (Math.abs(moved) > 5) {
      carousel.classList.add('is-dragging');
    }
    if (carousel.classList.contains('is-dragging')) {
      carousel.scrollLeft = drag.left - moved;
    }
  });
  const release = (): void => {
    if (drag && carousel.classList.contains('is-dragging')) {
      goTo(nearest());
      setTimeout(() => carousel.classList.remove('is-dragging'), 450);
    }
    drag = null;
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
}
