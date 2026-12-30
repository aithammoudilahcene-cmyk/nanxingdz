/* ============================================================
   www.nanxingdz.com — Application Interactive 4 Langues (FR/ⵜⵎⵣ/AR/EN)
   Carrousels + Lightbox + Menu 3 niveaux + Comparateur + PPI + WhatsApp + Sheets
   ============================================================ */

/* Injection automatique de la langue Tamazight (ⵜⵎⵣ) sans modifier data.js */
if (typeof I18N !== 'undefined' && !I18N.tmz) {
  I18N.tmz = Object.assign({}, I18N.fr, {
    ticker: [
      'SISC | Nanxing ⴷⵣⴰⵢⵔ — ⵜⵉⵎⴰⵛⵉⵏⵉⵏ ⵏ ⵜⵎⴳⵓⵔⵉ ⵏ ⵓⵙⴻⵍⵍⴻⴽ',
      'ⵜⴰⴼⴰⵜⵓⵔⵜ ⴱⵔⵓⴼⵓⵔⵎⴰ PPI 2027 ⵙ ⵓⵙⵓⵜⴻⵔ',
      'ⴰⵙⴻⵔⵙ, ⴰⵙⵉⵍⴻⵖ ⴷ ⵜⵉⴼⴻⵔⴽⵉⵏ ⵏ ⵓⴱⴻⴷⴷⴻⵍ ⴷⴻⴳ ⴷⵣⴰⵢⵔ'
    ],
    brandSub: 'ⴰⴳⴳⵓⵔ ⵓⵏⵚⵉⴱ ⴷⵣⴰⵢⵔ · SISC',
    btnPpiShort: 'ⴱⵔⵓⴼⵓⵔⵎⴰ / PPI',
    btnPpiFull: 'ⵙⵓⵜⴻⵔ ⵜⴰⴼⴰⵜⵓⵔⵜ ⴱⵔⵓⴼⵓⵔⵎⴰ (PPI 2027)',
    navHome: 'ⴰⵙⵏⵓⴱⴳ',
    navCatalog: 'ⴰⵎⵓⵖ',
    navSolutions: 'ⵉⴼⵔⴰⵏ',
    navService: 'ⵜⴰⵏⴰⴼⵓⵜ SAV',
    navCompany: 'ⵜⴰⴽⴻⴱⴱⴰⵏⵉⵜ',
    navContact: 'ⴰⵏⴻⵔⵎⴻⵙ',
    searchPlaceholder: 'ⵏⴰⴷⵉ ⵜⴰⵎⴰⵛⵉⵏⵜ...',
    productsHdr: 'ⵜⴰⴳⴳⴰⵢⵉⵏ ⵏ ⵜⵎⴰⵛⵉⵏⵉⵏ',
    sidePpiTitle: 'ⴰⵙⵓⵜⴻⵔ ⵏ ⴱⵔⵓⴼⵓⵔⵎⴰ PPI 2027',
    sidePpiDesc: 'ⴰⵡⵉ ⵜⴰⴼⴰⵜⵓⵔⵜ ⴱⵔⵓⴼⵓⵔⵎⴰ ⵜⵓⵏⵚⵉⴱⵜ ⵉ ⵓⵙⴻⵏⴼⴰⵔ-ⵉⴽ ⴷⴻⴳ ⴷⵣⴰⵢⵔ.',
    featuredTitle: 'ⵜⵉⵎⴰⵛⵉⵏⵉⵏ ⵜⵉⴳⴻⵊⴷⴰⵏⵉⵏ Nanxing',
    allModels: 'ⴰⴽⴽ ⵜⵉⵎⴰⵛⵉⵏⵉⵏ',
    modelsFound: 'ⵜⵉⵎⴰⵛⵉⵏⵉⵏ',
    btnViewDetails: 'ⵡⴰⵍⵉ ⵉⴼⴰⵜⵓⵙⴻⵏ',
    btnExplore: 'ⵡⴰⵍⵉ ⴰⵎⵓⵖ',
    btnWhatsapp: 'WhatsApp ⵓⵙⵔⵉⴷ',
    btnDownloadPdf: 'ⵜⴰⴼⴻⵔⴽⵉⵜ PDF',
    btnCompare: 'ⵙⵏⴻⵎⵣⴰⵢ',
    btnCompared: '✓ ⵢⴻⵜⵜⵡⴰⴼⵔⴻⵏ',
    btnBack: '← ⵓⵖⴰⵍ ⵖⴻⵔ ⵓⵎⵓⵖ',
    ppiTitle: 'ⴰⴽⴰⵔⴰⵎ ⵏ ⵓⵙⴻⴽⵛⴻⵎ PPI 2027 & ⵜⴰⴼⴰⵜⵓⵔⵜ ⴱⵔⵓⴼⵓⵔⵎⴰ',
    ppiSub: 'ⴰⵡⵉ ⵜⴰⴼⴰⵜⵓⵔⵜ ⴱⵔⵓⴼⵓⵔⵎⴰ ⵜⵓⵏⵚⵉⴱⵜ ⵙⵔⵉⴷ ⵙ ⵉⵎⴰⵢⵍ ⵏⴻⵖ WhatsApp.',
    noPriceNotice: 'ⵓⵍⴰⵛ ⵙⵙⵓⵎⴰ ⴷⴻⴳ ⵓⵙⵎⴻⵍ : ⴰⴽⴽ ⵉⵙⵓⵜⴰⵔ ⵙ ⵜⴼⴰⵜⵓⵔⵜ ⴱⵔⵓⴼⵓⵔⵎⴰ ⵜⵓⵏⵚⵉⴱⵜ.',
    familiesTitle: 'ⵜⴰⴳⴳⴰⵢⵉⵏ ⵜⵓⵏⵚⵉⴱⵉⵏ Nanxing',
    highlightsHdr: 'ⵉⴼⴻⵔⴷⵉⵙⴻⵏ ⵉⵜⵉⴽⵏⵉⵢⴻⵏ',
    specsHdr: 'ⵉⵙⴻⴼⴽⴰ ⵉⵜⵉⴽⵏⵉⵢⴻⵏ',
    modalPpiTitle: 'ⴰⵙⵓⵜⴻⵔ ⵏ ⵜⴼⴰⵜⵓⵔⵜ ⴱⵔⵓⴼⵓⵔⵎⴰ / PPI 2027',
    pdfGateTitle: 'ⴰⵡⵉ ⵜⴰⴼⴻⵔⴽⵉⵜ ⵜⴰⵜⵉⴽⵏⵉⵜ PDF',
    pdfSubmitBtn: 'ⴰⵣⴻⵏ ⴷ ⴰⵡⵉ PDF',
    sendDirectMail: 'ⴰⵣⴻⵏ ⵙ ⵉⵎⴰⵢⵍ (Google Sheets)',
    sendWa: 'ⴰⵣⴻⵏ ⵙⵔⵉⴷ ⵖⴻⵔ WhatsApp',
    footerQuick: 'ⴰⵙⵉⵜⴻⵏ ⵙ ⵜⵖⴰⵡⵍⴰ',
    footerContact: 'ⵉⵙⴻⴼⴽⴰ ⵏ ⵓⵏⴻⵔⵎⴻⵙ'
  });
}

const state = {
  lang: 'fr',
  page: 'home',
  machineId: null,
  catL1: null,
  catL2: null,
  catL3: null,
  search: '',
  genFilter: 'all',
  viewMode: 'cards',
  compare: [],
  openL1: { sizing: true, 'edge-bander': false, drilling: false },
  openL2: {},
  timers: [],
  mgIndex: 0,
  mgAuto: true,
  mgTimer: null
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.fr[key] || key;
}
function L(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[state.lang] || obj.fr || obj.en || '';
}
function clearAllTimers() {
  state.timers.forEach(id => clearInterval(id));
  state.timers = [];
  if (state.mgTimer) { clearInterval(state.mgTimer); state.mgTimer = null; }
}
function esc(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function fmtVal(valObj) {
  const s = L(valObj);
  const safe = esc(s);
  if (state.lang === 'ar' && !/[\u0600-\u06FF]/.test(s)) {
    return `<span class="ltr-val" dir="ltr">${safe}</span>`;
  }
  return safe;
}

/* ---- Count helpers for sidebar ---- */
function countFor(l1, l2, l3) {
  return MACHINES.filter(m => {
    if (l1 && m.catL1 !== l1) return false;
    if (l2 && m.catL2 !== l2) return false;
    if (l3 && m.catL3 !== l3) return false;
    return true;
  }).length;
}

/* ---- Language Switcher (FR / ⵜⵎⵣ / AR RTL / EN) ---- */
function setLang(lang) {
  state.lang = lang;
  document.documentElement.lang = (lang === 'tmz') ? 'zgh' : lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  renderAll();
}

/* ---- Navigation ---- */
function goPage(page, opts = {}) {
  state.page = page;
  if (opts.machineId !== undefined) {
    state.machineId = opts.machineId;
    state.mgIndex = 0;
    state.mgAuto = true;
  }
  if (opts.catL1 !== undefined) state.catL1 = opts.catL1;
  if (opts.catL2 !== undefined) state.catL2 = opts.catL2;
  if (opts.catL3 !== undefined) state.catL3 = opts.catL3;
  if (opts.resetCat) { state.catL1 = null; state.catL2 = null; state.catL3 = null; }
  closeMobileMenu();
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  document.getElementById('sidebar').classList.toggle('mobile-open');
}
function closeMobileMenu() {
  const sb = document.getElementById('sidebar');
  if (sb) sb.classList.remove('mobile-open');
}

/* ---- Reusable Auto-Sliding Carousel Initializer ---- */
function initCarousel(rootId, intervalMs = 5000) {
  const root = document.getElementById(rootId);
  if (!root) return;
  const track = root.querySelector('.carousel-track');
  const slides = root.querySelectorAll('.carousel-slide');
  const dots = root.querySelectorAll('.car-dot');
  const prevBtn = root.querySelector('.car-prev');
  const nextBtn = root.querySelector('.car-next');
  if (!track || slides.length <= 1) return;

  let idx = 0;
  let paused = false;

  function go(n) {
    idx = (n + slides.length) % slides.length;
    const isRtl = document.documentElement.dir === 'rtl';
    track.style.transform = `translateX(${isRtl ? idx * 100 : -idx * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  if (prevBtn) prevBtn.addEventListener('click', () => go(idx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => go(idx + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

  root.addEventListener('mouseenter', () => { paused = true; });
  root.addEventListener('mouseleave', () => { paused = false; });

  let startX = 0;
  root.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) {
      const isRtl = document.documentElement.dir === 'rtl';
      if ((dx < 0 && !isRtl) || (dx > 0 && isRtl)) go(idx + 1);
      else go(idx - 1);
    }
  }, { passive: true });

  go(0);
  const tid = setInterval(() => { if (!paused) go(idx + 1); }, intervalMs);
  state.timers.push(tid);
}

/* ---- Home Horizontal Auto-Scrolling Machines Strip ---- */
function initFeaturedStrip() {
  const vp = document.getElementById('featuredStripViewport');
  if (!vp) return;
  let paused = false;
  vp.addEventListener('mouseenter', () => { paused = true; });
  vp.addEventListener('mouseleave', () => { paused = false; });

  const tid = setInterval(() => {
    if (paused) return;
    const isRtl = document.documentElement.dir === 'rtl';
    const step = 260;
    if (!isRtl) {
      if (vp.scrollLeft + vp.clientWidth >= vp.scrollWidth - 8) {
        vp.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        vp.scrollBy({ left: step, behavior: 'smooth' });
      }
    } else {
      if (Math.abs(vp.scrollLeft) + vp.clientWidth >= vp.scrollWidth - 8) {
        vp.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        vp.scrollBy({ left: -step, behavior: 'smooth' });
      }
    }
  }, 3200);
  state.timers.push(tid);
}

function scrollStrip(dir) {
  const vp = document.getElementById('featuredStripViewport');
  if (!vp) return;
  const isRtl = document.documentElement.dir === 'rtl';
  const delta = (isRtl ? -dir : dir) * 270;
  vp.scrollBy({ left: delta, behavior: 'smooth' });
}

/* ---- Render Ticker & Header ---- */
function renderHeader() {
  const ticks = t('ticker');
  const doubled = ticks.concat(ticks);
  document.getElementById('tickerTrack').innerHTML = doubled
    .map(txt => `<span class="ticker-item"><span class="ticker-dot"></span>${esc(txt)}</span>`)
    .join('');

  document.getElementById('brandSub').textContent = t('brandSub');
  document.getElementById('btnPpiHeader').textContent = t('btnPpiShort');

  const navItems = [
    ['home', t('navHome')],
    ['catalog', t('navCatalog')],
    ['solutions', t('navSolutions')],
    ['service', t('navService')],
    ['company', t('navCompany')],
    ['contact', t('navContact')]
  ];
  document.getElementById('topNav').innerHTML = navItems
    .map(([id, lbl]) => `<button class="${state.page === id || (id === 'catalog' && state.page === 'machine') ? 'active' : ''}" onclick="goPage('${id}', {resetCat: ${id === 'catalog'}})">${esc(lbl)}</button>`)
    .join('');

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
}

/* ---- Render Official 3-Level Sidebar ---- */
function renderSidebar() {
  const sb = document.getElementById('sidebar');
  const treeHtml = TAXONOMY.map(l1 => {
    const c1 = countFor(l1.id, null, null);
    const isL1Active = state.page === 'catalog' && state.catL1 === l1.id && !state.catL2;
    const isOpen = !!state.openL1[l1.id];
    const hasKids = l1.children && l1.children.length > 0;

    const l2Html = (l1.children || []).map(l2 => {
      const c2 = countFor(l1.id, l2.id, null);
      const isL2Active = state.page === 'catalog' && state.catL2 === l2.id && !state.catL3;
      const isL2Open = !!state.openL2[l2.id];
      const hasL3 = l2.children && l2.children.length > 0;

      const l3Html = (l2.children || []).map(l3 => {
        const c3 = countFor(l1.id, l2.id, l3.id);
        const isL3Active = state.page === 'catalog' && state.catL3 === l3.id;
        return `<button class="tree-l3-btn ${isL3Active ? 'active' : ''}" onclick="selectCategory('${l1.id}','${l2.id}','${l3.id}')">
          <span>${esc(L(l3.label))}</span>
          <span class="tree-count">${c3}</span>
        </button>`;
      }).join('');

      return `<div>
        <button class="tree-l2-btn ${isL2Active ? 'active' : ''}" onclick="toggleL2('${l1.id}','${l2.id}', ${hasL3})">
          <span>${esc(L(l2.label))}</span>
          <span>${hasL3 ? (isL2Open ? '−' : '+') : `<span class="tree-count">${c2}</span>`}</span>
        </button>
        ${hasL3 ? `<div class="tree-l3-wrap ${isL2Open ? 'open' : ''}">${l3Html}</div>` : ''}
      </div>`;
    }).join('');

    return `<div class="tree-l1-item">
      <button class="tree-l1-btn ${isL1Active ? 'active' : ''}" onclick="toggleL1('${l1.id}', ${hasKids})">
        <span>${esc(L(l1.label))}</span>
        <span style="display:inline-flex;align-items:center;gap:5px;">
          <span class="tree-count">${c1}</span>
          ${hasKids ? `<span>${isOpen ? '−' : '+'}</span>` : ''}
        </span>
      </button>
      ${hasKids ? `<div class="tree-l2-wrap ${isOpen ? 'open' : ''}">${l2Html}</div>` : ''}
    </div>`;
  }).join('');

  sb.innerHTML = `
    <div class="sidebar-search">
      <input type="text" id="globalSearchInput" value="${esc(state.search)}" placeholder="${esc(t('searchPlaceholder'))}" oninput="onSearchInput(this.value)">
      <span class="s-ico">🔍</span>
    </div>

    <div class="side-section-hdr ${state.page === 'catalog' && !state.catL1 ? 'active' : ''}" onclick="goPage('catalog', {resetCat: true})">
      <span>${esc(t('productsHdr'))}</span>
      <span>${MACHINES.length}</span>
    </div>

    <div class="tree-root">${treeHtml}</div>

    <div class="side-links">
      <button class="side-link-btn ${state.page === 'solutions' ? 'active' : ''}" onclick="goPage('solutions')"><span>⚙️ ${esc(t('navSolutions'))}</span><span>›</span></button>
      <button class="side-link-btn ${state.page === 'service' ? 'active' : ''}" onclick="goPage('service')"><span>🛠️ ${esc(t('navService'))}</span><span>›</span></button>
      <button class="side-link-btn ${state.page === 'company' ? 'active' : ''}" onclick="goPage('company')"><span>🏭 ${esc(t('navCompany'))}</span><span>›</span></button>
      <button class="side-link-btn ${state.page === 'contact' ? 'active' : ''}" onclick="goPage('contact')"><span>📩 ${esc(t('navContact'))}</span><span>›</span></button>
    </div>

    <div class="side-ppi-card">
      <h4>${esc(t('sidePpiTitle'))}</h4>
      <p>${esc(t('sidePpiDesc'))}</p>
      <button class="btn btn-sm" onclick="openPpiModal('')">${esc(t('btnPpiShort'))}</button>
    </div>
  `;
}

function toggleL1(l1Id, hasKids) {
  if (hasKids) state.openL1[l1Id] = !state.openL1[l1Id];
  state.page = 'catalog';
  state.catL1 = l1Id; state.catL2 = null; state.catL3 = null;
  renderAll();
}
function toggleL2(l1Id, l2Id, hasL3) {
  if (hasL3) state.openL2[l2Id] = !state.openL2[l2Id];
  state.page = 'catalog';
  state.catL1 = l1Id; state.catL2 = l2Id; state.catL3 = null;
  renderAll();
}
function selectCategory(l1Id, l2Id, l3Id) {
  state.page = 'catalog';
  state.catL1 = l1Id; state.catL2 = l2Id; state.catL3 = l3Id;
  closeMobileMenu();
  renderAll();
}
function onSearchInput(val) {
  state.search = val;
  if (state.page !== 'catalog' && val.trim().length > 0) {
    state.page = 'catalog';
  }
  renderMain();
}

/* ---- Build Reusable Banner Carousel HTML ---- */
function buildBannerCarouselHtml(id, slides) {
  const slidesHtml = slides.map(s => `
    <div class="carousel-slide">
      <div class="banner-slide ${s.contain ? 'contain-img' : ''}">
        <img src="${s.img}" alt="${esc(L(s.title))}">
        <div class="banner-overlay">
          <h3>${esc(L(s.title))}</h3>
          <p>${esc(L(s.desc))}</p>
        </div>
      </div>
    </div>
  `).join('');
  const dotsHtml = slides.map((_, i) => `<button class="car-dot ${i===0?'active':''}" aria-label="Slide ${i+1}"></button>`).join('');
  return `
    <div class="carousel banner-carousel" id="${id}">
      <div class="carousel-viewport"><div class="carousel-track">${slidesHtml}</div></div>
      ${slides.length > 1 ? `<button class="car-btn car-prev" aria-label="Prev">‹</button><button class="car-btn car-next" aria-label="Next">›</button><div class="car-dots">${dotsHtml}</div>` : ''}
    </div>
  `;
}

/* ---- Render HOME Page ---- */
function renderHome() {
  const heroSlidesHtml = HERO_SLIDES.map(s => `
    <div class="carousel-slide">
      <div class="hero-slide-inner">
        <div class="hero-slide-text">
          <span class="hero-eyebrow">${esc(L(s.badge))}</span>
          <h2>${esc(L(s.title))}</h2>
          <p>${esc(L(s.desc))}</p>
          <div class="hero-actions">
            <button class="btn btn-ppi" onclick="openPpiModal('${esc(s.modelRef)}')">📄 ${esc(t('btnPpiFull'))}</button>
            ${s.machineId
              ? `<button class="btn btn-outline" onclick="goPage('machine', {machineId:'${s.machineId}'})">${esc(t('btnViewDetails'))}</button>`
              : `<button class="btn btn-outline" onclick="goPage('catalog', {resetCat:true})">${esc(t('btnExplore'))}</button>`
            }
          </div>
        </div>
        <div class="hero-slide-media ${s.cover ? 'cover-mode' : ''}">
          <img src="${s.img}" alt="${esc(s.modelRef)}">
          <span class="slide-model-badge">${esc(s.modelRef)}</span>
        </div>
      </div>
    </div>
  `).join('');

  const heroDots = HERO_SLIDES.map((_, i) => `<button class="car-dot ${i===0?'active':''}" aria-label="Slide ${i+1}"></button>`).join('');

  const stripCards = MACHINES.map(m => `
    <div class="strip-card" onclick="goPage('machine', {machineId:'${m.id}'})">
      <div class="strip-card-img">
        <img src="${m.images[0].src}" alt="${esc(m.code)}" loading="lazy">
        <span class="photo-count-pill">📷 ${m.images.length} ${m.images.length > 1 ? t('photosLabel') : t('photoLabel')}</span>
      </div>
      <div class="strip-card-body">
        <div class="strip-card-cat">${esc(L(m.catLabel))}</div>
        <div class="strip-card-code">${esc(m.code)}</div>
        <div class="strip-card-sub">${esc(L(m.subtitle))}</div>
      </div>
    </div>
  `).join('');

  const famTiles = TAXONOMY.map(f => {
    const cnt = countFor(f.id, null, null);
    const isCover = f.banner.includes('/banners/');
    return `
      <div class="fam-tile" onclick="toggleL1('${f.id}', true)">
        <div class="fam-tile-img ${isCover ? 'cover' : ''}">
          <img src="${f.banner}" alt="${esc(L(f.label))}" loading="lazy">
        </div>
        <div class="fam-tile-body">
          <div>
            <h3>${esc(L(f.label))}</h3>
            <p>${esc(L(f.desc))}</p>
          </div>
          <div class="fam-tile-foot">
            <span>${cnt > 0 ? cnt + ' ' + t('modelsFound') : t('btnPpiShort')}</span>
            <span>→</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="carousel" id="homeHeroCarousel">
      <div class="carousel-viewport"><div class="carousel-track">${heroSlidesHtml}</div></div>
      <button class="car-btn car-prev" aria-label="Prev">‹</button>
      <button class="car-btn car-next" aria-label="Next">›</button>
      <div class="car-dots">${heroDots}</div>
    </div>

    <section class="strip-section">
      <div class="section-hdr">
        <h2>${esc(t('featuredTitle'))}</h2>
        <div class="strip-controls">
          <button class="strip-arrow" onclick="scrollStrip(-1)" aria-label="Left">‹</button>
          <button class="strip-arrow" onclick="scrollStrip(1)" aria-label="Right">›</button>
          <button class="btn btn-blue btn-sm" onclick="goPage('catalog', {resetCat:true})">${esc(t('allModels'))} (${MACHINES.length})</button>
        </div>
      </div>
      <div class="machine-strip-viewport" id="featuredStripViewport">
        <div class="machine-strip-track">${stripCards}</div>
      </div>
    </section>

    <section class="ppi-banner">
      <div class="section-hdr" style="margin-bottom:6px;">
        <h2>${esc(t('ppiTitle'))}</h2>
        <button class="btn btn-ppi" onclick="openPpiModal('')">📄 ${esc(t('btnPpiFull'))}</button>
      </div>
      <p style="font-size:13.5px;color:#68717B;">${esc(t('ppiSub'))}</p>
      <div class="ppi-grid">
        <div class="ppi-step">
          <span class="ppi-num">1</span>
          <h4>${esc(t('ppiStep1T'))}</h4>
          <p>${esc(t('ppiStep1D'))}</p>
        </div>
        <div class="ppi-step">
          <span class="ppi-num">2</span>
          <h4>${esc(t('ppiStep2T'))}</h4>
          <p>${esc(t('ppiStep2D'))}</p>
        </div>
        <div class="ppi-step">
          <span class="ppi-num">3</span>
          <h4>${esc(t('ppiStep3T'))}</h4>
          <p>${esc(t('ppiStep3D'))}</p>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;font-size:12.5px;color:#272D34;">
        <strong>🔒 ${esc(t('noPriceNotice'))}</strong>
        <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent('Bonjour, je souhaite demander une Facture Proforma (PPI 2027) pour des machines Nanxing (via www.nanxingdz.com).')}">💬 ${esc(t('btnWhatsapp'))} : ${SITE_CONFIG.whatsappDisplay}</a>
      </div>
    </section>

    <div class="section-hdr">
      <h2>${esc(t('familiesTitle'))}</h2>
    </div>
    <div class="fam-grid">${famTiles}</div>
  `;
}

/* ---- Render CATALOG Page ---- */
function getFilteredMachines() {
  const q = state.search.trim().toLowerCase();
  return MACHINES.filter(m => {
    if (state.catL1 && m.catL1 !== state.catL1) return false;
    if (state.catL2 && m.catL2 !== state.catL2) return false;
    if (state.catL3 && m.catL3 !== state.catL3) return false;
    if (state.genFilter === '2026' && !m.in2026) return false;
    if (q) {
      const hay = [m.code, m.prevCode, L(m.catLabel), L(m.subtitle), L(m.summary)].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderCatalog() {
  const list = getFilteredMachines();
  const bannerMachines = (list.length > 0 ? list : MACHINES).slice(0, 6);
  const catBannerSlides = bannerMachines.map(m => ({
    img: m.images[0].src,
    contain: true,
    title: { fr: `NANXING ${m.code}`, ar: `NANXING ${m.code}`, en: `NANXING ${m.code}`, tmz: `NANXING ${m.code}` },
    desc: m.subtitle
  }));

  const cardsHtml = list.length === 0
    ? `<div class="info-page-card" style="text-align:center;padding:34px;">
         <p style="margin-bottom:14px;color:#68717B;">${esc(t('noResults'))}</p>
         <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
           <button class="btn btn-blue" onclick="goPage('catalog', {resetCat:true})">${esc(t('resetFilters'))}</button>
           <button class="btn btn-ppi" onclick="openPpiModal('')">📄 ${esc(t('btnPpiFull'))}</button>
         </div>
       </div>`
    : `<div class="machines-grid ${state.viewMode === 'list' ? 'list-view' : ''}">
        ${list.map(m => {
          const isCmp = state.compare.includes(m.id);
          return `
            <article class="m-card">
              <div class="m-card-media" onclick="goPage('machine', {machineId:'${m.id}'})">
                ${m.in2026 ? `<span class="badge-2026">${esc(t('cat2026Badge'))}</span>` : ''}
                <span class="photo-count-pill">📷 ${m.images.length}</span>
                <img src="${m.images[0].src}" alt="Nanxing ${esc(m.code)}" loading="lazy">
              </div>
              <div class="m-card-body">
                <div class="m-card-cat">${esc(L(m.catLabel))}</div>
                <h3 class="m-card-title" onclick="goPage('machine', {machineId:'${m.id}'})">NANXING ${esc(m.code)}</h3>
                ${m.prevCode ? `<div class="m-prev">${esc(t('prevCodeLabel'))} <strong>${esc(m.prevCode)}</strong></div>` : ''}
                <p class="m-sub">${esc(L(m.subtitle))}</p>
                <div class="m-metrics">
                  ${m.keyMetrics.map(km => `<div class="m-metric-row"><span>${esc(L(km.k))}</span><span>${fmtVal(km.v)}</span></div>`).join('')}
                </div>
                <div class="m-card-actions">
                  <button class="btn btn-blue" onclick="goPage('machine', {machineId:'${m.id}'})">${esc(t('btnViewDetails'))}</button>
                  <button class="btn btn-ppi" onclick="openPpiModal('${esc(m.code)}')">PPI</button>
                  <button class="btn btn-outline cmp-btn ${isCmp ? 'selected' : ''}" onclick="toggleCompare('${m.id}')">${isCmp ? esc(t('btnCompared')) : '+ ' + esc(t('btnCompare'))}</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>`;

  return `
    ${buildBannerCarouselHtml('catalogBannerCarousel', catBannerSlides)}

    <div class="catalog-toolbar">
      <div class="toolbar-left">
        <strong>${list.length} ${esc(t('modelsFound'))}</strong>
        <select class="filter-select" onchange="state.genFilter=this.value; renderMain();">
          <option value="all" ${state.genFilter==='all'?'selected':''}>${esc(t('filterGenAll'))}</option>
          <option value="2026" ${state.genFilter==='2026'?'selected':''}>${esc(t('filterGen2026'))}</option>
        </select>
        ${(state.catL1 || state.search) ? `<button class="btn btn-outline btn-sm" onclick="state.search=''; goPage('catalog', {resetCat:true})">${esc(t('resetFilters'))}</button>` : ''}
      </div>
      <div class="toolbar-right">
        <div class="view-toggle">
          <button class="${state.viewMode==='cards'?'active':''}" onclick="state.viewMode='cards'; renderMain();">▦ ${esc(t('viewCards'))}</button>
          <button class="${state.viewMode==='list'?'active':''}" onclick="state.viewMode='list'; renderMain();">☰ ${esc(t('viewList'))}</button>
        </div>
      </div>
    </div>

    ${cardsHtml}
  `;
}

/* ---- Render MACHINE DETAIL Page ---- */
function renderMachineDetail() {
  const m = MACHINES.find(x => x.id === state.machineId) || MACHINES[0];
  const imgs = m.images || [];
  if (state.mgIndex >= imgs.length) state.mgIndex = 0;
  const cur = imgs[state.mgIndex];
  const isCmp = state.compare.includes(m.id);

  const thumbsHtml = imgs.map((im, i) => `
    <button class="mg-thumb ${i === state.mgIndex ? 'active' : ''}" onclick="setMgSlide(${i})" title="${esc(L(im.cap))}">
      <img src="${im.src}" alt="${esc(L(im.cap))}">
    </button>
  `).join('');

  return `
    <button class="detail-back" onclick="goPage('catalog')">${esc(t('btnBack'))}</button>

    <div class="detail-card">
      <div class="print-only-hdr">
        <img src="assets/images/brand/logo-nanxing.png" style="height:34px;" alt="Nanxing">
        <div style="text-align:center;font-size:11px;font-weight:600;color:#68717B;">www.nanxingdz.com · contact@nanxingdz.com · +1 438 816 3232</div>
        <img src="assets/images/brand/logo-sisc.png" style="height:40px;" alt="SISC">
      </div>

      <div class="detail-top">
        <div class="machine-gallery" id="machineGallery">
          <div class="mg-stage" onclick="openLightbox()">
            <span class="mg-counter" id="mgCounter">${state.mgIndex + 1} / ${imgs.length}</span>
            ${imgs.length > 1 ? `<button class="mg-auto-btn ${state.mgAuto ? 'playing' : ''}" id="mgAutoBtn" onclick="event.stopPropagation(); toggleMgAuto();">${state.mgAuto ? esc(t('autoPlayOn')) : esc(t('autoPlayOff'))}</button>` : ''}
            ${imgs.length > 1 ? `<button class="car-btn car-prev" onclick="event.stopPropagation(); stepMgSlide(-1);" aria-label="Prev">‹</button>` : ''}
            <img id="mgMainImg" src="${cur.src}" alt="${esc(L(cur.cap))}">
            ${imgs.length > 1 ? `<button class="car-btn car-next" onclick="event.stopPropagation(); stepMgSlide(1);" aria-label="Next">›</button>` : ''}
          </div>
          <div class="mg-caption">
            <span id="mgCaptionText">${esc(L(cur.cap))}</span>
            <span style="font-size:11px;color:#68717B;white-space:nowrap;">🔍 ${esc(t('zoomHint'))}</span>
          </div>
          ${imgs.length > 1 ? `<div class="mg-thumbs" id="mgThumbs">${thumbsHtml}</div>` : ''}
        </div>

        <div class="detail-info">
          <div class="m-card-cat">${esc(L(m.catLabel))} · ${esc(t('cat2026Badge'))}</div>
          <h1>NANXING ${esc(m.code)}</h1>
          ${m.prevCode ? `<div class="m-prev">${esc(t('prevCodeLabel'))} <strong>${esc(m.prevCode)}</strong></div>` : ''}
          <div style="font-weight:500;color:#0B5AA2;font-size:14px;">${esc(L(m.subtitle))}</div>
          <p class="detail-summary">${esc(L(m.summary))}</p>

          <div class="detail-ppi-box">
            <h4>📄 ${esc(t('btnPpiFull'))}</h4>
            <p>${esc(t('noPriceNotice'))}</p>
            <div class="detail-cta-row">
              <button class="btn btn-ppi" onclick="openPpiModal('${esc(m.code)}')">📄 ${esc(t('btnPpiFull'))}</button>
              <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent('Bonjour, je souhaite recevoir un devis, une Facture Proforma (PPI 2027) et la fiche technique PDF pour la machine NANXING ' + m.code + ' (via www.nanxingdz.com).')}">💬 ${esc(t('btnWhatsapp'))}</a>
              <button class="btn btn-blue" onclick="openPdfGateModal('${m.id}')">⬇ ${esc(t('btnDownloadPdf'))}</button>
              <button class="btn btn-outline cmp-btn ${isCmp ? 'selected' : ''}" onclick="toggleCompare('${m.id}')">${isCmp ? esc(t('btnCompared')) : '+ ' + esc(t('btnCompare'))}</button>
            </div>
          </div>
        </div>
      </div>

      <div class="section-hdr" style="margin-bottom:6px;">
        <h2>${esc(t('highlightsHdr'))}</h2>
      </div>
      <ul class="highlights-ul">
        ${L(m.highlights).map(h => `<li>${esc(h)}</li>`).join('')}
      </ul>

      <div class="section-hdr" style="margin-bottom:6px;">
        <h2>${esc(t('specsHdr'))}</h2>
      </div>
      <table class="spec-table">
        <thead>
          <tr><th>${esc(t('paramCol'))}</th><th>${esc(t('specCol'))}</th></tr>
        </thead>
        <tbody>
          ${m.specs.map(([k, v]) => `<tr><td>${esc(L(k))}</td><td>${fmtVal(v)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function updateMgDisplay() {
  const m = MACHINES.find(x => x.id === state.machineId);
  if (!m) return;
  const imgs = m.images;
  const cur = imgs[state.mgIndex];
  const imgEl = document.getElementById('mgMainImg');
  const capEl = document.getElementById('mgCaptionText');
  const cntEl = document.getElementById('mgCounter');
  const btnEl = document.getElementById('mgAutoBtn');
  if (imgEl) imgEl.src = cur.src;
  if (capEl) capEl.textContent = L(cur.cap);
  if (cntEl) cntEl.textContent = `${state.mgIndex + 1} / ${imgs.length}`;
  if (btnEl) {
    btnEl.classList.toggle('playing', state.mgAuto);
    btnEl.textContent = state.mgAuto ? t('autoPlayOn') : t('autoPlayOff');
  }
  document.querySelectorAll('#mgThumbs .mg-thumb').forEach((el, i) => {
    el.classList.toggle('active', i === state.mgIndex);
  });
}

function setMgSlide(i) {
  const m = MACHINES.find(x => x.id === state.machineId);
  if (!m) return;
  state.mgIndex = (i + m.images.length) % m.images.length;
  updateMgDisplay();
}
function stepMgSlide(delta) { setMgSlide(state.mgIndex + delta); }
function toggleMgAuto() {
  state.mgAuto = !state.mgAuto;
  startMgTimer();
  updateMgDisplay();
}
function startMgTimer() {
  if (state.mgTimer) { clearInterval(state.mgTimer); state.mgTimer = null; }
  const m = MACHINES.find(x => x.id === state.machineId);
  if (!m || m.images.length <= 1 || !state.mgAuto) return;
  state.mgTimer = setInterval(() => { stepMgSlide(1); }, 3800);
}

/* ---- Fullscreen Lightbox ---- */
function openLightbox() {
  const m = MACHINES.find(x => x.id === state.machineId);
  if (!m) return;
  const cur = m.images[state.mgIndex];
  document.getElementById('lbImg').src = cur.src;
  document.getElementById('lbCap').textContent = `NANXING ${m.code} — ${L(cur.cap)}`;
  document.getElementById('lightboxModal').classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightboxModal').classList.remove('open');
}

/* ---- Render SOLUTIONS, SERVICE, COMPANY, CONTACT Pages ---- */
function renderSolutions() {
  return `
    ${buildBannerCarouselHtml('solutionsCarousel', SOLUTIONS_SLIDES)}
    <div class="info-page-card">
      <div class="section-hdr">
        <h2>${esc(t('solutionsTitle'))}</h2>
        <button class="btn btn-ppi" onclick="openPpiModal('Ligne complète / Usine 4.0')">📄 ${esc(t('btnPpiFull'))}</button>
      </div>
      <div class="info-grid-2">
        <div class="ppi-step"><h4>${esc(t('sol1T'))}</h4><p>${esc(t('sol1D'))}</p></div>
        <div class="ppi-step"><h4>${esc(t('sol2T'))}</h4><p>${esc(t('sol2D'))}</p></div>
        <div class="ppi-step"><h4>${esc(t('sol3T'))}</h4><p>${esc(t('sol3D'))}</p></div>
        <div class="ppi-step"><h4>${esc(t('sol4T'))}</h4><p>${esc(t('sol4D'))}</p></div>
      </div>
    </div>
  `;
}

function renderService() {
  return `
    ${buildBannerCarouselHtml('serviceCarousel', FACTORY_SLIDES)}
    <div class="info-page-card">
      <div class="section-hdr"><h2>${esc(t('serviceTitle'))}</h2></div>
      <div class="info-grid-2">
        <div>
          <h3 style="color:#0B5AA2;font-weight:600;margin-bottom:8px;">${esc(t('srvSub'))}</h3>
          <ul class="highlights-ul" style="grid-template-columns:1fr;">
            <li>${esc(t('srvLi1'))}</li>
            <li>${esc(t('srvLi2'))}</li>
            <li>${esc(t('srvLi3'))}</li>
            <li>${esc(t('srvLi4'))}</li>
          </ul>
        </div>
        <div class="ppi-step" style="border-inline-start:4px solid #00A142;">
          <h4>${esc(t('srvPartsT'))}</h4>
          <p style="margin-bottom:10px;">${esc(t('srvPartsD'))}</p>
          <button class="btn btn-ppi" style="width:100%;margin-bottom:8px;" onclick="openPpiModal('Pièces de rechange Nanxing')">${esc(t('srvPartsBtn'))}</button>
          <a class="btn btn-wa" style="width:100%;" target="_blank" rel="noopener" href="https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent('Bonjour, j\'ai besoin d\'une pièce de rechange Nanxing (voici le modèle et la plaque signalétique) :')}">${esc(t('srvPartsWa'))}</a>
        </div>
      </div>
    </div>
  `;
}

function renderCompany() {
  return `
    ${buildBannerCarouselHtml('factoryCarousel', FACTORY_SLIDES)}
    <div class="info-page-card">
      <div class="section-hdr"><h2>${esc(t('companyTitle'))}</h2></div>
      <p style="font-size:14px;color:#3A4149;margin-bottom:12px;">${esc(t('cmpText'))}</p>
      <div class="kpi-row">
        <div class="kpi-box"><strong>1996</strong><span>${esc(t('kpi1'))}</span></div>
        <div class="kpi-box"><strong>4</strong><span>${esc(t('kpi2'))}</span></div>
        <div class="kpi-box"><strong>200+</strong><span>${esc(t('kpi3'))}</span></div>
        <div class="kpi-box"><strong>ISO 9001</strong><span>${esc(t('kpi4'))}</span></div>
      </div>
    </div>
  `;
}

function renderContact() {
  return `
    <div class="info-page-card">
      <div class="section-hdr"><h2>${esc(t('contactTitle'))}</h2></div>
      <div class="info-grid-2">
        <div>
          <div class="ppi-step" style="margin-bottom:14px;border-inline-start:4px solid #0B5AA2;">
            <h4>${esc(t('contactCardT'))}</h4>
            <p style="margin-top:6px;">
              <strong>${esc(t('lblEmail'))}</strong> <a href="mailto:${SITE_CONFIG.email}" style="color:#0B5AA2;font-weight:600;" dir="ltr">${SITE_CONFIG.email}</a><br>
              <strong>${esc(t('lblWa'))}</strong> <a target="_blank" rel="noopener" href="https://wa.me/${SITE_CONFIG.whatsappDigits}" style="color:#008537;font-weight:600;" dir="ltr">${SITE_CONFIG.whatsappDisplay}</a><br>
              <strong>${esc(t('lblPolicy'))}</strong> ${esc(t('noPriceNotice'))}
            </p>
          </div>
          <div style="border-radius:8px;overflow:hidden;border:1px solid #E4E7EA;">
            <img src="assets/images/banners/factory_hq.jpg" alt="Nanxing HQ" style="width:100%;height:210px;object-fit:cover;">
          </div>
        </div>
        <div>
          ${buildPpiFormHtml('contactForm', '')}
        </div>
      </div>
    </div>
  `;
}

/* ---- Mandatory PDF Lead Capture Gate & Google Sheets + WhatsApp Direct ---- */
function getSavedVisitor() {
  try {
    return JSON.parse(localStorage.getItem('nanxingdz_visitor') || '{}');
  } catch (e) {
    return {};
  }
}
function saveVisitor(v) {
  try {
    localStorage.setItem('nanxingdz_visitor', JSON.stringify(v));
  } catch (e) {}
}

function triggerFileDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || '';
  a.target = '_blank';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => document.body.removeChild(a), 200);
}

async function postLeadToEndpoint(payload) {
  const url = SITE_CONFIG.formEndpoint;
  const isAppsScript = url.indexOf('script.google.com') !== -1;
  const headers = isAppsScript
    ? { 'Content-Type': 'text/plain;charset=utf-8' }
    : { 'Content-Type': 'application/json', 'Accept': 'application/json' };
  const res = await fetch(url, {
    method: 'POST',
    headers: headers,
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  return { res, data };
}

function openPdfGateModal(machineId) {
  const m = MACHINES.find(x => x.id === machineId);
  if (!m) return;
  const saved = getSavedVisitor();
  const opts = t('fNeedOpts').map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join('');
  const waPdfMsg = encodeURIComponent(`Bonjour, je souhaite recevoir la fiche technique PDF et les informations PPI 2027 pour la machine NANXING ${m.code} (via www.nanxingdz.com).`);

  document.getElementById('pdfGateModalTitle').textContent = `${t('pdfGateTitle')} — NANXING ${m.code}`;
  document.getElementById('pdfGateModalBody').innerHTML = `
    <div class="gate-notice">🔒 ${esc(t('pdfGateNotice'))}</div>
    <form id="pdfGateForm" onsubmit="submitPdfGate(event, '${m.id}')" novalidate>
      <div class="gate-grid-2">
        <div class="form-group">
          <label for="gate_name">${esc(t('fFullName'))}</label>
          <input type="text" id="gate_name" required value="${esc(saved.name || '')}" placeholder="Ex: Karim Benali">
        </div>
        <div class="form-group">
          <label for="gate_company">${esc(t('fCompanyReq'))}</label>
          <input type="text" id="gate_company" required value="${esc(saved.company || '')}" placeholder="Ex: SARL Mobilier Moderne">
        </div>
      </div>
      <div class="gate-grid-2">
        <div class="form-group">
          <label for="gate_wilaya">${esc(t('fWilayaReq'))}</label>
          <input type="text" id="gate_wilaya" required value="${esc(saved.wilaya || '')}" placeholder="Ex: Alger, Oran, Sétif, Blida...">
        </div>
        <div class="form-group">
          <label for="gate_phone">${esc(t('fPhoneReq'))}</label>
          <input type="tel" id="gate_phone" dir="ltr" required value="${esc(saved.phone || '')}" placeholder="+213 5XX XX XX XX">
        </div>
      </div>
      <div class="gate-grid-2">
        <div class="form-group">
          <label for="gate_email">${esc(t('fEmailReq'))}</label>
          <input type="email" id="gate_email" dir="ltr" required value="${esc(saved.email || '')}" placeholder="contact@entreprise.dz">
        </div>
        <div class="form-group">
          <label for="gate_need">${esc(t('fNeedReq'))}</label>
          <select id="gate_need">${opts}</select>
        </div>
      </div>
      <div id="gateFeedback" class="gate-feedback" style="display:none;"></div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <button type="submit" id="gateSubmitBtn" class="btn btn-ppi" style="width:100%;padding:10px 16px;font-size:13.5px;">
          ⬇ ${esc(t('pdfSubmitBtn'))}
        </button>
        <a class="btn btn-wa" style="width:100%;padding:10px 16px;font-size:13.5px;" target="_blank" rel="noopener" href="https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${waPdfMsg}">
          💬 Recevoir la fiche PDF directement par WhatsApp
        </a>
      </div>
    </form>
  `;
  document.getElementById('pdfGateModal').classList.add('open');
}

function closePdfGateModal() {
  document.getElementById('pdfGateModal').classList.remove('open');
}

async function submitPdfGate(e, machineId) {
  e.preventDefault();
  const m = MACHINES.find(x => x.id === machineId);
  if (!m) return;

  const name = (document.getElementById('gate_name')?.value || '').trim();
  const company = (document.getElementById('gate_company')?.value || '').trim();
  const wilaya = (document.getElementById('gate_wilaya')?.value || '').trim();
  const phone = (document.getElementById('gate_phone')?.value || '').trim();
  const email = (document.getElementById('gate_email')?.value || '').trim();
  const need = (document.getElementById('gate_need')?.value || '').trim();
  const fb = document.getElementById('gateFeedback');
  const btn = document.getElementById('gateSubmitBtn');

  function showErr(msg) {
    fb.className = 'gate-feedback err';
    fb.textContent = msg;
    fb.style.display = 'block';
  }

  if (!name || !company || !wilaya || !phone || !email) {
    showErr(t('pdfErrRequired'));
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    showErr(t('pdfErrEmail'));
    return;
  }
  if (phone.replace(/\D/g, '').length < 8) {
    showErr(t('pdfErrPhone'));
    return;
  }

  saveVisitor({ name, company, wilaya, phone, email });
  fb.style.display = 'none';
  btn.disabled = true;
  btn.textContent = '⏳ ' + t('pdfSending');

  const pdfFilename = m.pdf.split('/').pop();
  const isLocalFile = window.location.protocol === 'file:';

  if (isLocalFile) {
    renderPdfUnlocked(m, pdfFilename, name, t('pdfLocalNotice'));
    triggerFileDownload(m.pdf, pdfFilename);
    return;
  }

  const payload = {
    name: name,
    email: email,
    Entreprise: company,
    Wilaya: wilaya,
    Telephone_WhatsApp: phone,
    Besoin: need,
    Machine_Demandee: 'NANXING ' + m.code,
    Fiche_PDF: pdfFilename,
    Langue: state.lang.toUpperCase(),
    Source: SITE_CONFIG.domain + ' (Téléchargement Fiche PDF)',
    _subject: `[nanxingdz.com] Prospect PDF — NANXING ${m.code} (${company} / ${wilaya})`,
    _template: 'table',
    _captcha: 'false',
    _autoresponse: t('autoReplyBody')
  };

  try {
    const { res, data } = await postLeadToEndpoint(payload);
    const okFlag = (data && (data.success === true || data.success === 'true'));
    const msgLower = String((data && data.message) || '').toLowerCase();

    if (res.ok && okFlag) {
      renderPdfUnlocked(m, pdfFilename, name, t('pdfSuccessMsg'));
      triggerFileDownload(m.pdf, pdfFilename);
    } else if (msgLower.includes('activat')) {
      showErr(t('pdfActivationNotice'));
      btn.disabled = false;
      btn.textContent = '⬇ ' + t('pdfSubmitBtn');
    } else {
      showErr(t('pdfErrNetwork'));
      btn.disabled = false;
      btn.textContent = '⬇ ' + t('pdfSubmitBtn');
    }
  } catch (err) {
    showErr(t('pdfErrNetwork'));
    btn.disabled = false;
    btn.textContent = '⬇ ' + t('pdfSubmitBtn');
  }
}

function renderPdfUnlocked(m, pdfFilename, visitorName, msg) {
  const waMsg = encodeURIComponent(`Bonjour, je viens de télécharger la fiche technique NANXING ${m.code} et je souhaite une Facture Proforma PPI 2027.`);
  document.getElementById('pdfGateModalBody').innerHTML = `
    <div class="gate-success-box">
      <div style="font-size:30px;margin-bottom:6px;">✅</div>
      <h4>${esc(t('pdfSuccessTitle'))}</h4>
      <p>${esc(msg)}</p>
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px;">
        <a class="btn btn-blue" href="${m.pdf}" download="${esc(pdfFilename)}" target="_blank">${esc(t('pdfManualLink'))}</a>
        <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${waMsg}">💬 Demander la Proforma PPI 2027 sur WhatsApp</a>
        <button class="btn btn-ppi" onclick="closePdfGateModal(); openPpiModal('${esc(m.code)}')">📄 ${esc(t('btnPpiFull'))}</button>
      </div>
    </div>
  `;
}

/* ---- PPI / Proforma Form (Modal + Contact Page) ---- */
function buildPpiFormHtml(prefix, prefillMachines) {
  const saved = getSavedVisitor();
  const opts = t('fProjectOpts').map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join('');
  return `
    <div class="gate-grid-2">
      <div class="form-group">
        <label>${esc(t('fCompany'))}</label>
        <input type="text" id="${prefix}_company" value="${esc(saved.company || '')}" placeholder="Ex: SARL Mobilier Industriel">
      </div>
      <div class="form-group">
        <label>${esc(t('fWilaya'))}</label>
        <input type="text" id="${prefix}_wilaya" value="${esc(saved.wilaya || '')}" placeholder="Ex: Alger, Oran, Sétif, Blida...">
      </div>
    </div>
    <div class="gate-grid-2">
      <div class="form-group">
        <label>${esc(t('fEmailOpt'))}</label>
        <input type="email" id="${prefix}_email" dir="ltr" value="${esc(saved.email || '')}" placeholder="contact@entreprise.dz">
      </div>
      <div class="form-group">
        <label>${esc(t('fPhoneOpt'))}</label>
        <input type="tel" id="${prefix}_phone" dir="ltr" value="${esc(saved.phone || '')}" placeholder="+213 5XX XX XX XX">
      </div>
    </div>
    <div class="form-group">
      <label>${esc(t('fProjectType'))}</label>
      <select id="${prefix}_type">${opts}</select>
    </div>
    <div class="form-group">
      <label>${esc(t('fMachines'))}</label>
      <input type="text" id="${prefix}_machines" value="${esc(prefillMachines)}" placeholder="Ex: NPC380, NB771DE, ND612DT, NC5714LP">
    </div>
    <div class="form-group">
      <label>${esc(t('fNotes'))}</label>
      <textarea id="${prefix}_notes" rows="3"></textarea>
    </div>
    <div id="${prefix}_fb" class="gate-feedback" style="display:none;"></div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;">
      <button type="button" class="btn btn-wa" style="flex:1;" onclick="submitPpi('${prefix}','wa')">💬 ${esc(t('sendWa'))}</button>
      <button type="button" id="${prefix}_mailBtn" class="btn btn-blue" style="flex:1;" onclick="submitPpi('${prefix}','direct')">✉ ${esc(t('sendDirectMail'))}</button>
    </div>
  `;
}

function openPpiModal(machineCode) {
  document.getElementById('ppiModalTitle').textContent = t('modalPpiTitle');
  document.getElementById('ppiModalBody').innerHTML = `
    <p style="font-size:13px;color:#68717B;margin-bottom:14px;">${esc(t('modalPpiHint'))}</p>
    ${buildPpiFormHtml('modalPpi', machineCode || '')}
  `;
  document.getElementById('ppiModal').classList.add('open');
}
function closePpiModal() {
  document.getElementById('ppiModal').classList.remove('open');
}
async function submitPpi(prefix, channel) {
  const company = (document.getElementById(prefix + '_company')?.value || '').trim();
  const wilaya = (document.getElementById(prefix + '_wilaya')?.value || '').trim();
  const email = (document.getElementById(prefix + '_email')?.value || '').trim();
  const phone = (document.getElementById(prefix + '_phone')?.value || '').trim();
  const type = (document.getElementById(prefix + '_type')?.value || '').trim();
  const machines = (document.getElementById(prefix + '_machines')?.value || '').trim();
  const notes = (document.getElementById(prefix + '_notes')?.value || '').trim();
  const fb = document.getElementById(prefix + '_fb');

  const body = [
    `[www.nanxingdz.com — ${type}]`,
    company ? `Entreprise : ${company}` : null,
    wilaya ? `Wilaya : ${wilaya}` : null,
    email ? `Email : ${email}` : null,
    phone ? `Téléphone : ${phone}` : null,
    machines ? `Machine(s) : ${machines}` : null,
    notes ? `Précisions : ${notes}` : null
  ].filter(Boolean).join('\n');

  if (channel === 'wa') {
    window.open(`https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(body)}`, '_blank');
    return;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    if (fb) {
      fb.className = 'gate-feedback err';
      fb.textContent = t('pdfErrEmail');
      fb.style.display = 'block';
    }
    return;
  }

  const mailBtn = document.getElementById(prefix + '_mailBtn');
  if (mailBtn) { mailBtn.disabled = true; mailBtn.textContent = '⏳ ' + t('pdfSending'); }

  const payload = {
    name: company || 'Client NanxingDZ',
    email: email,
    Entreprise: company,
    Wilaya: wilaya,
    Telephone_WhatsApp: phone,
    Type_Demande: type,
    Machines: machines,
    Precisions: notes,
    Langue: state.lang.toUpperCase(),
    Source: SITE_CONFIG.domain + ' (Formulaire PPI / Contact)',
    _subject: `[nanxingdz.com] ${type}${machines ? ' — ' + machines : ''}`,
    _template: 'table',
    _captcha: 'false',
    _autoresponse: t('autoReplyBody')
  };

  try {
    const { res, data } = await postLeadToEndpoint(payload);
    if (res.ok && (data.success === true || data.success === 'true')) {
      if (fb) {
        fb.className = 'gate-feedback ok';
        fb.textContent = '✅ ' + t('ppiDirectSent');
        fb.style.display = 'block';
      }
      if (mailBtn) { mailBtn.textContent = '✅ ' + t('sendDirectMail'); }
    } else {
      const subj = `Demande ${type}${machines ? ' — ' + machines : ''} (nanxingdz.com)`;
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
      if (mailBtn) { mailBtn.disabled = false; mailBtn.textContent = '✉ ' + t('sendDirectMail'); }
    }
  } catch (err) {
    const subj = `Demande ${type}${machines ? ' — ' + machines : ''} (nanxingdz.com)`;
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    if (mailBtn) { mailBtn.disabled = false; mailBtn.textContent = '✉ ' + t('sendDirectMail'); }
  }
}

/* ---- 3-Machine Comparator ---- */
function toggleCompare(id) {
  const idx = state.compare.indexOf(id);
  if (idx >= 0) state.compare.splice(idx, 1);
  else {
    if (state.compare.length >= 3) state.compare.shift();
    state.compare.push(id);
  }
  renderCompareBar();
  renderMain();
}
function clearCompare() {
  state.compare = [];
  renderCompareBar();
  renderMain();
}
function renderCompareBar() {
  const bar = document.getElementById('compareBar');
  if (state.compare.length === 0) { bar.classList.remove('show'); return; }
  const selected = state.compare.map(id => MACHINES.find(m => m.id === id)).filter(Boolean);
  const codes = selected.map(m => m.code).join(', ');
  bar.classList.add('show');
  bar.innerHTML = `
    <span style="font-size:12.5px;font-weight:600;">${esc(t('compareBarTitle'))}</span>
    ${selected.map(m => `<span class="cmp-pill">${esc(m.code)} <button onclick="toggleCompare('${m.id}')">×</button></span>`).join('')}
    <button class="btn btn-blue btn-sm" onclick="openCompareModal()">${esc(t('compareOpen'))}</button>
    <button class="btn btn-ppi btn-sm" onclick="openPpiModal('${esc(codes)}')">📄 ${esc(t('comparePpi'))}</button>
    <button class="btn btn-outline btn-sm" onclick="clearCompare()">${esc(t('compareClear'))}</button>
  `;
}
function openCompareModal() {
  const selected = state.compare.map(id => MACHINES.find(m => m.id === id)).filter(Boolean);
  if (!selected.length) return;
  const codes = selected.map(m => m.code).join(', ');
  const rows = [
    [esc(t('cmpPhoto')), ...selected.map(m => `<img src="${m.images[0].src}" style="height:85px;margin:0 auto;object-fit:contain;">`)],
    [esc(t('cmpFamily')), ...selected.map(m => esc(L(m.catLabel)))],
    [esc(t('cmpDesc')), ...selected.map(m => esc(L(m.subtitle)))],
    [esc(t('cmpKey1')), ...selected.map(m => m.keyMetrics[0] ? `<strong>${esc(L(m.keyMetrics[0].k))}</strong> : ${fmtVal(m.keyMetrics[0].v)}` : '—')],
    [esc(t('cmpKey2')), ...selected.map(m => m.keyMetrics[1] ? `<strong>${esc(L(m.keyMetrics[1].k))}</strong> : ${fmtVal(m.keyMetrics[1].v)}` : '—')],
    [esc(t('cmpKey3')), ...selected.map(m => m.keyMetrics[2] ? `<strong>${esc(L(m.keyMetrics[2].k))}</strong> : ${fmtVal(m.keyMetrics[2].v)}` : '—')],
    [esc(t('cmpPricing')), ...selected.map(() => `<span style="color:#008537;font-weight:600;">${esc(t('cmpPricingVal'))}</span>`)]
  ];
  document.getElementById('compareModalTitle').textContent = `${t('btnCompare')} (${selected.length}/3)`;
  document.getElementById('compareModalBody').innerHTML = `
    <div style="overflow-x:auto;">
      <table class="spec-table">
        <thead><tr><th>${esc(t('paramCol'))}</th>${selected.map(m => `<th>NANXING ${esc(m.code)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
    <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:8px;">
      <button class="btn btn-ppi" onclick="closeCompareModal(); openPpiModal('${esc(codes)}')">📄 ${esc(t('comparePpi'))}</button>
    </div>
  `;
  document.getElementById('compareModal').classList.add('open');
}
function closeCompareModal() {
  document.getElementById('compareModal').classList.remove('open');
}

/* ---- Render Footer ---- */
function renderFooter() {
  document.getElementById('footerDesc').textContent = t('footerDesc');
  document.getElementById('footerQuickTitle').textContent = t('footerQuick');
  document.getElementById('footerContactTitle').textContent = t('footerContact');
  document.getElementById('footerRight').textContent = t('footerRight');
  const fl = [['flCat','footerLinkCat'],['flSol','footerLinkSol'],['flSrv','footerLinkSrv'],['flPpi','footerLinkPpi']];
  fl.forEach(([id, key]) => { const el = document.getElementById(id); if (el) el.textContent = t(key); });
}

/* ---- Main Dispatcher ---- */
function renderMain() {
  clearAllTimers();
  const main = document.getElementById('mainContent');
  if (state.page === 'home') {
    main.innerHTML = renderHome();
    initCarousel('homeHeroCarousel', 5200);
    initFeaturedStrip();
  } else if (state.page === 'catalog') {
    main.innerHTML = renderCatalog();
    initCarousel('catalogBannerCarousel', 4200);
  } else if (state.page === 'machine') {
    main.innerHTML = renderMachineDetail();
    startMgTimer();
  } else if (state.page === 'solutions') {
    main.innerHTML = renderSolutions();
    initCarousel('solutionsCarousel', 4500);
  } else if (state.page === 'service') {
    main.innerHTML = renderService();
    initCarousel('serviceCarousel', 4500);
  } else if (state.page === 'company') {
    main.innerHTML = renderCompany();
    initCarousel('factoryCarousel', 4500);
  } else if (state.page === 'contact') {
    main.innerHTML = renderContact();
  }
}

function renderAll() {
  renderHeader();
  renderSidebar();
  renderMain();
  renderCompareBar();
  renderFooter();
}

window.addEventListener('DOMContentLoaded', () => {
  renderAll();
});