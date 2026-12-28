/** Podkatalog, w którym stoi strona: '' na OVH, '/gs-design' w podglądzie na GitHub Pages. */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Podgląd na GitHub Pages: bez PHP (formularz) i bez indeksowania w Google. */
export const IS_PREVIEW = base !== '';

export const withBase = (path: string) => `${base}${path}`;

/** Adres realizacji do paska przeglądarki, bez https:// i końcowego ukośnika. */
export const displayUrl = (url: string) => {
  const { hostname, pathname } = new URL(url);
  return `${hostname}${pathname.replace(/\/$/, '')}`;
};
