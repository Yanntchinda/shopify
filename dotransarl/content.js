window.SITE_CONTENT = {
  brand: {name:'DOTRANSARL',title:'DOTRANSARL — Transit, douane & logistique',description:'Accompagnement en douane et transit, aconage, import-export, logistique et transport. Une coordination claire à chaque étape.',kicker:'DOTRANSARL — TRANSIT · DOUANE · LOGISTIQUE',copyright:'© 2026 — DOTRANSARL',signature:'LE BON RELAIS, AU BON MOMENT.',socials:[]},
  nav: {proof:'NOS SERVICES',universes:'NOTRE MÉTHODE',cta:'DEMANDER UNE COTATION'},
  hook: {line1:'Vos flux avancent,',line2a:'nous faisons',line2b:'le lien.',image:'images/port-logistique.jpg',imageAlt:'Vue documentaire d’un port de commerce en activité.',floaters:['images/port-logistique.jpg','images/equipe-transit.jpg','images/conteneurs-navire.jpg','images/port-logistique.jpg','images/equipe-transit.jpg','images/conteneurs-navire.jpg','images/equipe-transit.jpg','images/port-logistique.jpg','images/conteneurs-navire.jpg','images/equipe-transit.jpg']},
  positioning:'Transit, douane et logistique coordonnés.',
  manifesto:{text:'Un dossier, une marchandise, plusieurs interlocuteurs. DOTRANSARL vous accompagne dans la coordination des formalités et des opérations, avec une information claire à chaque étape. Le cap : [[flux maîtrisés]].'},
  proof:{layout:'masonry',kicker:'NOS DOMAINES D’INTERVENTION',title:'La chaîne, en mouvement.',sub:'Des prestations coordonnées autour de vos opérations de commerce et de transport.',meta:'DOUANE · ACONAGE · IMPORT-EXPORT · LOGISTIQUE',projects:[
    {img:'images/equipe-transit.jpg',title:'Douane & transit',meta:'FORMALITÉS · SUIVI DE DOSSIER'},
    {img:'images/port-logistique.jpg',title:'Aconage',meta:'OPÉRATIONS PORTUAIRES'},
    {img:'images/conteneurs-navire.jpg',title:'Import & export',meta:'COORDINATION DES FLUX'},
    {img:'images/port-logistique.jpg',title:'Logistique',meta:'ORGANISATION · ENTREPOSAGE'},
    {img:'images/equipe-transit.jpg',title:'Prestations de transit',meta:'ACCOMPAGNEMENT OPÉRATIONNEL'},
    {img:'images/conteneurs-navire.jpg',title:'Transport',meta:'SOLUTIONS À ÉTUDIER'},
    {img:'images/equipe-transit.jpg',title:'Suivi documentaire',meta:'ÉCHANGES · PIÈCES · ÉTAPES'},
    {img:'images/port-logistique.jpg',title:'Coordination de bout en bout',meta:'SELON VOTRE BESOIN'}]},
  motto:{kicker:'TROIS REPÈRES POUR VOS OPÉRATIONS',words:[{word:'Anticiper',hint:'Clarifier les pièces et les étapes.'},{word:'Coordonner',hint:'Faire circuler les bonnes informations.'},{word:'Suivre',hint:'Garder une vision sur l’avancement.'}]},
  universes:{introA:'Un',introB:'flux,',introC:'bien coordonné.',cta:'Décrire mon opération →',image:'images/conteneurs-navire.jpg',items:[
    {name:'Cadrer le besoin',meta:'ÉTAPE — 01',desc:'Nous recueillons la nature de la marchandise, son origine, sa destination et les échéances envisagées.'},
    {name:'Préparer les opérations',meta:'ÉTAPE — 02',desc:'Les formalités et les services nécessaires sont étudiés selon le dossier, les règles applicables et les partenaires disponibles.'},
    {name:'Coordonner et informer',meta:'ÉTAPE — 03',desc:'Les étapes sont suivies avec vous. Les responsabilités, délais et coûts sont confirmés dans la cotation et les documents convenus.'}]},
  testimonial:{kicker:'EXEMPLE ÉDITORIAL · À VALIDER',figure:'',unit:'',quote:'Un interlocuteur clair facilite la coordination : on sait quelles pièces préparer et quelle étape vient ensuite.',author:'TÉMOIGNAGE EXEMPLE — À REMPLACER PAR UN AVIS CLIENT VÉRIFIÉ'},
  objections:{items:['Pas de dossier sans repères.','Pas d’étape sans information.','Pas de cotation sans détails.'],finale:'Vos opérations,',pill:'mieux suivies.'},
  contact:{kicker:'PARLONS DE VOTRE OPÉRATION',email:'',reassurance:'DOUANE, TRANSIT, ACONAGE OU TRANSPORT ? PRÉCISEZ VOTRE BESOIN POUR PRÉPARER UNE COTATION'},
  trail:['images/port-logistique.jpg','images/equipe-transit.jpg','images/conteneurs-navire.jpg','images/equipe-transit.jpg','images/port-logistique.jpg','images/conteneurs-navire.jpg','images/equipe-transit.jpg','images/port-logistique.jpg','images/conteneurs-navire.jpg','images/equipe-transit.jpg','images/port-logistique.jpg','images/conteneurs-navire.jpg','images/equipe-transit.jpg','images/port-logistique.jpg','images/conteneurs-navire.jpg','images/equipe-transit.jpg','images/port-logistique.jpg','images/conteneurs-navire.jpg','images/equipe-transit.jpg','images/port-logistique.jpg']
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
  if (mail) { mail.href = 'cotation.html'; mail.removeAttribute('target'); mail.querySelector('.footer-mail-text').textContent = 'DEMANDER UNE COTATION ↗'; }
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
