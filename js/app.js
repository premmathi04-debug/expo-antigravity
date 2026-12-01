/* ==========================================================================
   MADURAI BOOK EXPO — AUTOMATIC DIGITAL BILLBOARD ENGINE
   Continuous 4K commercial playback loop with zero manual navigation chrome.
   ========================================================================== */

(() => {
  const CATEGORIES = window.BILLBOARD_CATEGORIES || [];
  const VENDORS = window.BILLBOARD_VENDORS || {};
  const FEATURED = window.BILLBOARD_FEATURED_COLLECTIONS || [];

  const scenes = Array.from(document.querySelectorAll('.scene'));
  const totalScenes = scenes.length;

  const bootCurtain = document.getElementById('boot-curtain');
  const markEl = document.getElementById('broadcast-mark');
  const markBrand = document.getElementById('mark-brand');
  const markScene = document.getElementById('mark-scene');
  const progressFill = document.getElementById('broadcast-progress-fill');

  const controlsEl = document.getElementById('billboard-controls');
  const btnPlayPause = document.getElementById('btn-play-pause');
  const playPauseIcon = document.getElementById('play-pause-icon');
  const playPauseLabel = document.getElementById('play-pause-label');
  const ringProgress = document.getElementById('scene-ring-progress');

  const RING_CIRCUMFERENCE = 59.69;
  const TRANSITION_MS = 1050;

  let currentIndex = 0;
  let isPlaying = true;
  let isTransitioning = false;
  let sceneElapsedMs = 0;
  let lastTickTime = 0;
  let rafId = null;
  let transitionTimer = null;
  let showroomCycleTimer = null;
  let showroomSwapTimer = null;
  let categoryTickerTimer = null;
  let idleTimer = null;

  /* ------------------------------------------------------------------------
     SHARED 3D HARDCOVER BOOK COMPONENT
     ------------------------------------------------------------------------ */
  function createBook3D(book, variantClass = '') {
    return `
      <div class="book-3d-shell ${variantClass}">
        <div class="book-3d" style="--c1:${book.c1}; --c2:${book.c2}; --ink:${book.ink || '#F3E5D5'}; --foil:${book.foil || '#D6A66B'};">
          <div class="book-spine"></div>
          <div class="book-pages"></div>
          <div class="book-cover">
            <span class="bc-eyebrow">${book.eyebrow}</span>
            <h4 class="bc-title">${book.title}</h4>
            <span class="bc-motif" aria-hidden="true">${book.motif}</span>
            <span class="bc-author">${book.author}</span>
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     SCENE 02 — DUAL HORIZONTAL BOOK-COVER MARQUEE & ANIMATED CATEGORY TITLES
     ------------------------------------------------------------------------ */
  function renderCategoryMarquees() {
    const tickerEl = document.getElementById('category-ticker');
    const row1 = document.getElementById('marquee-row-1');
    const row2 = document.getElementById('marquee-row-2');
    if (!row1 || !row2 || !CATEGORIES.length) return;

    if (tickerEl) {
      tickerEl.innerHTML = CATEGORIES.map((cat, idx) => `
        <span class="cat-pill ${idx === 0 ? 'is-highlighted' : ''}" data-cat-idx="${idx}" style="--cat-accent:${cat.accent};">
          <span class="cat-pill-dot" aria-hidden="true"></span>
          <span>${cat.title}</span>
        </span>
      `).join('');
    }

    const buildCard = (cat) => `
      <article class="marquee-card" style="--cat-accent:${cat.accent};">
        <div class="mc-media">
          <img src="${cat.image}" alt="${cat.title}" loading="eager">
          <div class="mc-scrim"></div>
          <div class="mc-mini-book" style="--c1:${cat.c1}; --c2:${cat.c2}; --foil:${cat.foil};">
            <span class="mmb-spine"></span>
            <span class="mmb-motif">${cat.motif}</span>
            <span class="mmb-title">${cat.title}</span>
            <span class="mmb-rule"></span>
          </div>
        </div>
        <div class="mc-body">
          <span class="mc-accent-dot" aria-hidden="true"></span>
          <div class="mc-text">
            <h3>${cat.title}</h3>
            <p>${cat.subtitle}</p>
          </div>
        </div>
      </article>
    `;

    const firstOrder = CATEGORIES;
    const secondOrder = [...CATEGORIES.slice(3), ...CATEGORIES.slice(0, 3)];

    // Duplicate tracks seamlessly for uninterrupted CSS horizontal glide
    row1.innerHTML = firstOrder.concat(firstOrder).map(buildCard).join('');
    row2.innerHTML = secondOrder.concat(secondOrder).map(buildCard).join('');
  }

  function startCategoryTicker() {
    stopCategoryTicker();
    const tickerEl = document.getElementById('category-ticker');
    if (!tickerEl) return;
    const pills = Array.from(tickerEl.querySelectorAll('.cat-pill'));
    if (!pills.length) return;

    let activeIdx = 0;
    const applyHighlight = (idx) => {
      pills.forEach((p, i) => p.classList.toggle('is-highlighted', i === idx));
    };
    applyHighlight(0);

    categoryTickerTimer = setInterval(() => {
      if (!isPlaying) return;
      activeIdx = (activeIdx + 1) % pills.length;
      applyHighlight(activeIdx);
    }, 1300);
  }

  function stopCategoryTicker() {
    if (categoryTickerTimer) {
      clearInterval(categoryTickerTimer);
      categoryTickerTimer = null;
    }
  }

  /* ------------------------------------------------------------------------
     SCENE 03 — VENDOR SHOWCASE (6 VENDORS)
     ------------------------------------------------------------------------ */
  function getOlaiChuvadiIllustration() {
    return `
      <div class="olai-emblem" aria-hidden="true">
        <svg viewBox="0 0 220 76" fill="none">
          <!-- Carved Palm-Leaf Manuscript Stack (ஓலைச்சுவடி) -->
          <rect x="20" y="20" width="166" height="12" rx="4" fill="#5A2F1F" stroke="#D6A66B" stroke-width="1.3"/>
          <rect x="16" y="30" width="174" height="14" rx="3" fill="#E8CFA7" stroke="#A64B32" stroke-width="1.2"/>
          <line x1="22" y1="35" x2="184" y2="35" stroke="#8F5B38" stroke-width="0.9" stroke-dasharray="6 4"/>
          <line x1="22" y1="39" x2="184" y2="39" stroke="#8F5B38" stroke-width="0.9" stroke-dasharray="10 3"/>
          <rect x="20" y="42" width="166" height="12" rx="4" fill="#4A2418" stroke="#D6A66B" stroke-width="1.3"/>
          <!-- Binding Cord -->
          <path d="M95 16v42M103 16v42" stroke="#D6A66B" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="99" cy="37" r="4" fill="#A64B32" stroke="#F3E5D5" stroke-width="1.2"/>
          <!-- Brass Stylus (எழுத்தாணி) -->
          <path d="M132 14 L198 6 L194 11 L136 18 Z" fill="#D6A66B"/>
          <circle cx="198" cy="7" r="2.2" fill="#F3E5D5"/>
        </svg>
      </div>
    `;
  }

  function renderVendorScenes() {
    scenes.forEach((sceneEl) => {
      const vendorId = sceneEl.dataset.vendorId;
      if (!vendorId || !VENDORS[vendorId]) return;
      const v = VENDORS[vendorId];

      const highlightChips = v.highlights
        .map((item, idx) => `<span class="v-chip anim-up" data-delay="${320 + idx * 55}">${item}</span>`)
        .join('');

      const booksHtml = v.books
        .map((book, idx) => `
          <div class="vendor-pedestal anim-up" data-delay="${280 + idx * 110}">
            ${createBook3D(book, `float-delay-${idx}`)}
            <div class="vp-caption">
              <span class="vp-tag">${book.tag}</span>
              <h3 class="vp-title">${book.title}</h3>
              <p class="vp-author">${book.author}</p>
            </div>
          </div>
        `)
        .join('');

      const tamilQuoteBlock = v.isTamilOnly
        ? `
          <div class="tamil-quotes anim-up" data-delay="240">
            <p class="tq-primary">${v.quotePrimary}</p>
            <p class="tq-secondary">${v.quoteSecondary}</p>
          </div>
          ${getOlaiChuvadiIllustration()}
        `
        : `<p class="vendor-quote anim-up" data-delay="220">“${v.quotePrimary}”</p>`;

      sceneEl.innerHTML = `
        <div class="scene-bg">
          <img src="${v.bgImage}" alt="${v.bgAlt}" class="bg-media kenburns-zoom">
          <div class="bg-wash wash-vendor"></div>
          <div class="vendor-accent-glow" style="--v-accent:${v.accentSoft};"></div>
        </div>

        <div class="scene-content vendor-layout ${v.isTamilOnly ? 'is-tamil-scene' : ''}" style="--v-accent:${v.accent};">
          <div class="vendor-editorial">
            <div class="vendor-pill anim-up" data-delay="80">
              <span class="vp-dot" aria-hidden="true"></span>
              <span>${v.badgeText}</span>
            </div>

            <div class="vendor-category-kicker anim-up" data-delay="140">${v.categoryTitle}</div>

            <h2 class="vendor-heading">
              <span class="mask-row"><span class="mask-inner anim-mask" data-delay="180">${v.name}</span></span>
            </h2>

            ${tamilQuoteBlock}

            <p class="vendor-desc anim-up" data-delay="300">${v.description}</p>

            <div class="vendor-highlights">${highlightChips}</div>
          </div>

          <div class="vendor-showcase-stage">
            <div class="showcase-halo" aria-hidden="true"></div>
            <div class="vendor-books-row">${booksHtml}</div>
          </div>
        </div>
      `;
    });
  }

  /* ------------------------------------------------------------------------
     SCENE 04 — FEATURED BOOK COLLECTIONS (LUXURY SHOWROOM GALLERY)
     ------------------------------------------------------------------------ */
  function renderShowroomStage() {
    const stage = document.getElementById('showroom-stage');
    if (!stage || !FEATURED.length) return;

    const first = FEATURED[0];
    const heroHtml = `
      <div class="showroom-hero" id="showroom-hero">
        <div class="sh-spotlight-beam" aria-hidden="true"></div>
        <div class="sh-book-wrap" id="sh-book-wrap">
          ${createBook3D(first, 'showroom-hero-book')}
          <div class="sh-plinth" aria-hidden="true"></div>
        </div>
        <div class="sh-plaque" id="sh-plaque">
          <span class="sh-cat" id="sh-cat">${first.category}</span>
          <h3 class="sh-title" id="sh-title">${first.title}</h3>
          <p class="sh-author" id="sh-author">${first.author}</p>
          <p class="sh-desc" id="sh-desc">${first.description}</p>
        </div>
      </div>
    `;

    const shelfHtml = FEATURED.map((item, idx) => `
      <div class="showroom-item ${idx === 0 ? 'is-spotlight' : ''}" data-showroom-idx="${idx}">
        <div class="si-pedestal">
          ${createBook3D(item, 'showroom-book')}
          <div class="si-plinth" aria-hidden="true"></div>
        </div>
        <div class="si-meta">
          <span class="si-cat">${item.category}</span>
          <h3 class="si-title">${item.title}</h3>
          <p class="si-author">${item.author}</p>
        </div>
      </div>
    `).join('');

    stage.innerHTML = `
      <div class="showroom-showcase-split">
        ${heroHtml}
        <div class="showroom-grid">${shelfHtml}</div>
      </div>
    `;
  }

  function startShowroomSpotlight() {
    stopShowroomSpotlight();
    const stage = document.getElementById('showroom-stage');
    const captionEl = document.getElementById('collections-active-cat');
    const heroWrap = document.getElementById('sh-book-wrap');
    const heroPlaque = document.getElementById('sh-plaque');
    if (!stage) return;

    const items = Array.from(stage.querySelectorAll('.showroom-item'));
    if (!items.length) return;

    let activeIdx = 0;
    const applySpotlight = (idx) => {
      items.forEach((el, i) => el.classList.toggle('is-spotlight', i === idx));
      const item = FEATURED[idx];
      if (!item) return;

      if (captionEl) {
        captionEl.textContent = `${item.category} — ${item.description}`;
      }
      if (heroWrap && heroPlaque) {
        heroWrap.classList.add('is-swapping');
        heroPlaque.classList.add('is-swapping');
        if (showroomSwapTimer) clearTimeout(showroomSwapTimer);
        showroomSwapTimer = setTimeout(() => {
          showroomSwapTimer = null;
          heroWrap.innerHTML = `${createBook3D(item, 'showroom-hero-book')}<div class="sh-plinth" aria-hidden="true"></div>`;
          const catEl = document.getElementById('sh-cat');
          const titleEl = document.getElementById('sh-title');
          const authorEl = document.getElementById('sh-author');
          const descEl = document.getElementById('sh-desc');
          if (catEl) catEl.textContent = item.category;
          if (titleEl) titleEl.textContent = item.title;
          if (authorEl) authorEl.textContent = item.author;
          if (descEl) descEl.textContent = item.description;
          heroWrap.classList.remove('is-swapping');
          heroPlaque.classList.remove('is-swapping');
        }, 180);
      }
    };

    applySpotlight(0);
    showroomCycleTimer = setInterval(() => {
      if (!isPlaying) return;
      activeIdx = (activeIdx + 1) % items.length;
      applySpotlight(activeIdx);
    }, 1350);
  }

  function stopShowroomSpotlight() {
    if (showroomCycleTimer) {
      clearInterval(showroomCycleTimer);
      showroomCycleTimer = null;
    }
    if (showroomSwapTimer) {
      clearTimeout(showroomSwapTimer);
      showroomSwapTimer = null;
    }
  }

  /* ------------------------------------------------------------------------
     SCENE TRANSITION & CONTINUOUS LOOP ENGINE
     ------------------------------------------------------------------------ */
  function syncBroadcastMeta(sceneEl, index) {
    const brand = sceneEl.dataset.brand || 'MADURAI BOOK EXPO';
    const label = sceneEl.dataset.label || '';
    const isTamil = sceneEl.getAttribute('lang') === 'ta';

    markBrand.textContent = brand;
    markScene.textContent = label;
    markEl.classList.toggle('is-tamil', isTamil);

    const pct = ((index + 1) / totalScenes) * 100;
    progressFill.style.width = `${pct}%`;
  }

  function transitionToScene(nextIndex) {
    if (isTransitioning) return;
    nextIndex = ((nextIndex % totalScenes) + totalScenes) % totalScenes;
    if (nextIndex === currentIndex) return;

    isTransitioning = true;
    const prevScene = scenes[currentIndex];
    const nextScene = scenes[nextIndex];

    if (prevScene.classList.contains('scene--categories')) {
      stopCategoryTicker();
    }
    if (prevScene.classList.contains('scene--collections')) {
      stopShowroomSpotlight();
    }

    prevScene.classList.remove('is-active');
    prevScene.classList.add('is-exiting');

    nextScene.classList.add('is-active', 'is-entering');
    currentIndex = nextIndex;
    sceneElapsedMs = 0;

    syncBroadcastMeta(nextScene, nextIndex);
    window.BillboardAnimator.revealScene(nextScene);

    if (nextScene.classList.contains('scene--categories')) {
      startCategoryTicker();
    }
    if (nextScene.classList.contains('scene--collections')) {
      startShowroomSpotlight();
    }

    if (transitionTimer) clearTimeout(transitionTimer);
    transitionTimer = setTimeout(() => {
      prevScene.classList.remove('is-exiting');
      window.BillboardAnimator.resetScene(prevScene);
      nextScene.classList.remove('is-entering');
      isTransitioning = false;
    }, TRANSITION_MS);
  }

  function updatePlayPauseUI() {
    btnPlayPause.setAttribute('aria-pressed', String(isPlaying));
    btnPlayPause.classList.toggle('is-paused', !isPlaying);
    playPauseLabel.textContent = isPlaying ? 'Live' : 'Paused';
    playPauseIcon.innerHTML = isPlaying
      ? '<svg viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2.5" width="3.5" height="11" rx="1"/><rect x="9.5" y="2.5" width="3.5" height="11" rx="1"/></svg>'
      : '<svg viewBox="0 0 16 16" fill="currentColor"><polygon points="3.5,2 13.5,8 3.5,14"/></svg>';

    document.body.classList.toggle('is-paused', !isPlaying);
  }

  function tickLoop(now) {
    if (!lastTickTime) lastTickTime = now;
    const delta = Math.min(now - lastTickTime, 120);
    lastTickTime = now;

    if (isPlaying && !isTransitioning) {
      const duration = Number(scenes[currentIndex].dataset.duration || 7500);
      sceneElapsedMs += delta;
      const ratio = Math.min(sceneElapsedMs / duration, 1);
      ringProgress.style.strokeDashoffset = (RING_CIRCUMFERENCE * (1 - ratio)).toFixed(2);
      const totalPct = ((currentIndex + ratio) / totalScenes) * 100;
      progressFill.style.width = `${totalPct.toFixed(2)}%`;

      if (ratio >= 1) {
        ringProgress.style.strokeDashoffset = RING_CIRCUMFERENCE;
        transitionToScene((currentIndex + 1) % totalScenes);
      }
    }

    rafId = requestAnimationFrame(tickLoop);
  }

  function togglePlayPause() {
    isPlaying = !isPlaying;
    lastTickTime = performance.now();
    updatePlayPauseUI();
  }

  /* ------------------------------------------------------------------------
     AUTO-DIMMING DISCREET CONTROL & VISIBILITY MANAGEMENT
     ------------------------------------------------------------------------ */
  function bumpControlsVisibility() {
    controlsEl.classList.remove('is-idle');
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      controlsEl.classList.add('is-idle');
    }, 3500);
  }

  function bindControls() {
    btnPlayPause.addEventListener('click', togglePlayPause);

    window.addEventListener('pointermove', bumpControlsVisibility, { passive: true });
    window.addEventListener('touchstart', bumpControlsVisibility, { passive: true });

    window.addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase();
      if (k === 'p' || e.key === ' ') {
        e.preventDefault();
        togglePlayPause();
        bumpControlsVisibility();
      }
    });

    document.addEventListener('visibilitychange', () => {
      lastTickTime = performance.now();
    });

    window.addEventListener('pagehide', () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (transitionTimer) clearTimeout(transitionTimer);
      if (idleTimer) clearTimeout(idleTimer);
      stopCategoryTicker();
      stopShowroomSpotlight();
    });
  }

  /* ------------------------------------------------------------------------
     IMAGE PRELOADER (Prevents flicker across all scenes)
     ------------------------------------------------------------------------ */
  function preloadAllAssets() {
    const urls = new Set();
    document.querySelectorAll('img').forEach((img) => {
      const src = img.getAttribute('src');
      if (src) urls.add(src);
    });
    CATEGORIES.forEach((c) => urls.add(c.image));
    Object.values(VENDORS).forEach((v) => urls.add(v.bgImage));

    const loaders = Array.from(urls).map((url) => new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(resolve).catch(resolve);
        } else {
          resolve();
        }
      };
      img.onerror = resolve;
      img.src = url;
    }));

    const timeout = new Promise((resolve) => setTimeout(resolve, 2600));
    return Promise.race([Promise.all(loaders), timeout]);
  }

  /* ------------------------------------------------------------------------
     BOOT DIGITAL BILLBOARD
     ------------------------------------------------------------------------ */
  async function boot() {
    renderCategoryMarquees();
    renderVendorScenes();
    renderShowroomStage();
    bindControls();

    window.BillboardAnimator.spawnDust('intro-dust', 26);

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const fontTimeout = new Promise((resolve) => setTimeout(resolve, 2600));

    await Promise.all([
      preloadAllAssets(),
      Promise.race([fontsReady, fontTimeout])
    ]);

    document.body.classList.remove('is-loading');
    bootCurtain?.classList.add('is-hidden');

    syncBroadcastMeta(scenes[0], 0);
    updatePlayPauseUI();
    window.BillboardAnimator.revealScene(scenes[0]);
    bumpControlsVisibility();

    lastTickTime = performance.now();
    rafId = requestAnimationFrame(tickLoop);
  }

  boot();
})();
