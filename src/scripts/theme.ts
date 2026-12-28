import { find, reducedMotion } from './dom';

type Theme = 'light' | 'dark';

const root = document.documentElement;
const button = find<HTMLButtonElement>('[data-theme-toggle]');
const themeColor = find<HTMLMetaElement>('meta[name="theme-color"]');

const current = (): Theme => (root.dataset.theme === 'light' ? 'light' : 'dark');

function apply(theme: Theme): void {
  root.dataset.theme = theme;
  themeColor?.setAttribute('content', theme === 'light' ? '#F3F8F6' : '#0D1C1F');
  button?.setAttribute('aria-label', (theme === 'light' ? button.dataset.toDark : button.dataset.toLight) ?? '');
}

function stored(): string | null {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function store(theme: Theme): void {
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Tryb prywatny: wybór działa do zamknięcia karty.
  }
}

apply(current());

button?.addEventListener('click', () => {
  const next: Theme = current() === 'light' ? 'dark' : 'light';
  store(next);

  if (!document.startViewTransition || reducedMotion.matches) {
    apply(next);
    return;
  }
  const box = button.getBoundingClientRect();
  root.style.setProperty('--tx', `${box.left + box.width / 2}px`);
  root.style.setProperty('--ty', `${box.top + box.height / 2}px`);
  root.classList.add('is-theming');
  button.classList.add('is-switching');
  document.startViewTransition(() => apply(next)).finished.finally(() => {
    root.classList.remove('is-theming');
    button.classList.remove('is-switching');
  });
});

matchMedia('(prefers-color-scheme: light)').addEventListener('change', (event) => {
  if (!stored()) {
    apply(event.matches ? 'light' : 'dark');
  }
});
