import { find, findAll, finePointer, reducedMotion, watchVisibility } from './dom';

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    }
  },
  { rootMargin: '0px 0px -8%', threshold: 0.05 },
);
findAll('.rv, .rv-words').forEach((element) => observer.observe(element));

watchVisibility(findAll('[data-live]'), (element, visible) => element.classList.toggle('is-live', visible));

const stage = find('[data-tilt]');
if (stage && finePointer.matches && !reducedMotion.matches) {
  addEventListener(
    'pointermove',
    (event) => {
      stage.style.setProperty('--rx', String((event.clientX / innerWidth) * 2 - 1));
      stage.style.setProperty('--ry', String((event.clientY / innerHeight) * 2 - 1));
    },
    { passive: true },
  );
}
