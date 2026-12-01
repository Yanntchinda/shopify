(() => {
  'use strict';
  const products = window.FOWER_SERVICES || [];
  const CART_KEY = 'fower.express.quote.v1';
  const REVIEW_KEY = 'fower.express.reviews.v1';
  const money = value => Number(value) === 0 ? 'Sur devis' : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(value);
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let cart = read(CART_KEY, []);
  let activeFilter = 'Tout';
  let activeProduct = null;
  let selectedSize = '';
  let toastTimer;
  const storeHeader = () => `<div class="store-topline">Transport aérien · Colis & documents</div><header class="store-header"><nav class="store-nav" aria-label="Navigation principale"><a class="store-logo" href="index.html#hero">Fower Express Shipping</a><button class="store-menu-toggle" type="button" aria-expanded="false" aria-controls="store-nav-links">Menu</button><div class="store-nav-links" id="store-nav-links"><a href="boutique.html">Nos services</a><a href="avis.html">Avis clients</a><a href="index.html#explorer">Notre méthode</a><a href="boutique.html#faq">Préparer un envoi</a></div><div class="store-nav-actions"><a class="store-bag-link" href="panier.html" data-open-cart>Ma demande <span class="store-bag-count" data-bag-count>0</span></a></div></nav></header>`;
  const storeFooter = () => `<footer class="store-footer"><a class="store-footer-brand" href="index.html#hero">Fower Express Shipping</a><div class="store-footer-links"><a href="boutique.html">Nos services</a><a href="avis.html">Avis & conseils</a><a href="boutique.html#faq">Expédition & modalités</a><a href="mailto:contact@fowerexpress.com">Contact</a></div><p class="store-footer-note">© 2026 Fower Express Shipping · Maquette de boutique</p></footer>`;
  document.querySelectorAll('[data-store-header]').forEach(el => el.innerHTML = storeHeader());
  document.querySelectorAll('[data-store-footer]').forEach(el => el.innerHTML = storeFooter());

  function saveCart() { write(CART_KEY, cart); updateBadges(); renderCartPage(); }
  function updateBadges() { const n = cart.reduce((sum, item) => sum + item.quantity, 0); document.querySelectorAll('[data-bag-count]').forEach(el => el.textContent = n); }
  function toast(message) {
    let el = document.querySelector('.store-toast');
    if (!el) { el = document.createElement('div'); el.className = 'store-toast'; el.setAttribute('role','status'); el.setAttribute('aria-live','polite'); document.body.append(el); }
    el.textContent = message; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => el.hidden = true, 3600);
  }
  function card(product) {
    return `<article class="store-product-card"><button class="store-product-image" type="button" data-product="${product.id}" aria-label="Voir ${esc(product.name)}"><img src="${product.image}" alt="${esc(product.name)} en service de transport ${esc(product.color.toLowerCase())}" loading="lazy"><span class="store-product-tag">${esc(product.type)}</span></button><div class="store-product-info"><h3><button type="button" data-product="${product.id}" class="store-product-title">${esc(product.name)}</button></h3><span class="store-product-type">${esc(product.color)}</span><span class="store-product-price">${money(product.price)}</span><button class="store-quick-add" type="button" data-product="${product.id}">Choisir le format</button></div></article>`;
  }
  function renderShop() {
    const grid = document.querySelector('[data-product-grid]'); if (!grid) return;
    const term = (document.querySelector('[data-product-search]')?.value || '').trim().toLocaleLowerCase('fr');
    const sort = document.querySelector('[data-product-sort]')?.value || 'featured';
    let list = products.filter(p => (activeFilter === 'Tout' || p.type === activeFilter) && (!term || `${p.name} ${p.type} ${p.color}`.toLocaleLowerCase('fr').includes(term)));
    if (sort === 'price-low') list.sort((a,b) => a.price - b.price);
    if (sort === 'price-high') list.sort((a,b) => b.price - a.price);
    grid.innerHTML = list.map(card).join('') || `<p class="store-empty">Aucune envoi ne correspond. Essaie une autre recherche ou catégorie.</p>`;
    const count = document.querySelector('[data-product-count]'); if (count) count.textContent = `${list.length} envoi${list.length > 1 ? 's' : ''}`;
    document.querySelectorAll('[data-filter]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === activeFilter)));
  }
  function renderHomeCards() {
    const cards = [...document.querySelectorAll('#collGrid .card')];
    cards.forEach((el, i) => {
      const p = products[i]; if (!p) return;
      el.classList.add('store-home-card');
      const img = el.querySelector('img'); if (img) { img.src = p.image; img.alt = `${p.name}, service de transport ${p.color.toLowerCase()}`; img.loading = 'lazy'; }
      const caption = el.querySelector('figcaption'); if (caption) { caption.textContent = ''; const name = document.createElement('span'); name.textContent = p.name; const price = document.createElement('span'); price.className='mono'; price.textContent = money(p.price); caption.append(name,price); }
      const button = document.createElement('button'); button.type = 'button'; button.className = 'store-home-buy'; button.dataset.product = p.id; button.textContent = 'Choisir le format'; el.append(button);
    });
    const nav = document.querySelector('.dock-nav');
    if (nav && !nav.querySelector('[href="boutique.html"]')) {
      const link = document.createElement('a'); link.href='boutique.html'; link.className='dock-link mono'; link.textContent='BOUTIQUE'; nav.append(link);
    }
    const cta = document.querySelector('.dock-cta');
    if (cta) { cta.href = 'boutique.html'; cta.removeAttribute('data-nav'); cta.textContent = 'DEMANDER UN DEVIS'; }
    const section = document.querySelector('#travaux');
    if (section && !section.querySelector('.store-home-note')) {
      const note = document.createElement('div'); note.className='store-home-note'; note.innerHTML='<span>Documents, colis et fret aérien : tarif sur devis.</span><a href="boutique.html">Voir toute les services →</a>'; section.append(note);
    }
    const navContainer = document.querySelector('.dock-nav');
    if (navContainer && !navContainer.querySelector('[href="avis.html"]')) { const link=document.createElement('a'); link.href='avis.html'; link.className='dock-link mono'; link.textContent='AVIS'; navContainer.append(link); }
    const footer=document.querySelector('.footer');
    if (footer && !footer.querySelector('.store-home-footer-links')) { const links=document.createElement('nav'); links.className='store-home-footer-links'; links.setAttribute('aria-label','Liens boutique'); links.innerHTML='<a href="boutique.html">Services</a><a href="avis.html">Avis clients</a><a href="boutique.html#guide-tailles">Informations</a><a href="boutique.html#faq">Livraison & retours</a>'; footer.append(links); }
  }
  function addItem(id, size) {
    const product = products.find(p => p.id === id); if (!product || !size) return;
    const found = cart.find(item => item.id === id && item.size === size);
    if (found) found.quantity += 1; else cart.push({id, size, quantity:1});
    saveCart(); toast(`${product.name} · format ${size} ajouté à votre demande.`); closeModal();
  }
  function openModal(id) {
    const product=products.find(p=>p.id===id); if(!product)return;
    activeProduct=product; selectedSize='';
    document.querySelector('.store-modal-backdrop')?.remove();
    const back=document.createElement('div');back.className='store-modal-backdrop';back.innerHTML=`<section class="store-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="store-modal-close" type="button" aria-label="Fermer">×</button><img class="store-modal-image" src="${product.image}" alt="${esc(product.name)}"><div class="store-modal-content"><p class="store-eyebrow">${esc(product.type)} · ${esc(product.color)}</p><h2 id="modal-title">${esc(product.name)}</h2><p class="store-modal-price">${money(product.price)}</p><p class="store-modal-description">${esc(product.description)}</p><div class="store-size-label"><span>Choisir le format de votre envoi</span><button type="button" data-size-guide>Informations</button></div><div class="store-size-options">${product.sizes.map((size,i)=>`<button type="button" class="store-size-option" data-size="${esc(size)}" aria-pressed="false" ${i===product.sizes.length-1?'':' '}>${esc(size)}</button>`).join('')}</div><p class="store-size-error" data-size-error aria-live="polite"></p><button class="store-button" type="button" data-add-item="${product.id}">Ajouter à ma demande · ${money(product.price)}</button></div></section>`;
    document.body.append(back); document.body.style.overflow='hidden'; back.querySelector('.store-modal-close').focus();
  }
  function closeModal(){document.querySelector('.store-modal-backdrop')?.remove();document.body.style.overflow='';activeProduct=null;}
  function cartMarkup(){
    if(!cart.length)return `<div class="store-empty-cart"><h2>Votre demande est vide.</h2><p>Ajoutez un service pour préparer votre demande de devis.</p><a class="store-button" href="boutique.html">Voir les services</a></div>`;
    const subtotal=cart.reduce((sum,item)=>sum+(products.find(p=>p.id===item.id)?.price||0)*item.quantity,0);
    return `<div class="store-cart-layout"><div class="store-cart-items">${cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return '';return `<article class="store-cart-item"><img src="${p.image}" alt=""><div class="store-cart-product"><div class="store-cart-product-head"><h3>${esc(p.name)}</h3><span class="store-cart-price">${money(p.price*item.quantity)}</span></div><div class="store-cart-meta">FORMAT ${esc(item.size)} · tarif sur devis</div><div class="store-cart-controls"><button type="button" class="store-qty-btn" data-qty="${p.id}" data-size="${esc(item.size)}" data-delta="-1" aria-label="Diminuer ${esc(p.name)}, format ${esc(item.size)}">−</button><span class="store-qty-value" aria-label="Quantité : ${item.quantity}">${item.quantity}</span><button type="button" class="store-qty-btn" data-qty="${p.id}" data-size="${esc(item.size)}" data-delta="1" aria-label="Augmenter ${esc(p.name)}, format ${esc(item.size)}">+</button><button type="button" class="store-remove" data-remove="${p.id}" data-size="${esc(item.size)}">Retirer</button></div></div></article>`}).join('')}</div><aside class="store-summary"><h2>Récapitulatif de demande</h2><div class="store-summary-row"><span>Tarif estimatif</span><span>${money(subtotal)}</span></div><div class="store-summary-row"><span>Livraison</span><span>À confirmer après étude</span></div><div class="store-summary-row total"><span>Total à confirmer</span><span>${money(subtotal)}</span></div><a class="store-button" href="commande.html">Continuer ma demande</a><small>Aucun tarif ni délai n’est confirmé avant étude de la demande.</small></aside></div>`;
  }
  function renderCartPage(){const el=document.querySelector('[data-cart-content]');if(el)el.innerHTML=cartMarkup();renderCheckoutSummary();}
  function openCartDrawer(){
    document.querySelector('.store-cart-drawer')?.remove();const d=document.createElement('div');d.className='store-cart-drawer';d.innerHTML=`<aside class="store-cart-panel" role="dialog" aria-modal="true" aria-label="Votre demande"><div class="store-cart-panel-head"><h2>Votre demande (${cart.reduce((a,x)=>a+x.quantity,0)})</h2><button type="button" data-close-cart aria-label="Fermer le panier">×</button></div><div data-drawer-cart>${cartMarkup()}</div></aside>`;document.body.append(d);document.body.style.overflow='hidden';d.querySelector('[data-close-cart]').focus();
  }
  function closeCartDrawer(){document.querySelector('.store-cart-drawer')?.remove();document.body.style.overflow='';}
  function renderCheckoutSummary(){const el=document.querySelector('[data-checkout-summary]');if(!el)return;const subtotal=cart.reduce((sum,item)=>sum+(products.find(p=>p.id===item.id)?.price||0)*item.quantity,0);el.innerHTML=cart.length?`<h2>Votre demande</h2>${cart.map(item=>{const p=products.find(x=>x.id===item.id);return p?`<div class="store-summary-row"><span>${esc(p.name)} · ${esc(item.size)} × ${item.quantity}</span><span>${money(p.price*item.quantity)}</span></div>`:''}).join('')}<div class="store-summary-row"><span>Tarif estimatif</span><span>${money(subtotal)}</span></div><div class="store-summary-row"><span>Livraison</span><span>À confirmer après étude</span></div><div class="store-summary-row total"><span>Total à confirmer</span><span>${money(subtotal)}</span></div><small>Tarif, délai et faisabilité restent à confirmer par l’équipe.</small>`:`<h2>Panier vide</h2><p>Ajoutez un envoi pour préparer votre commande.</p><a class="store-button" href="boutique.html">Voir les services</a>`;const submit=document.querySelector('[data-place-order]');if(submit)submit.disabled=!cart.length;}
  function updateQuantity(id,size,delta){const item=cart.find(x=>x.id===id&&x.size===size);if(!item)return;item.quantity+=delta;if(item.quantity<=0)cart=cart.filter(x=>x!==item);saveCart();const drawer=document.querySelector('.store-cart-drawer [data-drawer-cart]');if(drawer)drawer.innerHTML=cartMarkup();}
  function renderReviews(){const list=document.querySelector('[data-review-list]');if(!list)return;const reviews=read(REVIEW_KEY,[]);const average=reviews.length?reviews.reduce((a,r)=>a+r.rating,0)/reviews.length:0;const rating=document.querySelector('[data-review-summary]');if(rating)rating.innerHTML=reviews.length?`<strong class="store-review-average">${average.toFixed(1).replace('.',',')}</strong><div><div class="store-stars" aria-label="Note moyenne ${average.toFixed(1)} sur 5">${'★'.repeat(Math.round(average))}${'☆'.repeat(5-Math.round(average))}</div><p>${reviews.length} avis · déposés depuis ce navigateur</p></div>`:`<strong class="store-review-average">—</strong><div><div class="store-stars">☆☆☆☆☆</div><p>Aucun avis pour le moment. Tu peux inaugurer la page.</p></div>`;list.innerHTML=reviews.length?reviews.slice().reverse().map(r=>`<article class="store-review-card"><div class="store-stars" aria-label="${r.rating} sur 5">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p><small>${esc(r.name)} · ${esc(r.productName)} · ${esc(r.date)}</small></article>`).join(''):`<div class="store-empty"><p>Les retours clients pourront apparaître ici après publication.</p></div>`;}
  function initPaymentCard(){
    const number=document.querySelector('#card-number'); if(!number)return;
    const holder=document.querySelector('#cardholder');
    const expiry=document.querySelector('#card-expiry');
    const cvc=document.querySelector('#card-cvc');
    const card=document.querySelector('[data-payment-card]');
    const brandPreview=document.querySelector('[data-card-brand]');
    const numberPreview=document.querySelector('[data-card-number-preview]');
    const holderPreview=document.querySelector('[data-cardholder-preview]');
    const expiryPreview=document.querySelector('[data-expiry-preview]');
    const digitsOnly=value=>value.replace(/\D/g,'');
    const brandFor=digits=>{
      if(/^4/.test(digits))return 'visa';
      if(/^(5[1-5]|2(2[2-9]|[3-6][0-9]|7([01]|20)))/.test(digits))return 'mastercard';
      return '';
    };
    const updatePreview=()=>{
      const digits=digitsOnly(number.value);
      const brand=brandFor(digits);
      if(brandPreview)brandPreview.textContent=brand==='visa'?'VISA':brand==='mastercard'?'Mastercard':'CARTE';
      if(numberPreview)numberPreview.textContent=digits.length>=4?`•••• •••• •••• ${digits.slice(-4)}`:'•••• •••• •••• ••••';
      if(holderPreview)holderPreview.textContent=(holder?.value.trim()||'NOM SUR LA CARTE').toLocaleUpperCase('fr-FR').slice(0,26);
      if(expiryPreview)expiryPreview.textContent=expiry?.value||'MM/AA';
      if(card)card.setAttribute('aria-label',`Aperçu de carte ${brand||'Visa ou Mastercard'}; titulaire ${(holder?.value.trim()||'non renseigné').slice(0,32)}; numéro masqué; expiration ${expiry?.value||'non renseignée'}. Démonstration uniquement.`);
    };
    number.addEventListener('input',()=>{
      const digits=digitsOnly(number.value).slice(0,19);
      number.value=digits.replace(/(\d{4})(?=\d)/g,'$1 ').trim();
      const brand=brandFor(digits);
      const validLength=brand==='visa'?[13,16,19].includes(digits.length):brand==='mastercard'?digits.length===16:false;
      number.setCustomValidity(digits.length>=13&&!validLength?'Saisis un numéro de test Visa ou Mastercard valide.':'');
      updatePreview();
    });
    number.addEventListener('blur',()=>{
      const digits=digitsOnly(number.value);const brand=brandFor(digits);
      if(digits.length&&!(brand==='visa'?[13,16,19].includes(digits.length):brand==='mastercard'&&digits.length===16))number.setCustomValidity('Utilise un numéro de test Visa ou Mastercard au bon format.');
    });
    number.addEventListener('focus',()=>card?.classList.remove('is-flipped'));
    holder?.addEventListener('input',updatePreview);
    expiry?.addEventListener('input',()=>{
      const digits=digitsOnly(expiry.value).slice(0,4);
      expiry.value=digits.length>2?`${digits.slice(0,2)}/${digits.slice(2)}`:digits;
      let error='';
      if(digits.length===4){const month=Number(digits.slice(0,2));const year=2000+Number(digits.slice(2));const now=new Date();if(month<1||month>12)error='Le mois doit être compris entre 01 et 12.';else if(year<now.getFullYear()||(year===now.getFullYear()&&month<now.getMonth()+1))error='Cette carte est expirée.';}
      expiry.setCustomValidity(error);updatePreview();
    });
    cvc?.addEventListener('focus',()=>card?.classList.add('is-flipped'));
    cvc?.addEventListener('blur',()=>card?.classList.remove('is-flipped'));
    updatePreview();
  }
  function bindPageActions(){
    document.addEventListener('click',e=>{
      const menu=e.target.closest('.store-menu-toggle');if(menu){const nav=document.querySelector('#store-nav-links');const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav?.classList.toggle('is-open',!open);return;}
      const productButton=e.target.closest('[data-product]');if(productButton){openModal(productButton.dataset.product);return;}
      if(e.target.closest('[data-open-cart]')){e.preventDefault();openCartDrawer();return;}
      if(e.target.closest('[data-close-cart]')||e.target.classList.contains('store-cart-drawer')){closeCartDrawer();return;}
      const size=e.target.closest('[data-size]');if(size){selectedSize=size.dataset.size;document.querySelectorAll('.store-size-option').forEach(b=>b.setAttribute('aria-pressed',String(b===size)));const err=document.querySelector('[data-size-error]');if(err)err.textContent='';return;}
      const add=e.target.closest('[data-add-item]');if(add){if(!selectedSize){const err=document.querySelector('[data-size-error]');if(err)err.textContent='Sélectionne un format pour continuer.';return;}addItem(add.dataset.addItem,selectedSize);return;}
      if(e.target.closest('[data-size-guide]')){closeModal();location.href='boutique.html#guide-tailles';return;}
      if(e.target.closest('.store-modal-close')||e.target.classList.contains('store-modal-backdrop')){closeModal();return;}
      const filter=e.target.closest('[data-filter]');if(filter){activeFilter=filter.dataset.filter;renderShop();return;}
      const qty=e.target.closest('[data-qty]');if(qty){updateQuantity(qty.dataset.qty,qty.dataset.size,Number(qty.dataset.delta));return;}
      const remove=e.target.closest('[data-remove]');if(remove){cart=cart.filter(x=>!(x.id===remove.dataset.remove&&x.size===remove.dataset.size));saveCart();const drawer=document.querySelector('.store-cart-drawer [data-drawer-cart]');if(drawer)drawer.innerHTML=cartMarkup();return;}
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeCartDrawer();}});
    document.querySelector('[data-product-search]')?.addEventListener('input',renderShop);
    document.querySelector('[data-product-sort]')?.addEventListener('change',renderShop);
    document.querySelector('[data-review-form]')?.addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;const data=new FormData(form);const rating=Number(data.get('rating'));if(!rating){document.querySelector('[data-rating-error]').textContent='Choisis une note avant de publier.';return;}const selected=products.find(p=>p.id===data.get('product'));const reviews=read(REVIEW_KEY,[]);reviews.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),rating,title:data.get('title').trim(),body:data.get('body').trim(),name:data.get('name').trim(),productName:selected?.name||'Fower Express Shipping',date:new Intl.DateTimeFormat('fr-FR',{dateStyle:'long'}).format(new Date())});write(REVIEW_KEY,reviews);form.reset();document.querySelector('[data-rating-error]').textContent='';renderReviews();toast('Merci, ton avis est enregistré sur cet appareil.');});
    document.querySelector('[data-order-form]')?.addEventListener('submit',e=>{e.preventDefault();if(!cart.length)return;const form=e.currentTarget;if(!form.reportValidity())return;const firstName=form.querySelector('#first-name').value.trim();const subtotal=cart.reduce((sum,item)=>sum+(products.find(p=>p.id===item.id)?.price||0)*item.quantity,0);const order={reference:`FEX-${Date.now().toString().slice(-8)}`,subtotal};form.querySelectorAll('#cardholder,#card-number,#card-expiry,#card-cvc').forEach(input=>{input.value='';input.setCustomValidity('');});cart=[];saveCart();document.querySelector('[data-order-form-wrap]').hidden=true;const success=document.querySelector('[data-order-success]');success.hidden=false;success.innerHTML=`<h2>Merci, ${esc(firstName)}.</h2><p>Ta demande de devis <strong>${esc(order.reference)}</strong> reste une démonstration locale : elle n’a pas été envoyée à Fower Express Shipping. Aucun paiement n’a été demandé.</p><p>Aucun tarif ni délai n’est confirmé par cette maquette. Contacte l’équipe pour transmettre réellement les informations d’expédition et obtenir une proposition.</p><p class="store-order-reference">RÉFÉRENCE DÉMO · ${esc(order.reference)}</p><a class="store-button" href="boutique.html">Retour aux services</a>`;success.focus();});
  }
  function initSizeCarousel(){
    const carousel=document.querySelector('[data-size-carousel]');if(!carousel)return;
    const slides=[...carousel.querySelectorAll('[data-size-slide]')];
    const dots=[...carousel.querySelectorAll('[data-size-dot]')];
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current=0,timer=null;
    const paint=()=>{slides.forEach((slide,i)=>{slide.classList.toggle('is-active',i===current);slide.setAttribute('aria-hidden',String(i!==current));});dots.forEach((dot,i)=>dot.setAttribute('aria-current',String(i===current)));};
    const goTo=i=>{current=(i+slides.length)%slides.length;paint();};
    carousel.querySelector('[data-size-prev]')?.addEventListener('click',()=>goTo(current-1));
    carousel.querySelector('[data-size-next]')?.addEventListener('click',()=>goTo(current+1));
    dots.forEach(dot=>dot.addEventListener('click',()=>goTo(Number(dot.dataset.sizeDot))));
    if(!reduceMotion){timer=setInterval(()=>{if(!carousel.matches(':hover,:focus-within')&&!document.hidden)goTo(current+1);},6500);}
    carousel.addEventListener('mouseenter',()=>{if(timer)clearInterval(timer);});
    carousel.addEventListener('mouseleave',()=>{if(!reduceMotion)timer=setInterval(()=>{if(!document.hidden)goTo(current+1);},6500);});
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer){clearInterval(timer);timer=null;}else if(!document.hidden&&!reduceMotion&&!timer)timer=setInterval(()=>goTo(current+1),6500);});
  }
  function initShopSlider(){
    const slider=document.querySelector('[data-shop-slider]'); if(!slider)return;
    const slides=[...slider.querySelectorAll('[data-shop-slide]')];
    const dots=[...slider.querySelectorAll('[data-shop-dot]')];
    const counter=slider.querySelector('[data-shop-counter]');
    const progress=slider.querySelector('[data-shop-progress]');
    const toggle=slider.querySelector('[data-shop-toggle]');
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current=0, timer=null, hovered=false, focused=false;
    let pausedByUser=reduceMotion;
    const paint=()=>{
      slides.forEach((slide,i)=>{slide.classList.toggle('is-active',i===current);slide.setAttribute('aria-hidden',String(i!==current));});
      dots.forEach((dot,i)=>dot.setAttribute('aria-current',String(i===current)));
      if(counter)counter.textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
    };
    const stop=()=>{clearInterval(timer);timer=null;slider.classList.remove('is-playing');if(toggle){toggle.setAttribute('aria-pressed','false');toggle.setAttribute('aria-label','Lancer le carrousel');toggle.textContent='▶';}};
    const start=()=>{
      stop();
      if(pausedByUser||hovered||focused||document.hidden)return;
      slider.classList.add('is-playing');
      if(toggle){toggle.setAttribute('aria-pressed','true');toggle.setAttribute('aria-label','Mettre le carrousel en pause');toggle.textContent='Ⅱ';}
      timer=setInterval(()=>{current=(current+1)%slides.length;paint();},6000);
    };
    const goTo=index=>{current=(index+slides.length)%slides.length;paint();start();};
    slider.querySelector('[data-shop-prev]')?.addEventListener('click',()=>goTo(current-1));
    slider.querySelector('[data-shop-next]')?.addEventListener('click',()=>goTo(current+1));
    dots.forEach(dot=>dot.addEventListener('click',()=>goTo(Number(dot.dataset.shopDot))));
    toggle?.addEventListener('click',()=>{
      pausedByUser=!pausedByUser;
      if(toggle){toggle.setAttribute('aria-pressed',String(!pausedByUser));toggle.setAttribute('aria-label',pausedByUser?'Lancer le carrousel':'Mettre le carrousel en pause');toggle.textContent=pausedByUser?'▶':'Ⅱ';}
      start();
    });
    slider.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hovered=true;stop();}});
    slider.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'){hovered=false;start();}});
    slider.addEventListener('focusin',()=>{focused=true;stop();});
    slider.addEventListener('focusout',()=>requestAnimationFrame(()=>{focused=slider.contains(document.activeElement);start();}));
    document.addEventListener('visibilitychange',start);
    if(reduceMotion){toggle?.setAttribute('aria-pressed','false');toggle?.setAttribute('aria-label','Lancer le carrousel');if(toggle)toggle.textContent='▶';}
    paint();start();
  }
  function patchImmersiveHome(){
    renderHomeCards();
    const head=document.querySelector('.dock');if(head&&!head.querySelector('[data-bag-count]')){const a=document.createElement('a');a.href='panier.html';a.className='dock-link mono store-dock-bag';a.innerHTML='PANIER <span class="store-bag-count" data-bag-count>0</span>';const cta=head.querySelector('.dock-cta');head.insertBefore(a,cta||null);}
  }
  updateBadges();renderShop();renderCartPage();renderReviews();patchImmersiveHome();bindPageActions();initPaymentCard();initShopSlider();initSizeCarousel();
})();
