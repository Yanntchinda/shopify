(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {threshold:.12});
    document.querySelectorAll('.service-detail,.review-card,.faq-list details,.section-intro').forEach(el => {
      el.classList.add('reveal-on-scroll'); observer.observe(el);
    });
  }
  // restrained scroll parallax on page headers; native scrolling stays intact.
  if (!reduce) {
    const image = document.querySelector('.page-hero>img,.reviews-hero>img');
    if (image) {
      let pending = false;
      const update = () => {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
          const rect = image.parentElement.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < innerHeight) {
            const offset = Math.max(-20, Math.min(20, -rect.top * .035));
            image.style.translate = `0 ${offset}px`;
          }
          pending = false;
        });
      };
      addEventListener('scroll', update, {passive:true}); update();
    }
  }
})();
