window.SITE_CONTENT = {
  "brand": {"name":"NOVA BTP","title":"NOVA BTP — Construire avec vision","description":"Construction, rénovation et aménagement : une entreprise de BTP qui transforme vos idées en espaces durables.","kicker":"NOVA BTP — CONSTRUIRE AVEC VISION","copyright":"© 2026 — NOVA BTP","signature":"DES BASES SOLIDES. DES ESPACES À VIVRE.","socials":[]},
  "nav": {"proof":"NOS DOMAINES","universes":"NOTRE MÉTHODE","cta":"PARLER DE VOTRE PROJET"},
  "hook": {"line1":"Bâtir demain,","line2a":"partir de","line2b":"vos idées.","image":"images/chantier-structure.jpg","imageAlt":"Structure d’un bâtiment contemporain en construction au coucher du soleil.","floaters":["images/chantier-structure.jpg","images/maison-terminee.jpg","images/plan-chantier.jpg","images/equipe-btp.jpg","images/maison-terminee.jpg","images/equipe-btp.jpg","images/plan-chantier.jpg","images/chantier-structure.jpg","images/equipe-btp.jpg","images/maison-terminee.jpg"]},
  "positioning":"Construction et rénovation, pensées pour durer.",
  "manifesto":{"text":"Un terrain, une idée, un besoin concret. NOVA BTP accompagne la transformation de vos espaces avec méthode, du premier plan aux finitions. Chaque détail compte pour créer [[du solide et du beau]]."},
  "proof":{"layout":"masonry","kicker":"NOS DOMAINES D’INTERVENTION","title":"Des fondations aux finitions.","sub":"Construction, rénovation et aménagement : des prestations adaptées à la nature de votre projet.","meta":"CONSTRUCTION · RÉNOVATION · AMÉNAGEMENT","projects":[
    {"img":"images/chantier-structure.jpg","title":"Construction neuve","meta":"ÉTUDE & RÉALISATION"},{"img":"images/maison-terminee.jpg","title":"Habitat & résidentiel","meta":"ESPACES À VIVRE"},{"img":"images/plan-chantier.jpg","title":"Étude et planification","meta":"PRÉPARATION DU PROJET"},{"img":"images/equipe-btp.jpg","title":"Suivi de chantier","meta":"ÉTAPES COORDONNÉES"},{"img":"images/maison-terminee.jpg","title":"Rénovation intérieure","meta":"TRANSFORMER L’EXISTANT"},{"img":"images/chantier-structure.jpg","title":"Gros œuvre","meta":"STRUCTURE & ENVELOPPE"},{"img":"images/plan-chantier.jpg","title":"Aménagement","meta":"USAGES & FINITIONS"},{"img":"images/equipe-btp.jpg","title":"Projet professionnel","meta":"BESOINS SUR MESURE"}]},
  "motto":{"kicker":"TROIS REPÈRES À CHAQUE ÉTAPE","words":[{"word":"Étudier","hint":"Comprendre le terrain et votre besoin."},{"word":"Construire","hint":"Coordonner les gestes et les ouvrages."},{"word":"Livrer","hint":"Soigner les finitions et la réception."}]},
  "universes":{"introA":"Votre","introB":"projet,","introC":"bien construit.","cta":"Parler de votre projet →","image":"images/plan-chantier.jpg","items":[{"name":"Écouter et étudier","meta":"PHASE — 01","desc":"Nous échangeons sur votre besoin, le site, vos priorités et le périmètre des travaux avant de préparer une proposition."},{"name":"Planifier et coordonner","meta":"PHASE — 02","desc":"Les étapes, les intervenants, les matériaux et les contraintes du chantier sont organisés selon le projet validé."},{"name":"Réaliser et réceptionner","meta":"PHASE — 03","desc":"Nous suivons l’avancement des travaux et préparons avec vous la réception, conformément au périmètre convenu."}]},
  "testimonial":{"kicker":"L’ENGAGEMENT NOVA BTP","figure":"","unit":"","quote":"Un chantier réussi commence par une écoute attentive, une préparation claire et un suivi rigoureux à chaque étape.","author":"L’ÉQUIPE NOVA BTP"},
  "objections":{"items":["Pas de chantier sans préparation.","Pas d’étape sans échange.","Pas de détail laissé de côté."],"finale":"Votre projet,","pill":"bien bâti."},
  "contact":{"kicker":"PARLONS DE VOTRE PROJET","email":"contact@novabtp.example","reassurance":"CONSTRUCTION, RÉNOVATION OU AMÉNAGEMENT ? DÉCRIVEZ-NOUS VOTRE BESOIN POUR PRÉPARER UN PREMIER ÉCHANGE"},
  "trail":["images/chantier-structure.jpg","images/maison-terminee.jpg","images/plan-chantier.jpg","images/equipe-btp.jpg","images/maison-terminee.jpg","images/chantier-structure.jpg","images/equipe-btp.jpg","images/plan-chantier.jpg","images/chantier-structure.jpg","images/maison-terminee.jpg","images/equipe-btp.jpg","images/plan-chantier.jpg","images/maison-terminee.jpg","images/chantier-structure.jpg","images/plan-chantier.jpg","images/equipe-btp.jpg","images/maison-terminee.jpg","images/chantier-structure.jpg","images/equipe-btp.jpg","images/plan-chantier.jpg"]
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
