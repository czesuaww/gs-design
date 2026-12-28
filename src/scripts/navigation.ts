import { find, findAll, watchVisibility } from './dom';

const menu = find<HTMLDialogElement>('[data-menu]');

find('[data-menu-open]')?.addEventListener('click', () => menu?.showModal());
find('[data-menu-close]')?.addEventListener('click', () => menu?.close());
menu?.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) {
    menu.close();
  }
});
matchMedia('(min-width: 64rem)').addEventListener('change', () => menu?.close());

const links = findAll<HTMLAnchorElement>('[data-nav]');
watchVisibility(
  findAll('[data-section]'),
  (section, visible) => {
    const link = links.find((item) => item.dataset.nav === section.id);
    if (visible) {
      link?.setAttribute('aria-current', 'true');
    } else {
      link?.removeAttribute('aria-current');
    }
  },
  { rootMargin: '-45% 0px -54%' },
);

/** Dolny pasek na telefonie: widoczny między hero a formularzem. */
const bar = find('[data-action-bar]');
if (bar) {
  const hiding = new Set<Element>();
  watchVisibility(
    findAll('[data-hero], [data-contact]'),
    (section, visible) => {
      if (visible) {
        hiding.add(section);
      } else {
        hiding.delete(section);
      }
      bar.classList.toggle('is-shown', hiding.size === 0);
    },
    { rootMargin: '0px 0px -15%' },
  );
}
