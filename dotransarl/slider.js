(() => {
  const root = document.querySelector('.hero-slider');
  if (!root) return;
  const slides = [...root.querySelectorAll('.hero-slide')];
  const dots = [...root.querySelectorAll('[data-slide]')];
  const status = root.querySelector('.slider-count');
  const progress = root.querySelector('.hero-scroll-track span');
  let index = 0;
  let timer;
  const show = (next) => {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    status.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  };
  const restart = () => {
    clearInterval(timer);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show(index + 1), 6500);
  };
  root.querySelector('[data-prev]').addEventListener('click', () => { show(index - 1); restart(); });
  root.querySelector('[data-next]').addEventListener('click', () => { show(index + 1); restart(); });
  dots.forEach((dot) => dot.addEventListener('click', () => { show(Number(dot.dataset.slide)); restart(); }));
  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { show(index + 1); restart(); }
    if (event.key === 'ArrowLeft') { show(index - 1); restart(); }
  });
  root.addEventListener('mouseenter', () => clearInterval(timer));
  root.addEventListener('mouseleave', restart);
  root.addEventListener('focusin', () => clearInterval(timer));
  root.addEventListener('focusout', restart);
  let touchStart = null;
  root.addEventListener('touchstart', (event) => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', (event) => {
    if (touchStart === null) return;
    const delta = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 55) { show(index + (delta < 0 ? 1 : -1)); restart(); }
    touchStart = null;
  }, { passive: true });
  let raf = 0;
  const syncScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const rect = root.getBoundingClientRect();
      const passed = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));
      root.style.setProperty('--hero-scroll', passed.toFixed(3));
      progress.style.transform = `scaleX(${passed})`;
    });
  };
  addEventListener('scroll', syncScroll, { passive: true });
  addEventListener('resize', syncScroll, { passive: true });
  show(0);
  syncScroll();
  restart();
})();
