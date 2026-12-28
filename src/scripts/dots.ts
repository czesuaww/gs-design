import { find, reducedMotion, watchVisibility } from './dom';

/** Siatka punktów w tle hero: faluje sama, rośnie pod kursorem i rozchodzi się kręgiem od kliknięcia. */
const FRAME = 1000 / 30;
const REACH = 150;

const canvas = find<HTMLCanvasElement>('[data-dots]');
const context = canvas?.getContext('2d');

if (canvas && context) {
  const area = canvas.parentElement as HTMLElement;
  const pointer = { x: -9999, y: -9999 };
  let ripples: { x: number; y: number; born: number }[] = [];
  let width = 0;
  let height = 0;
  let gap = 32;
  let visible = false;
  let last = 0;
  let base = '';
  let hot = '';

  const readColors = (): void => {
    const style = getComputedStyle(document.documentElement);
    base = style.getPropertyValue('--dot').trim();
    hot = style.getPropertyValue('--dot-hot').trim();
  };

  const draw = (now: number): void => {
    const time = now / 1000;
    context.clearRect(0, 0, width, height);
    ripples = ripples.filter((ripple) => now - ripple.born < 1600);

    for (let y = gap / 2; y < height; y += gap) {
      for (let x = gap / 2; x < width; x += gap) {
        const wave = (Math.sin(x * 0.009 + time * 0.9) + Math.cos(y * 0.012 - time * 0.7)) / 2;
        let heat = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / REACH);
        for (const ripple of ripples) {
          const age = (now - ripple.born) / 1600;
          const edge = Math.abs(Math.hypot(x - ripple.x, y - ripple.y) - age * 520);
          heat = Math.max(heat, (1 - edge / 60) * (1 - age));
        }
        const size = 1.7 + wave * 0.9 + heat * 5;
        context.fillStyle = heat > 0.02 ? `rgb(${hot} / ${0.25 + heat * 0.6})` : `rgb(${base} / ${0.17 + wave * 0.11})`;
        context.beginPath();
        context.arc(x, y, Math.max(0.6, size / 2), 0, Math.PI * 2);
        context.fill();
      }
    }
  };

  const resize = (): void => {
    const ratio = Math.min(devicePixelRatio, 2);
    width = area.clientWidth;
    height = area.clientHeight;
    gap = width < 640 ? 28 : 34;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(performance.now());
  };

  const loop = (now: number): void => {
    if (!visible || reducedMotion.matches) {
      return;
    }
    if (now - last >= FRAME) {
      last = now;
      draw(now);
    }
    requestAnimationFrame(loop);
  };

  const place = (event: PointerEvent): { x: number; y: number } => {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };

  readColors();
  new ResizeObserver(resize).observe(area);
  new MutationObserver(() => {
    readColors();
    draw(performance.now());
  }).observe(document.documentElement, { attributeFilter: ['data-theme'] });

  watchVisibility([canvas], (_, isVisible) => {
    const starting = isVisible && !visible;
    visible = isVisible;
    if (starting) {
      requestAnimationFrame(loop);
    }
  });

  area.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse') {
      Object.assign(pointer, place(event));
    }
  });
  area.addEventListener('pointerleave', () => Object.assign(pointer, { x: -9999, y: -9999 }));
  area.addEventListener('pointerdown', (event) => ripples.push({ ...place(event), born: performance.now() }));
}
