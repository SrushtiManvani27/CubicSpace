/**
 * CUBIC SPACE — ARCHITECTURAL INTERIOR GLASS SYSTEMS
 * Application Logic & Interactive Components
 */

document.addEventListener('DOMContentLoaded', async () => {
  const finishPreloader = initArchPreloader();
  await loadPagePartials();
  initGlassLibrary();
  initNavigation();
  initJourneyTimeline();
  renderSolutions();
  renderTestimonials();
  renderFAQs();
  initContactForm();
  initScrollEffects();
  initScrollReveal();
  finishPreloader();
});

/* ==========================================================================
   LOAD & COMBINE PAGE PARTIALS (pages/*.html)
   ========================================================================== */
async function loadPagePartials() {
  const root = document.getElementById('app-pages-root');
  if (!root || root.children.length > 0) return true;

  const pageFiles = [
    'pages/home.html',
    'pages/about.html',
    'pages/products.html',
    'pages/glass.html',
    'pages/contact.html'
  ];

  try {
    const htmlChunks = await Promise.all(
      pageFiles.map((file) => fetch(`${file}?v=27`, { cache: 'no-store' }).then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${file}`);
        return res.text();
      }))
    );
    root.innerHTML = htmlChunks.join('\n');
    return true;
  } catch (err) {
    console.error('Error loading page partials:', err);
    root.innerHTML = `
      <main class="page-view active-page" style="padding: calc(var(--nav-height) + 80px) 16px 80px;">
        <div class="container text-center max-w-700 mx-auto">
          <div class="eyebrow justify-content-center">Unable to Load Page</div>
          <h1 class="font-editorial display-5 mb-3">Please Reload This Site</h1>
          <p class="lead-copy mb-4">Some page content could not be loaded. If you opened <code>index.html</code> directly from disk, run it from a local web server or open <code>preview.html</code> instead.</p>
          <button type="button" class="btn-arch-primary" onclick="window.location.reload()">Reload Page</button>
        </div>
      </main>
    `;
    return false;
  }
}

/* ==========================================================================
   0. UNIQUE ARCHITECTURAL PRELOADER (BLUEPRINT + SPLIT GLASS APERTURE)
   ========================================================================== */
function initArchPreloader() {
  const preloader = document.getElementById('arch-preloader');
  const progressBar = document.getElementById('preloader-progress');
  const percentEl = document.getElementById('preloader-percent');
  const statusEl = document.getElementById('preloader-status');

  if (!preloader) return () => {};

  const statuses = [
    'Calibrating Starphire Clarity\u2026',
    'Aligning Acoustic Seals\u2026',
    'Tempering Architectural Glass\u2026',
    'Ready'
  ];

  let progress = 0;
  let statusIdx = 0;
  let animationDone = false;
  let contentReady = false;
  let dismissed = false;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    clearInterval(timer);
    clearTimeout(safetyTimer);
    if (progressBar) progressBar.style.width = '100%';
    if (percentEl) percentEl.textContent = '100%';
    if (statusEl) statusEl.textContent = statuses[statuses.length - 1];
    setTimeout(() => {
      preloader.classList.add('is-splitting');
      setTimeout(() => {
        preloader.classList.add('is-done');
      }, 850);
    }, 200);
  };

  const tryDismiss = () => {
    if (animationDone && contentReady) dismiss();
  };

  // Never let the preloader trap the visitor if a request stalls
  const safetyTimer = setTimeout(dismiss, 6000);

  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 11) + 7;
    if (progress >= 100) progress = contentReady ? 100 : 95;

    if (progressBar) progressBar.style.width = `${progress}%`;
    if (percentEl) percentEl.textContent = `${String(progress).padStart(3, '0')}%`;

    const nextIdx = Math.min(Math.floor((progress / 100) * statuses.length), statuses.length - 1);
    if (nextIdx !== statusIdx && statusEl) {
      statusIdx = nextIdx;
      statusEl.textContent = statuses[statusIdx];
    }

    if (progress >= 100) {
      clearInterval(timer);
      animationDone = true;
      tryDismiss();
    }
  }, 45);

  return () => {
    contentReady = true;
    if (progress >= 95 && !animationDone) {
      progress = 100;
      clearInterval(timer);
      animationDone = true;
    }
    tryDismiss();
  };
}

/* ==========================================================================
   1. SPA NAVIGATION
   ========================================================================== */
function initNavigation() {
  const navLinks = document.querySelectorAll('[data-nav-target]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPageId = link.getAttribute('data-nav-target');
      const scrollTargetId = link.getAttribute('data-scroll-to');
      const serviceGroup = link.getAttribute('data-service-target');
      if (!targetPageId) return;

      // Close mobile navbar if open
      const navbarCollapse = document.getElementById('navbarResponsive');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      }

      navigateToPage(targetPageId, scrollTargetId, serviceGroup);
    });
  });

  window.addEventListener('popstate', handleHashRouting);
  handleHashRouting();
}

let isInternalHashChange = false;

function handleHashRouting() {
  if (isInternalHashChange) {
    isInternalHashChange = false;
    return;
  }
  const hash = window.location.hash.replace('#', '') || 'home';
  const targetElement = document.getElementById(`page-${hash}`);
  switchPageView(targetElement ? hash : 'home');
  refreshScrollReveal();
}

function scrollToTopInstant() {
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  html.scrollTop = 0;
  if (document.body) document.body.scrollTop = 0;
  requestAnimationFrame(() => {
    html.style.scrollBehavior = prevBehavior;
  });
}

function updateUrlHashWithoutPopstate(targetPageId) {
  const nextHash = `#${targetPageId}`;
  if (window.location.hash === nextHash) return;
  if (window.history && typeof window.history.pushState === 'function') {
    window.history.pushState(null, '', nextHash);
  } else {
    isInternalHashChange = true;
    window.location.hash = targetPageId;
  }
}

let isPageTransitioning = false;

const PAGE_LABELS = {
  home: 'Home',
  about: 'About Us',
  products: 'Products',
  glass: 'Glass Library',
  'glass-transparent': 'Transparent Glass',
  'glass-translucent': 'Translucent Glass',
  'glass-opaque': 'Opaque Glass',
  contact: 'Contact Us'
};

function highlightServiceGroup(group, fallbackEl) {
  const targets = group
    ? Array.from(document.querySelectorAll(`[data-service-group="${group}"]`))
    : (fallbackEl ? [fallbackEl] : []);

  if (!targets.length) return;
  document.querySelectorAll('.service-highlight').forEach((node) => node.classList.remove('service-highlight'));
  targets.forEach((node) => {
    void node.offsetWidth;
    node.classList.add('service-highlight');
  });
  setTimeout(() => {
    targets.forEach((node) => node.classList.remove('service-highlight'));
  }, 2400);
}

function scrollToElementWithOffset(elementId, instant, serviceGroup, delayHighlight) {
  const el = document.getElementById(elementId);
  if (!el) {
    if (instant) scrollToTopInstant();
    return;
  }

  const nav = document.querySelector('.custom-navbar');
  const navHeight = nav ? nav.offsetHeight : 76;
  const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navHeight - 24);

  if (instant) {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, targetY);
    requestAnimationFrame(() => {
      html.style.scrollBehavior = prevBehavior;
    });
  } else {
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  if (delayHighlight) {
    setTimeout(() => highlightServiceGroup(serviceGroup, el), 380);
  } else {
    highlightServiceGroup(serviceGroup, el);
  }
}

function navigateToPage(targetPageId, scrollTargetId, serviceGroup) {
  const currentPage = document.querySelector('.page-view.active-page');
  const currentPageId = currentPage ? currentPage.id.replace('page-', '') : 'home';

  if (currentPageId === targetPageId) {
    if (scrollTargetId) {
      scrollToElementWithOffset(scrollTargetId, false, serviceGroup, false);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  if (isPageTransitioning) return;

  const curtain = document.getElementById('glass-page-transition');
  const titleEl = document.getElementById('transition-page-title');

  if (!curtain) {
    switchPageView(targetPageId);
    updateUrlHashWithoutPopstate(targetPageId);
    if (scrollTargetId) {
      scrollToElementWithOffset(scrollTargetId, true, serviceGroup, false);
    } else {
      scrollToTopInstant();
    }
    refreshScrollReveal();
    return;
  }

  isPageTransitioning = true;
  if (titleEl) {
    titleEl.textContent = PAGE_LABELS[targetPageId] || 'Cubic Space';
  }

  curtain.classList.remove('revealing');
  curtain.classList.add('active');

  // Force reflow so blade transition starts cleanly from bottom
  void curtain.offsetWidth;
  curtain.classList.add('covering');

  // Swap page at peak coverage
  setTimeout(() => {
    try {
      switchPageView(targetPageId);
      updateUrlHashWithoutPopstate(targetPageId);
      if (scrollTargetId) {
        scrollToElementWithOffset(scrollTargetId, true, serviceGroup, true);
      } else {
        scrollToTopInstant();
      }
      refreshScrollReveal();
    } catch (err) {
      console.error('Error during page transition:', err);
    } finally {
      // Slide blades upward to reveal new page even if an error occurred
      curtain.classList.remove('covering');
      curtain.classList.add('revealing');

      setTimeout(() => {
        curtain.classList.remove('active', 'revealing');
        isPageTransitioning = false;
      }, 520);
    }
  }, 480);
}

function switchPageView(pageId) {
  document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active-page'));

  const targetPage = document.getElementById(`page-${pageId}`);
  if (targetPage) {
    targetPage.classList.add('active-page');
  }
  updateStickyStackOffsets();

  document.querySelectorAll('[data-nav-target]').forEach(link => {
    const target = link.getAttribute('data-nav-target');
    // Inner glass pages keep the main "Glass" link highlighted
    if (target === pageId || (target === 'glass' && pageId.startsWith('glass-'))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================================================
   2. GLASS LIBRARY: CATEGORY LANDING + INNER PAGES (pages/glass.html)
   Runs before initNavigation() so its data-nav-target links get wired up.
   ========================================================================== */
const glassImage = (finish) => finish.image || `assets/images/glass/${finish.id}.jpg`;

function initGlassLibrary() {
  const grid = document.getElementById('glass-category-grid');
  if (!grid || typeof CubicData === 'undefined' || !CubicData.glass) return;
  const categories = CubicData.glass;

  grid.innerHTML = categories.map((cat) => `
    <div class="col-md-4">
      <a href="#glass-${cat.id}" data-nav-target="glass-${cat.id}" class="glass-category-card">
        <span class="glass-category-img"><img src="${cat.cover}" alt="${cat.title} glass" loading="lazy" decoding="async"></span>
        <span class="glass-category-title">${cat.title}</span>
        <span class="glass-category-text">${cat.tagline}</span>
        <span class="btn-arch-outline glass-category-btn">View ${cat.finishes.length} Finishes</span>
      </a>
    </div>
  `).join('');

  document.querySelectorAll('[data-glass-library]').forEach((page) => {
    const cat = categories.find((c) => c.id === page.getAttribute('data-glass-library'));
    if (cat) renderGlassLibrary(page, cat, categories);
  });
}

function renderGlassLibrary(page, cat, categories) {
  const groups = [...new Set(cat.finishes.map((f) => f.group))];

  page.innerHTML = `
    <div class="subpage-header">
      <div class="container-fluid px-lg-5 px-3">
        <nav class="glass-breadcrumb" aria-label="Breadcrumb">
          <a href="#home" data-nav-target="home">Home</a><span>/</span>
          <a href="#glass" data-nav-target="glass">Glass</a><span>/</span>
          <span aria-current="page">${cat.title}</span>
        </nav>
        <div class="row align-items-end g-4 mb-4">
          <div class="col-lg-7">
            <h1 class="font-editorial display-4 mb-2">${cat.title} <em class="italic-accent">Glass</em></h1>
            <p class="lead-copy mb-0">${cat.tagline}</p>
          </div>
          <div class="col-lg-5">
            <label class="glass-search">
              <i class="fas fa-search" aria-hidden="true"></i>
              <input type="search" placeholder="Search finishes, e.g. ${groups[0].toLowerCase()}" aria-label="Search ${cat.title.toLowerCase()} glass finishes">
            </label>
          </div>
        </div>
        <div class="filter-tabs glass-group-tabs mb-4">
          ${['All', ...groups].map((g, i) => `<button type="button" class="filter-btn${i ? '' : ' active'}" data-group="${g}" aria-pressed="${!i}">${g}</button>`).join('')}
        </div>
        <div class="row g-4">
          ${cat.finishes.map((f) => `
            <div class="col-xl-3 col-lg-4 col-6 glass-finish-item" data-group="${f.group}" data-search="${[f.name, f.group, f.desc, ...f.uses].join(' ').toLowerCase()}">
              <button type="button" class="glass-finish-card" data-finish="${f.id}">
                <span class="glass-finish-img"><img src="${glassImage(f)}" alt="${f.name} glass sample" loading="lazy" decoding="async"></span>
                <span class="glass-finish-bar"><span>${f.name}</span><small>${f.group}</small></span>
              </button>
            </div>
          `).join('')}
        </div>
        <p class="glass-empty text-center text-secondary py-5 mb-0" role="status" hidden>No finishes match your search. Try another word.</p>
        <div class="glass-siblings">
          <span>More glass</span>
          ${categories.filter((c) => c !== cat).map((c) => `<a href="#glass-${c.id}" data-nav-target="glass-${c.id}">${c.title} <i class="fas fa-arrow-right" aria-hidden="true"></i></a>`).join('')}
        </div>
      </div>
    </div>
  `;

  const input = page.querySelector('.glass-search input');
  const tabs = page.querySelectorAll('.glass-group-tabs .filter-btn');
  const items = page.querySelectorAll('.glass-finish-item');
  let group = 'All';

  const apply = () => {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    items.forEach((item) => {
      const match = (group === 'All' || item.dataset.group === group) && words.every((w) => item.dataset.search.includes(w));
      item.hidden = !match;
      if (match) shown += 1;
    });
    page.querySelector('.glass-empty').hidden = shown > 0;
  };

  input.addEventListener('input', apply);
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    group = tab.dataset.group;
    tabs.forEach((t) => {
      t.classList.toggle('active', t === tab);
      t.setAttribute('aria-pressed', String(t === tab));
    });
    apply();
  }));
  page.querySelectorAll('[data-finish]').forEach((card) => card.addEventListener('click', () => {
    openGlassFinish(cat.finishes.find((f) => f.id === card.dataset.finish), cat);
  }));
}

function openGlassFinish(finish, cat) {
  const modalEl = document.getElementById('specModal');
  const content = document.getElementById('specModalContent');
  if (!finish || !modalEl || !content) return;

  document.getElementById('specModalTitle').textContent = finish.name;
  content.innerHTML = `
    <img src="${glassImage(finish)}" class="img-fluid rounded border w-100 mb-3" alt="${finish.name} glass sample" decoding="async">
    <div class="small fw-semibold mb-2" style="color: var(--accent);">${cat.title} &bull; ${finish.group}</div>
    <p class="text-secondary mb-3">${finish.desc}</p>
    <div class="small fw-semibold mb-2">Works well for</div>
    <div class="d-flex flex-wrap gap-2 mb-4">${finish.uses.map((u) => `<span class="badge bg-light text-dark border fw-normal">${u}</span>`).join('')}</div>
    <button type="button" class="btn-arch-primary w-100" data-glass-quote>Ask About This Glass</button>
  `;
  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  content.querySelector('[data-glass-quote]').addEventListener('click', () => {
    modal.hide();
    openQuoteForService(`Glass Finish: ${finish.name}`);
  });
  modal.show();
}

/* ==========================================================================
   2C. TELESCOPIC GLASS PARTITION JOURNEY TIMELINE (pages/about.html)
   ========================================================================== */
function initJourneyTimeline() {
  const panes = document.querySelectorAll('.journey-glass-pane');
  if (!panes.length) return;

  panes.forEach((pane) => {
    const activate = () => {
      panes.forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-expanded', 'false');
      });
      pane.classList.add('active');
      pane.setAttribute('aria-expanded', 'true');
    };

    pane.addEventListener('click', activate);
    pane.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });
}

/* ==========================================================================
   3. RENDER SOLUTIONS CATALOG
   ========================================================================== */
function renderSolutions() {
  const container = document.getElementById('solutions-container');
  if (!container || typeof CubicData === 'undefined' || !CubicData.partitions) return;

  const renderCards = (items) => {
    container.innerHTML = items.slice(0, 3).map(item => `
      <div class="col-lg-4 col-md-6 mb-4 solution-card-item" data-category="${item.category}">
        <div class="arch-card partition-card h-100">
          <div class="partition-img-box">
            <img src="${item.image}" alt="${item.title}" class="partition-img" style="--img-pos: ${item.imagePos || 'center center'};" loading="lazy" decoding="async">
            <span class="partition-category-pill">${item.categoryLabel}</span>
          </div>
          <div class="partition-body">
            <h3 class="partition-title">${item.title}</h3>
            <p class="partition-subtitle">${item.subtitle}</p>
            <p class="partition-desc">${item.description}</p>

            <ul class="partition-features-list mb-0">
              ${item.features.map(f => `<li><i class="fas fa-check"></i><span>${f}</span></li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `).join('');
  };

  renderCards(CubicData.partitions);

  const filterBtns = document.querySelectorAll('[data-solution-filter]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-solution-filter');
      const filtered = filterVal === 'all'
        ? CubicData.partitions
        : CubicData.partitions.filter(p => p.category === filterVal);
      renderCards(filtered);
      updateStickyStackOffsets();
    });
  });
}

/* ==========================================================================
   4. RENDER TESTIMONIALS & FAQS
   ========================================================================== */
function renderTestimonials() {
  const container = document.getElementById('testimonials-container');
  if (!container || typeof CubicData === 'undefined' || !CubicData.testimonials || !CubicData.testimonials.length) return;

  const items = CubicData.testimonials;
  let activeIdx = 0;
  let autoTimer = null;

  container.innerHTML = `
    <div class="testimonial-stage" id="testimonial-stage">
      <div class="testimonial-slides-track">
        ${items.map((item, idx) => `
          <article class="testimonial-slide ${idx === 0 ? 'is-active' : ''}" data-slide-index="${idx}" aria-hidden="${idx === 0 ? 'false' : 'true'}">
            <div class="testimonial-quote-mark">&ldquo;</div>
            <blockquote class="testimonial-lead-quote">${item.quote}</blockquote>
            <div class="testimonial-owner-name">${item.author}</div>
            <div class="testimonial-owner-meta">${item.role} &bull; ${item.company}</div>
          </article>
        `).join('')}
      </div>

      <div class="testimonial-controls">
        <button type="button" class="testimonial-arrow-btn" id="testimonial-prev" aria-label="Previous client">
          <i class="fas fa-arrow-left"></i>
        </button>

        <div class="testimonial-dots" role="tablist" aria-label="Client testimonials">
          ${items.map((item, idx) => `
            <button type="button" class="testimonial-dot-btn ${idx === 0 ? 'is-active' : ''}" data-dot-index="${idx}" role="tab" aria-label="Testimonial ${idx + 1}: ${item.author}" aria-selected="${idx === 0 ? 'true' : 'false'}"></button>
          `).join('')}
        </div>

        <button type="button" class="testimonial-arrow-btn" id="testimonial-next" aria-label="Next client">
          <i class="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>
  `;

  const slides = container.querySelectorAll('.testimonial-slide');
  const dots = container.querySelectorAll('.testimonial-dot-btn');
  const stage = container.querySelector('#testimonial-stage');

  const showSlide = (nextIdx) => {
    activeIdx = (nextIdx + items.length) % items.length;
    slides.forEach((slide, idx) => {
      const isCurrent = idx === activeIdx;
      slide.classList.toggle('is-active', isCurrent);
      slide.setAttribute('aria-hidden', isCurrent ? 'false' : 'true');
    });
    dots.forEach((dot, idx) => {
      const isCurrent = idx === activeIdx;
      dot.classList.toggle('is-active', isCurrent);
      dot.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });
  };

  const startAutoRotate = () => {
    stopAutoRotate();
    autoTimer = setInterval(() => showSlide(activeIdx + 1), 4500);
  };

  const stopAutoRotate = () => {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  };

  const prevBtn = container.querySelector('#testimonial-prev');
  const nextBtn = container.querySelector('#testimonial-next');
  if (prevBtn) prevBtn.addEventListener('click', () => { showSlide(activeIdx - 1); startAutoRotate(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { showSlide(activeIdx + 1); startAutoRotate(); });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = Number(dot.getAttribute('data-dot-index'));
      if (!Number.isNaN(target)) {
        showSlide(target);
        startAutoRotate();
      }
    });
  });

  if (stage) {
    stage.addEventListener('mouseenter', stopAutoRotate);
    stage.addEventListener('mouseleave', startAutoRotate);
  }

  startAutoRotate();
}

function renderFAQs() {
  const container = document.getElementById('faq-accordion');
  if (!container || typeof CubicData === 'undefined' || !CubicData.faqs) return;

  container.innerHTML = CubicData.faqs.map((faq, idx) => `
    <div class="arch-faq-item ${idx === 0 ? 'is-open' : ''}">
      <button class="arch-faq-trigger" type="button" aria-expanded="${idx === 0 ? 'true' : 'false'}">
        <span>${faq.q}</span>
        <i class="fas fa-chevron-down arch-faq-icon" aria-hidden="true"></i>
      </button>
      <div class="arch-faq-panel">
        <div class="arch-faq-panel-inner">
          <div class="arch-faq-body">${faq.a}</div>
        </div>
      </div>
    </div>
  `).join('');

  const items = container.querySelectorAll('.arch-faq-item');
  items.forEach((item) => {
    const trigger = item.querySelector('.arch-faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      items.forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.arch-faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   6. CONTACT & NEWSLETTER FORMS
   ========================================================================== */
// Google Apps Script Web App URL for storing inquiries + email notification:
const INQUIRY_STORAGE_URL = 'https://script.google.com/macros/s/AKfycbxM2reMxuiZ22kRpQkOwuwA-K51Dijb-2_Pgpu7J6DwFFzDTgWnf8geZ4s-v5ELPHEX/exec';

function initContactForm() {
  const form = document.getElementById('contact-inquiry-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const value = (id) => document.getElementById(id).value.trim();
    const label = (id) => document.getElementById(id).selectedOptions[0].textContent.trim();

    const name = value('contact-name');
    const email = value('contact-email');
    const phone = value('contact-phone');
    if (!name || !email || !phone) return;

    const payload = {
      timestamp: new Date().toISOString(),
      name,
      email,
      phone,
      service: label('contact-project-type'),
      timeline: label('contact-timeline'),
      notes: value('contact-message')
    };

    const submitBtn = document.getElementById('contact-submit-btn') || form.querySelector('button[type="submit"]');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
    }

    try {
      if (INQUIRY_STORAGE_URL) {
        const isAppsScript = INQUIRY_STORAGE_URL.includes('script.google.com');
        const res = await fetch(INQUIRY_STORAGE_URL, {
          method: 'POST',
          mode: isAppsScript ? 'no-cors' : 'cors',
          headers: isAppsScript
            ? { 'Content-Type': 'text/plain;charset=utf-8' }
            : { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!isAppsScript && !res.ok) {
          throw new Error(`Submission failed (${res.status})`);
        }
      } else {
        // Local backup when INQUIRY_STORAGE_URL is not configured yet
        const saved = JSON.parse(localStorage.getItem('cubic_space_inquiries') || '[]');
        saved.push(payload);
        localStorage.setItem('cubic_space_inquiries', JSON.stringify(saved));
      }

      document.getElementById('inquiry-client-name').textContent = name;
      bootstrap.Modal.getOrCreateInstance(document.getElementById('inquirySuccessModal')).show();
      form.reset();
    } catch (err) {
      console.error('Error submitting inquiry:', err);
      alert('Unable to send inquiry right now. Please try again or call +91 63514 94026.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  });
}

function openQuoteForService(serviceName) {
  navigateToPage('contact');
  setTimeout(() => {
    const typeSelect = document.getElementById('contact-project-type');
    const msgBox = document.getElementById('contact-message');
    if (typeSelect) {
      const lower = serviceName.toLowerCase();
      if (lower.startsWith('glass finish')) {
        typeSelect.value = 'glass';
      } else if (lower.includes('shower')) {
        typeSelect.value = 'shower';
      } else if (lower.includes('office')) {
        typeSelect.value = 'office';
      } else if (lower.includes('synchronize')) {
        typeSelect.value = 'synchronize';
      } else if (lower.includes('telescopic')) {
        typeSelect.value = 'telescopic';
      } else if (lower.includes('folding')) {
        typeSelect.value = 'folding';
      } else if (lower.includes('invisible')) {
        typeSelect.value = 'invisible';
      } else if (lower.includes('shutter')) {
        typeSelect.value = 'shutters';
      } else if (lower.includes('wardrobe')) {
        typeSelect.value = 'wardrobe';
      } else if (lower.includes('railing')) {
        typeSelect.value = 'railing';
      } else if (lower.includes('mirror')) {
        typeSelect.value = 'mirror';
      } else if (lower.includes('public')) {
        typeSelect.value = 'public-washroom';
      } else {
        typeSelect.value = 'telescopic';
      }
    }
    if (msgBox) {
      msgBox.value = `I am interested in getting a consultation and quote for: ${serviceName}. Please contact me to schedule a survey.`;
    }
  }, 150);
}

/* ==========================================================================
   7. SCROLL EFFECTS
   ========================================================================== */
function initScrollEffects() {
  const navbar = document.querySelector('.custom-navbar');
  const floatingBar = document.querySelector('.floating-action-bar');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  let stickyRafId = null;
  const scheduleStickyUpdate = () => {
    if (stickyRafId !== null) return;
    stickyRafId = requestAnimationFrame(() => {
      stickyRafId = null;
      updateStickyStackOffsets();
    });
  };

  updateStickyStackOffsets();
  window.addEventListener('resize', scheduleStickyUpdate, { passive: true });
  window.addEventListener('load', scheduleStickyUpdate, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleStickyUpdate).catch(() => {});
  }
  document.addEventListener('load', (e) => {
    if (e.target && e.target.tagName === 'IMG') {
      scheduleStickyUpdate();
    }
  }, true);

  const faqAccordion = document.getElementById('faq-accordion');
  if (faqAccordion) {
    faqAccordion.addEventListener('click', () => {
      setTimeout(updateStickyStackOffsets, 460);
    });
  }

  const syncScrollControls = () => {
    const scrollPos = window.scrollY;
    const showBackTop = scrollPos > 300;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollPos > 30);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', showBackTop);
    }

    if (floatingBar) {
      floatingBar.classList.toggle('has-back-to-top', showBackTop);
    }
  };

  syncScrollControls();
  window.addEventListener('scroll', syncScrollControls, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   8. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
let scrollObserver = null;

function initScrollReveal() {
  if (!('IntersectionObserver' in window)) return;

  scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  refreshScrollReveal();
}

function refreshScrollReveal() {
  if (!scrollObserver) return;
  const targets = document.querySelectorAll('.page-view.active-page .arch-card, .page-view.active-page .series-card, .page-view.active-page .testimonial-stage, .page-view.active-page .stat-item');
  targets.forEach((el, idx) => {
    if (!el.classList.contains('is-visible')) {
      el.classList.add('reveal-item');
      el.style.transitionDelay = `${(idx % 3) * 70}ms`;
      scrollObserver.observe(el);
    }
  });
}

/* ==========================================================================
   9. RESPONSIVE STICKY STACKING OFFSET CALCULATOR (MOBILE + DESKTOP)
   ========================================================================== */
function updateStickyStackOffsets() {
  const nav = document.querySelector('.custom-navbar');
  const navHeight = nav ? nav.offsetHeight : 76;
  const vh = window.innerHeight;

  document.querySelectorAll('.page-view.active-page .stack-sticky').forEach((el) => {
    if (el.classList.contains('hero-section')) {
      el.style.top = '0px';
      return;
    }

    const maxVisible = vh - navHeight;
    if (el.offsetHeight > maxVisible) {
      el.style.top = `${vh - el.offsetHeight}px`;
    } else {
      el.style.top = `${navHeight}px`;
    }
  });
}
