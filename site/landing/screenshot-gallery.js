'use strict';

for (const controls of document.querySelectorAll('[data-screenshot-controls]')) {
  const id = controls.querySelector('[data-screenshot-prev]')?.getAttribute('aria-controls');
  const track = id && document.getElementById(id);
  if (!track || typeof window.initScrollCarousel !== 'function') continue;
  window.initScrollCarousel({
    track,
    controls,
    previous: controls.querySelector('[data-screenshot-prev]'),
    next: controls.querySelector('[data-screenshot-next]')
  });
}

(() => {
  const dialog = document.getElementById('screenshot-lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const links = Array.from(document.querySelectorAll('a.screenshot-open'));
  if (!links.length) return;

  const img = dialog.querySelector('[data-lightbox-img]');
  const titleEl = dialog.querySelector('[data-lightbox-title]');
  const captionEl = dialog.querySelector('[data-lightbox-caption]');
  const countEl = dialog.querySelector('[data-lightbox-count]');
  const closeBtn = dialog.querySelector('[data-lightbox-close]');
  const prevBtn = dialog.querySelector('[data-lightbox-prev]');
  const nextBtn = dialog.querySelector('[data-lightbox-next]');
  const openRaw = dialog.querySelector('[data-lightbox-raw]');

  const items = links.map(link => {
    const figure = link.closest('figure');
    const thumb = link.querySelector('img');
    return {
      link,
      src: link.href,
      alt: thumb?.alt || '',
      title: figure?.querySelector('figcaption strong')?.textContent.trim() || 'Screenshot',
      caption: figure?.querySelector('figcaption span')?.textContent.trim() || ''
    };
  });

  let active = -1;
  let opener = null;

  function show(index) {
    active = Math.max(0, Math.min(index, items.length - 1));
    const item = items[active];
    img.src = item.src;
    img.alt = item.alt;
    titleEl.textContent = item.title;
    captionEl.textContent = item.caption;
    countEl.textContent = `${active + 1} / ${items.length}`;
    if (openRaw) openRaw.href = item.src;
    prevBtn.disabled = active === 0;
    nextBtn.disabled = active === items.length - 1;
  }

  links.forEach((link, i) => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      show(i);
      if (!dialog.open) dialog.showModal();
    });
  });

  closeBtn.addEventListener('click', () => dialog.close());
  prevBtn.addEventListener('click', () => show(active - 1));
  nextBtn.addEventListener('click', () => show(active + 1));

  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(active - 1); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); show(active + 1); }
    else if (event.key === 'Home') { event.preventDefault(); show(0); }
    else if (event.key === 'End') { event.preventDefault(); show(items.length - 1); }
  });

  // Fallback for browsers without <dialog closedby="any"> support (e.g., Safari).
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!inside) dialog.close();
    });
  }

  dialog.addEventListener('close', () => {
    active = -1;
    opener?.focus({ preventScroll: true });
    opener = null;
  });
})();
