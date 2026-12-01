window.SITE_CONTENT = {
  "brand": {"name":"Fower Express Shipping","title":"Fower Express Shipping — Vos envois prennent l’air","description":"Transport aérien express de colis et documents. Un envoi simple, un suivi clair, une équipe à vos côtés.","kicker":"FOWER EXPRESS SHIPPING — VOS ENVOIS, EN TOUTE CONFIANCE","copyright":"© 2026 — FOWER EXPRESS SHIPPING","signature":"VOS ENVOIS PRENNENT L’AIR","socials":[]},
  "nav": {"proof":"NOS SERVICES","universes":"NOTRE MÉTHODE","cta":"DEMANDER UN DEVIS"},
  "hook": {"line1":"Chaque envoi,","line2a":"plus loin,","line2b":"plus vite.","image":"images/air-cargo-hero.jpg","imageAlt":"Avion cargo prêt à embarquer les prochains envois Fower Express Shipping.","floaters":["images/parcel-shipping.jpg","images/documents-express.jpg","images/air-cargo-hero.jpg","images/documents-express.jpg","images/parcel-shipping.jpg","images/air-cargo-hero.jpg","images/documents-express.jpg","images/parcel-shipping.jpg","images/air-cargo-hero.jpg","images/documents-express.jpg"]},
  "positioning":"Transport aérien express, en toute confiance.",
  "manifesto":{"text":"Un document urgent. Un colis attendu. Un envoi professionnel. Nous faisons avancer vos expéditions par voie aérienne avec un accompagnement clair, du dépôt jusqu’à [[la bonne destination]]."},
  "proof":{"layout":"masonry","kicker":"L’ESSENTIEL DE L’EXPÉDITION","title":"Le bon service, au bon moment.","sub":"Des solutions de transport aérien pour documents, colis personnels et envois professionnels.","meta":"DOCUMENTS · COLIS · ACCOMPAGNEMENT","projects":[
    {"img":"images/documents-express.jpg","title":"Documents urgents","meta":"ENVELOPPE — SUR DEVIS"},{"img":"images/parcel-shipping.jpg","title":"Petit colis","meta":"FORMAT COMPACT — SUR DEVIS"},{"img":"images/air-cargo-hero.jpg","title":"Envoi express","meta":"PRIORITÉ — SUR DEVIS"},{"img":"images/parcel-shipping.jpg","title":"Colis personnel","meta":"PROTÉGÉ — SUR DEVIS"},{"img":"images/documents-express.jpg","title":"Documents professionnels","meta":"DOSSIER — SUR DEVIS"},{"img":"images/air-cargo-hero.jpg","title":"Fret aérien accompagné","meta":"VOLUME — SUR DEVIS"},{"img":"images/parcel-shipping.jpg","title":"Envoi fragile","meta":"MANUTENTION SOIGNEUSE — SUR DEVIS"},{"img":"images/air-cargo-hero.jpg","title":"Solution entreprise","meta":"BESOINS RÉGULIERS — SUR DEVIS"}]},
  "motto":{"kicker":"TROIS ENGAGEMENTS, UN MÊME CAP","words":[{"word":"Suivre","hint":"Gardez le fil de votre expédition."},{"word":"Protéger","hint":"Chaque envoi mérite de l’attention."},{"word":"Acheminer","hint":"Nous rapprochons vos destinations."}]},
  "universes":{"introA":"Votre","introB":"envoi,","introC":"notre priorité.","cta":"Demander un devis →","image":"images/parcel-shipping.jpg","items":[{"name":"Parlons de votre envoi","meta":"ÉTAPE — 01","desc":"Document, colis ou fret professionnel : indiquez le contenu, le poids et la destination souhaitée."},{"name":"Recevez votre proposition","meta":"ÉTAPE — 02","desc":"Notre équipe vous précise les modalités, le tarif estimatif et le délai selon les caractéristiques de l’envoi."},{"name":"Confiez-nous votre colis","meta":"ÉTAPE — 03","desc":"Après validation des conditions, nous vous accompagnons dans la préparation et le suivi de l’expédition."}]},
  "testimonial":{"kicker":"NOTRE PROMESSE","figure":"","unit":"","quote":"Chaque expédition mérite une information claire et un accompagnement attentif. Notre équipe est là pour vous aider à faire avancer vos envois.","author":"L’ÉQUIPE FOWER EXPRESS"},
  "objections":{"items":["Pas de colis sans information.","Pas de départ sans accompagnement.","Pas de question sans réponse."],"finale":"Votre envoi,","pill":"en confiance."},
  "contact":{"kicker":"PARLONS DE VOTRE PROCHAIN ENVOI","email":"contact@fowerexpress.com","reassurance":"UN DOCUMENT OU UN COLIS À EXPÉDIER ? CONTACTEZ NOTRE ÉQUIPE POUR PRÉPARER VOTRE ENVOI"},
  "trail":["images/parcel-shipping.jpg","images/documents-express.jpg","images/air-cargo-hero.jpg","images/parcel-shipping.jpg","images/documents-express.jpg","images/air-cargo-hero.jpg","images/parcel-shipping.jpg","images/documents-express.jpg","images/air-cargo-hero.jpg","images/parcel-shipping.jpg","images/documents-express.jpg","images/air-cargo-hero.jpg","images/parcel-shipping.jpg","images/documents-express.jpg","images/air-cargo-hero.jpg","images/parcel-shipping.jpg","images/documents-express.jpg","images/air-cargo-hero.jpg","images/parcel-shipping.jpg","images/documents-express.jpg"]
};

/* ═══════════════════════════════════════════════════════════
   INJECTION — NE PAS MODIFIER (remplit le DOM avant app.js)
   ═══════════════════════════════════════════════════════════ */
(() => {
  const C = window.SITE_CONTENT;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const set = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };

  document.title = C.brand.title;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', C.brand.description);

  // chrome
  set('.loader-wordmark', C.brand.name);
  set('.dock-wordmark', C.brand.name);
  set('.dock-link[href="#travaux"]', C.nav.proof);
  set('.dock-link[href="#explorer"]', C.nav.universes);
  set('.dock-cta', C.nav.cta);

  // 1 · accroche
  set('#heroKicker', C.brand.kicker);
  set('#heroLine1', C.hook.line1);
  const hls = $$('#heroLine2 .hl');
  if (hls.length === 2) { hls[0].textContent = C.hook.line2a; hls[1].textContent = C.hook.line2b; }
  const g1 = $('#grow1 img');
  if (g1) { g1.src = C.hook.image; g1.alt = C.hook.imageAlt; }
  $$('.floaters .fl img').forEach((img, i) => { if (C.hook.floaters[i]) img.src = C.hook.floaters[i]; });

  // 2 · positionnement (un span par mot)
  const intro = $('#spotIntro');
  if (intro) intro.innerHTML = C.positioning.split(' ').map((w) => `<span>${w}</span>`).join(' ');

  // 3 · démarche
  const fill = $('#fillText');
  if (fill) {
    fill.innerHTML = C.manifesto.text.replace(
      /\[\[(.+?)\]\]/,
      '<span class="boxed" id="boxedPhrase">$1<svg class="box-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="boxPath" d="M50,6 C88,4 98,22 97,50 C96,82 76,96 49,95 C16,94 3,76 4,48 C5,18 20,7 50,6 Z"/></svg></span>'
    );
  }

  // 4 · preuve : masonry (8 photos) ou bento (4 features big/tall/tall/big)
  const head = $$('.coll-head > *');
  if (head.length === 4) {
    head[0].textContent = C.proof.kicker;
    head[1].textContent = C.proof.title;
    head[2].textContent = C.proof.sub;
    head[3].textContent = C.proof.meta;
  }
  const grid = $('#collGrid');
  if (grid && C.proof.layout === 'bento') {
    grid.className = 'bento-grid';
    grid.innerHTML = C.proof.features.map((f) =>
      `<figure class="card${f.size ? ' b-' + f.size : ''}"><div class="card-img"><img src="${f.illu}" alt="${f.title}"></div><figcaption>${f.title}<span class="mono">${f.meta}</span></figcaption></figure>`
    ).join('');
  } else if (grid) {
    grid.className = 'coll-grid';
    const SPEEDS = [-0.05, 0.06, -0.028, 0.085];
    grid.innerHTML = SPEEDS.map((s, ci) =>
      `<div class="col" data-pspeed="${s}">` +
      C.proof.projects.slice(ci * 2, ci * 2 + 2).map((p) =>
        `<figure class="card"><div class="card-img"><img src="${p.img}" alt="${p.title} — ${p.meta}"></div><figcaption>${p.title}<span class="mono">${p.meta}</span></figcaption></figure>`
      ).join('') + '</div>'
    ).join('');
  }

  // 5 · devise (train de mots-clés)
  set('#mottoKicker', C.motto.kicker);
  const mtrack = $('#mottoTrack');
  if (mtrack) mtrack.innerHTML = C.motto.words.map((w) => `<span class="mw">${w.word}</span>`).join('');

  // 6-7 · processus immersif (visuels posés un à un)
  set('#nw1', C.universes.introA);
  set('#nw2', C.universes.introB);
  set('#nw3', C.universes.introC);
  const g2 = $('#grow2 img');
  if (g2) g2.src = C.universes.image || (C.universes.items[0] || {}).img || g2.src;
  const psteps = $('#psteps');
  if (psteps) {
    psteps.innerHTML = C.universes.items.map((u) =>
      `<div class="pstep"><span class="pstep-meta mono ash">${u.meta}</span><h3>${u.name}</h3><p>${u.desc || ''}</p></div>`
    ).join('');
  }
  const sCta = $('#stepsCtaLink');
  if (sCta) sCta.childNodes[0].textContent = C.universes.cta;

  // 8 · preuve sociale — le chiffre qui frappe
  set('#figKicker', C.testimonial.kicker || '');
  const figM = String(C.testimonial.figure || '').trim().match(/^([^\d.,+-]*[+\u2212-]?)\s*(-?[\d.,]+)/);
  set('#figPre', figM ? figM[1] : '');
  set('#figVal', figM ? figM[2] : '');
  set('#figUnit', C.testimonial.unit || '');
  set('#quoteText', C.testimonial.quote);
  set('#quoteAuthor', C.testimonial.author);

  // 9 · objections
  C.objections.items.forEach((t, i) => set('#fs' + (i + 1), t));
  const fs4 = $('#fs4');
  if (fs4) {
    fs4.innerHTML = `${C.objections.finale} <span class="pill" id="pillPhrase">${C.objections.pill}<svg class="pill-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="pillPath" d="M50,6 C88,4 98,22 97,50 C96,82 76,96 49,95 C16,94 3,76 4,48 C5,18 20,7 50,6 Z"/></svg></span>`;
  }
  $$('#trail img').forEach((img, i) => { img.src = C.trail[i % C.trail.length]; });

  // 10 · conversion
  set('.footer-kicker', C.contact.kicker);
  const mail = $('.footer-mail');
  if (mail) { mail.href = 'mailto:' + C.contact.email; mail.querySelector('.footer-mail-text').textContent = C.contact.email; }
  set('.footer-reassurance', C.contact.reassurance);
  const fname = $('#footerName');
  if (fname) { fname.textContent = C.brand.name; fname.setAttribute('aria-label', C.brand.name); }
  const bottom = $$('.footer-bottom > p');
  if (bottom.length === 3) {
    bottom[0].textContent = C.brand.copyright;
    bottom[1].innerHTML = C.brand.socials.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join('&nbsp;&nbsp;&nbsp;');
    bottom[2].textContent = C.brand.signature;
  }
})();
