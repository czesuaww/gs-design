export const find = <T extends HTMLElement>(selector: string): T | null => document.querySelector<T>(selector);
export const findAll = <T extends HTMLElement>(selector: string): T[] => [...document.querySelectorAll<T>(selector)];

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

/** Woła `onChange` za każdym razem, gdy element wchodzi na ekran albo z niego schodzi. */
export function watchVisibility(elements: Element[], onChange: (element: Element, visible: boolean) => void, options?: IntersectionObserverInit): void {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => onChange(entry.target, entry.isIntersecting)), options);
  elements.forEach((element) => observer.observe(element));
}
