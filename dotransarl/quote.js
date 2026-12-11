(() => {
  'use strict';
  const form = document.querySelector('#quoteForm');
  if (!form) return;
  const select = document.querySelector('#serviceSelect');
  const requested = new URLSearchParams(location.search).get('service');
  const preset = {douane:'Douane et transit', aconage:'Aconage', 'import-export':'Import et export', logistique:'Logistique et transport', transit:'Prestations de transit'};
  if (requested && preset[requested]) select.value = preset[requested];
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const reference = `DTR-${new Date().getFullYear()}-${Math.random().toString(36).slice(2,7).toUpperCase()}`;
    const result = document.querySelector('#quoteResult');
    result.innerHTML = `<strong>Prévisualisation créée · ${reference}</strong><span>Prestation : ${escapeHtml(data.get('service'))}. Cette demande reste sur cet appareil : elle n’a pas été envoyée à DOTRANSARL et ne constitue pas une cotation ou une réservation.</span>`;
    result.hidden = false;
    result.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
  });
  function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
})();
