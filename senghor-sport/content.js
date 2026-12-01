window.SITE_CONTENT = {
  "brand": {"name":"Senghor Sport","title":"Senghor Sport — Le jeu n’attend personne","description":"Chaussures, ballons et équipements de sport. L’énergie du terrain, l’ambition de se dépasser.","kicker":"SENGHOR SPORT — ÉNERGIE SPORTIVE, AMBITION MONDIALE","copyright":"© 2026 — SENGHOR SPORT, ENGAGEMENT SPORTIF","signature":"FAIS DU BRUIT. RESTE EN MOUVEMENT.","socials":[]},
  "nav": {"proof":"LA SÉLECTION","universes":"NOTRE APPROCHE","cta":"DÉCOUVRIR"},
  "hook": {"line1":"Le jeu,","line2a":"à votre","line2b":"rythme.","image":"images/chaussures-running.jpg","imageAlt":"Chaussures de sport Senghor bleu électrique et orange, prêtes à prendre le départ.","floaters":["images/ballon-football.jpg","images/maillot-sport.jpg","images/chaussures-running.jpg","images/ballon-football.jpg","images/maillot-sport.jpg","images/chaussures-running.jpg","images/ballon-football.jpg","images/maillot-sport.jpg","images/chaussures-running.jpg","images/ballon-football.jpg"]},
  "positioning":"Équipement de sport, énergie en mouvement.",
  "manifesto":{"text":"Chaque terrain a son histoire. Des chaussures pour repousser ses limites, des ballons pour faire circuler le jeu, des maillots à porter avec fierté — le bon équipement accompagne [[chaque mouvement]]."},
  "proof":{"layout":"masonry","kicker":"LA SÉLECTION SENGHOR","title":"Le matériel fait la différence.","sub":"Des essentiels pour le terrain, la rue, la salle et tous les défis du quotidien.","meta":"CHAUSSURES · BALLONS · MAILLOTS","projects":[
    {"img":"images/chaussures-running.jpg","title":"Sprint 01 — Cobalt","meta":"RUNNING — 45 000 FCFA"},{"img":"images/ballon-football.jpg","title":"Matchday — Orange","meta":"FOOTBALL — 18 500 FCFA"},{"img":"images/maillot-sport.jpg","title":"Jersey Signature — Nuit","meta":"ÉDITION SIGNATURE — 29 000 FCFA"},{"img":"images/chaussures-running.jpg","title":"Court 02 — Flash","meta":"TRAINING — 39 500 FCFA"},{"img":"images/ballon-football.jpg","title":"Street Ball — Braise","meta":"RUE / FUTSAL — 15 000 FCFA"},{"img":"images/maillot-sport.jpg","title":"Active 01 — Signal","meta":"PERFORMANCE — 22 000 FCFA"},{"img":"images/ballon-football.jpg","title":"Matchday — Nuit","meta":"TAILLE 5 — 18 500 FCFA"},{"img":"images/chaussures-running.jpg","title":"Sprint 01 — Orange","meta":"RUNNING — 45 000 FCFA"}]},
  "motto":{"kicker":"TROIS ENGAGEMENTS, UNE MÊME ÉNERGIE","words":[{"word":"Avancer","hint":"Chaque foulée vous rapproche."},{"word":"Jouer","hint":"Le terrain appartient à tout le monde."},{"word":"Briller","hint":"Portez vos couleurs avec fierté."}]},
  "universes":{"introA":"Votre","introB":"terrain,","introC":"vos règles.","cta":"Explorer la boutique →","image":"images/ballon-football.jpg","items":[{"name":"Trouver son terrain","meta":"ÉTAPE — 01","desc":"Running, football, salle ou rue : partez de votre jeu et de votre façon de bouger."},{"name":"Choisir son équipement","meta":"ÉTAPE — 02","desc":"Chaussures, ballon ou maillot : sélectionnez les essentiels adaptés à votre pratique."},{"name":"Passer à l’action","meta":"ÉTAPE — 03","desc":"Enfilez vos chaussures, prenez le ballon. Le prochain mouvement vous appartient."}]},
  "testimonial":{"kicker":"L’ESPRIT SENGHOR","figure":"","unit":"","quote":"Le sport rassemble, forge le caractère et ouvre le champ des possibles. Nous équipons celles et ceux qui avancent, avec cœur et ambition.","author":"L’ÉQUIPE SENGHOR"},
  "objections":{"items":["Pas de terrain trop petit.","Pas de rêve hors de portée.","Pas de mouvement inutile."],"finale":"Juste vous,","pill":"en mouvement."},
  "contact":{"kicker":"PRÊT À PASSER AU PROCHAIN NIVEAU ?","email":"bonjour@senghorsport.com","reassurance":"UNE QUESTION SUR UN ARTICLE ? CONTACTEZ NOTRE ÉQUIPE — NOUS SOMMES LÀ POUR VOUS"},
  "trail":["images/chaussures-running.jpg","images/ballon-football.jpg","images/maillot-sport.jpg","images/chaussures-running.jpg","images/ballon-football.jpg","images/maillot-sport.jpg","images/chaussures-running.jpg","images/ballon-football.jpg","images/maillot-sport.jpg","images/chaussures-running.jpg","images/ballon-football.jpg","images/maillot-sport.jpg","images/chaussures-running.jpg","images/ballon-football.jpg","images/maillot-sport.jpg","images/chaussures-running.jpg","images/ballon-football.jpg","images/maillot-sport.jpg","images/chaussures-running.jpg","images/ballon-football.jpg"]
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
