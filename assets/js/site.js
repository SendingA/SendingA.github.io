/* Enhancements keep real links and server-rendered content usable without JS. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const language = document.querySelector('[data-language-link]');
  const sections = [...document.querySelectorAll('.academic-home > section[id]')];
  const menu = document.querySelector('#navbar-content');
  const toggle = document.querySelector('.menu-toggle');
  const anchors = [...document.querySelectorAll('.menu-link[href^="#"]')];
  const progress = document.querySelector('.reading-progress');
  const header = document.querySelector('.page-header');
  let previousSection;
  function updatePosition() {
    header?.classList.toggle('is-scrolled', scrollY > 18);
    const extent = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = 'scaleX(' + (extent > 0 ? scrollY / extent : 0) + ')';
    if (!sections.length) return;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top > 135) break;
      current = section;
    }
    if (scrollY >= extent - 1) current = sections[sections.length - 1];
    if (current === previousSection) return;
    previousSection = current;
    if (language) language.hash = current === sections[0] ? '' : current.id;
    for (const link of anchors) {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  if (!sections.length && language) {
    const syncHash = () => { language.hash = location.hash; };
    syncHash();
    window.addEventListener('hashchange', syncHash);
  }
  window.addEventListener('scroll', updatePosition, { passive: true });
  window.addEventListener('resize', updatePosition);
  window.addEventListener('load', updatePosition);
  updatePosition();
  if (toggle && menu) {
    document.addEventListener('click', event => {
      if (menu.classList.contains('show') && !menu.contains(event.target) && !toggle.contains(event.target)) toggle.click();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.classList.contains('show')) {
        toggle.click();
        toggle.focus();
      }
    });
  }

  let copyStatus;
  let copyTimer;
  document.querySelectorAll('[data-copy-text]').forEach(copy => {
    if (!navigator.clipboard?.writeText) return;
    const status = copy.nextElementSibling;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      if (copyStatus) copyStatus.textContent = '';
      clearTimeout(copyTimer);
      copyStatus = status;
      let message;
      try {
        await navigator.clipboard.writeText(copy.dataset.copyText);
        message = status.dataset.copied;
      } catch {
        message = status.dataset.error;
      }
      if (copyStatus !== status) return;
      status.textContent = message;
      copyTimer = setTimeout(() => { status.textContent = ''; }, 2200);
    });
  });

  // Bootstrap needs a focusable dialog for keyboard dismissal.
  const citation = document.querySelector('#modal');
  if (citation) citation.tabIndex = -1;

  const filters = document.querySelector('.paper-filters');
  const search = document.querySelector('.paper-search');
  if (filters || search) {
    const rows = [...document.querySelectorAll('.paper-list .paper-row')];
    const buttons = document.querySelectorAll('.paper-filters button');
    const query = search?.querySelector('input');
    const year = search?.querySelector('select');
    let kind = '';
    const render = () => {
      const term = query?.value.trim().toLowerCase();
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.kind === kind)));
      rows.forEach(row => {
        row.hidden = (kind && row.dataset.paper !== kind) ||
          (year?.value && row.dataset.year !== year.value) ||
          (term && !row.textContent.toLowerCase().includes(term)) || false;
      });
      document.querySelector('.paper-empty').hidden = rows.some(row => !row.hidden);
    };
    if (filters) filters.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      kind = button.dataset.kind;
      if (search) {
        history.replaceState(null, '', location.pathname + location.search + (kind ? '#' + kind : ''));
        if (language) language.hash = kind;
      }
      render();
    }));
    if (search) {
      search.hidden = false;
      query.addEventListener('input', render);
      year.addEventListener('change', render);
      const readHash = () => {
        kind = [...buttons].find(button => button.dataset.kind === location.hash.slice(1))?.dataset.kind || '';
        render();
      };
      readHash();
      window.addEventListener('hashchange', readHash);
    }
  }

  document.querySelectorAll('[data-news-pagination]').forEach(block => {
    const items = [...block.querySelectorAll('.news-list-item')];
    const perPage = 4;
    const total = Math.max(1, Math.ceil(items.length / perPage));
    let page = 1;
    const prev = block.querySelector('.news-prev-btn');
    const next = block.querySelector('.news-next-btn');
    const render = () => {
      items.forEach((item, i) => { item.hidden = i < (page - 1) * perPage || i >= page * perPage; });
      block.querySelector('.news-current-page').textContent = page;
      block.querySelector('.news-total-pages').textContent = total;
      prev.disabled = page === 1;
      next.disabled = page === total;
    };
    const change = delta => {
      page = Math.min(total, Math.max(1, page + delta));
      render();
      if (block.getBoundingClientRect().top < 0) block.scrollIntoView({ block: 'start' });
    };
    prev.addEventListener('click', () => change(-1));
    next.addEventListener('click', () => change(1));
    block.querySelector('.pagination-controls').hidden = total <= 1;
    render();
  });

  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const slider = gallery.querySelector('.gallery-slider');
    const slides = [...gallery.querySelectorAll('.gallery-slide')];
    if (!slides.length) return;
    const prev = gallery.querySelector('[data-gallery-prev]');
    const next = gallery.querySelector('[data-gallery-next]');
    const gap = () => parseFloat(getComputedStyle(slides[0].parentElement).columnGap) || 0;
    const update = () => {
      const step = slides[0].getBoundingClientRect().width + gap();
      const first = Math.round(slider.scrollLeft / step);
      const count = Math.max(1, Math.round((slider.clientWidth + gap()) / step));
      gallery.querySelector('[data-gallery-current]').textContent = first + 1;
      gallery.querySelector('[data-gallery-range]').hidden = count === 1;
      gallery.querySelector('[data-gallery-showing]').textContent = Math.min(slides.length, first + count);
      prev.disabled = slider.scrollLeft < 5;
      next.disabled = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5;
    };
    const move = direction => slider.scrollBy({ left: direction * (slider.clientWidth + gap()), behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    slider.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(slider);
    gallery.querySelector('.gallery-nav').hidden = false;
    update();
  });

  const archive = document.querySelector('[data-news-archive]');
  if (archive) {
    const items = [...archive.querySelectorAll('.news-list-item')];
    const buttons = [...archive.querySelectorAll('[data-month]')];
    const reset = archive.querySelector('[data-reset-filter]');
    const dateInput = archive.querySelector('[data-date-filter]');
    const status = archive.querySelector('[data-filter-status]');
    const initialStatus = status.textContent;
    const filter = value => {
      let count = 0;
      items.forEach(item => { item.hidden = !item.dataset.date.startsWith(value); if (!item.hidden) count++; });
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.month === value.slice(0, 7))));
      archive.querySelectorAll('[data-news-count]').forEach(label => { label.textContent = count; });
      status.textContent = value || initialStatus;
      reset.hidden = !value;
      archive.querySelector('[data-no-news]').hidden = count > 0;
    };
    buttons.forEach(button => button.addEventListener('click', () => { dateInput.value = ''; filter(button.getAttribute('aria-pressed') === 'true' ? '' : button.dataset.month); }));
    dateInput.addEventListener('change', () => filter(dateInput.value));
    reset.addEventListener('click', () => { dateInput.value = ''; filter(''); });
    archive.querySelector('.calendar-widget').open = window.matchMedia('(min-width: 768px)').matches;
    archive.querySelector('.news-sidebar').hidden = false;
    filter('');
  }
})();

// Mouse effects adapted from Rongsheng Wang's academic-glass.js.
(() => {
  if (!CSS.supports('translate', '1px')) return;
  const enabled = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const ring = document.createElement('div');
  ring.className = 'pointer-orbit';
  ring.setAttribute('aria-hidden', 'true');
  ring.hidden = true;
  document.body.append(ring);

  const hide = () => { ring.hidden = true; };
  const position = event => event.clientX + 'px ' + event.clientY + 'px';
  document.addEventListener('pointermove', event => {
    if (!enabled.matches || event.pointerType !== 'mouse' || event.buttons) return hide();
    const target = event.target;
    const clickable = target.closest('a[href], button:enabled, summary, [role="button"]');
    if (target.closest('#map, .fancybox-container, select, :disabled') ||
        (!clickable && target.closest('p, blockquote, input, textarea, [contenteditable="true"]'))) return hide();
    ring.style.translate = position(event);
    ring.classList.toggle('over-link', !!clickable);
    ring.hidden = false;
  }, { passive: true });

  document.addEventListener('pointerdown', event => {
    if (!enabled.matches || event.pointerType !== 'mouse' || event.button !== 0) return;
    if (event.target.closest('#map, .fancybox-container, input, textarea, select, [contenteditable="true"]')) return;
    const wave = document.createElement('div');
    wave.className = 'pointer-wave';
    wave.setAttribute('aria-hidden', 'true');
    wave.style.translate = position(event);
    document.body.append(wave);
    wave.addEventListener('animationend', () => wave.remove(), { once: true });
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', hide);
  document.addEventListener('pointercancel', hide);
  window.addEventListener('blur', hide);
  window.addEventListener('scroll', hide, { passive: true, capture: true });
  enabled.addEventListener('change', () => {
    hide();
    document.querySelectorAll('.pointer-wave').forEach(wave => wave.remove());
  });
})();
