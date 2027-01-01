'use strict';

/**
 * Shared scroll-snap carousel navigation for horizontal tracks.
 * Returns an `update` function that callers can invoke when visibility changes.
 */
window.initScrollCarousel = function initScrollCarousel({ track, controls, previous, next, tolerance = 2 }) {
  if (!track || !controls || !previous || !next) return () => {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let requested = null;
  let settled;

  const end = () => Math.max(0, track.scrollWidth - track.clientWidth);

  function update() {
    const right = end();
    controls.hidden = right <= tolerance;
    previous.setAttribute('aria-disabled', String(track.scrollLeft <= tolerance));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= right - tolerance));
  }

  function go(where) {
    const cards = Array.from(track.children);
    const right = end();
    if (right <= tolerance || !cards.length) return false;
    const now = requested ?? track.scrollLeft;
    const origin = cards[0].getBoundingClientRect().left;
    const points = cards.map(card => Math.min(right, card.getBoundingClientRect().left - origin));
    const target = where === 'first' ? 0
      : where === 'last' ? right
      : where === 'next' ? points.find(point => point > now + tolerance) ?? right
      : points.slice().reverse().find(point => point < now - tolerance) ?? 0;
    requested = target;
    clearTimeout(settled);
    settled = setTimeout(() => { requested = null; }, 450);
    track.scrollTo({ left: target, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    return true;
  }

  previous.addEventListener('click', () => go('previous'));
  next.addEventListener('click', () => go('next'));
  track.addEventListener('keydown', event => {
    if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = { ArrowLeft: 'previous', ArrowRight: 'next', Home: 'first', End: 'last' }[event.key];
    if (target && go(target)) event.preventDefault();
  });
  track.addEventListener('scroll', () => {
    if (requested !== null && Math.abs(track.scrollLeft - requested) <= tolerance) requested = null;
    update();
  }, { passive: true });
  for (const type of ['pointerdown', 'wheel']) {
    track.addEventListener(type, () => { requested = null; }, { passive: true });
  }
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(track);
  else window.addEventListener('resize', () => { requested = null; update(); }, { passive: true });
  update();
  return update;
};
