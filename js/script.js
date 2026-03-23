/* ================================================================
   script.js — IbraTech Portfolio Main JS
   ================================================================ */

/* ── 1. LOADING SCREEN (shows only once per session) ── */
(function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Show loader only once using localStorage
  const seen = localStorage.getItem('ibratech_loaded');
  if (seen) {
    loader.style.display = 'none';
    return;
  }

  // Animate then hide
  setTimeout(() => {
    loader.classList.add('hide');
    // After transition, mark as seen and remove from DOM
    setTimeout(() => {
      loader.style.display = 'none';
      localStorage.setItem('ibratech_loaded', '1');
    }, 900);
  }, 2400);
})();


/* ── 2. DARK MODE ── */
(function initTheme() {
  // Read saved preference or default to light
  const saved = localStorage.getItem('ibratech_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);

  window.toggleTheme = function () {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('ibratech_theme', next);
  };
})();


/* ── 3. NAVBAR ── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  // Scroll shadow
  window.addEventListener('scroll', () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  // Hamburger toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    // Close when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Highlight active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();


/* ── 4. SCROLL REVEAL (Intersection Observer) ──
   Exported as a named function so initProjects can call it
   again after dynamically adding cards to the DOM.           */
function initReveal(scopeEl) {
  const root = scopeEl || document;
  const targets = root.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Stagger siblings in the same parent
        const siblings = entry.target.parentElement
          ? entry.target.parentElement.querySelectorAll('.reveal, .reveal-left, .reveal-right')
          : [];
        let idx = 0;
        siblings.forEach((s, index) => { if (s === entry.target) idx = index; });

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  targets.forEach(el => observer.observe(el));
}

// Run on page-load elements immediately
initReveal();


/* ── 5. HERO SLIDESHOW ── */
(function initSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  let current = 0;
  slides[0].classList.add('active');

  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
})();


/* ── 6. ANIMATED COUNTERS ── */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 1800;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();


/* ── 7. SKILL BARS ── */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar[data-width]');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.getAttribute('data-width');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(b => observer.observe(b));
})();


/* ── 8. PROJECTS (Dynamic Render + Modal) ── */
(function initProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid || typeof PROJECTS === 'undefined') return;

  // ── Render all project cards ──
  grid.innerHTML = PROJECTS.map(p => `
    <div class="project-card" data-id="${p.id}" tabindex="0" role="button"
         aria-label="View ${p.title} details">
      <div class="project-img">
        ${p.image
          ? `<img src="${p.image}" alt="${p.title}" loading="lazy">`
          : `<span>${p.emoji}</span>`}
        <div class="project-img-overlay"></div>
        <span class="project-category">${p.category}</span>
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="project-tags">
          ${p.tech.map(t => `<span class="project-tag">${t}</span>`).join('')}
          <span class="project-tag" style="background:rgba(34,197,94,0.1);border-color:rgba(34,197,94,0.4);color:#22c55e;">${p.status}</span>
        </div>
        <div class="project-footer">
          <span class="project-btn">View Details →</span>
          <span style="font-size:0.78rem;color:var(--text-sub);font-family:var(--font-mono)">${p.year}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Cards are visible by default (no reveal class).
  // Apply a staggered entrance via CSS animation directly.
  grid.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(32px)';
    card.style.transition = `opacity 0.55s ease ${i * 90}ms, transform 0.55s cubic-bezier(0.25,0.8,0.25,1) ${i * 90}ms`;
    // Small delay so the browser paints the initial state first
    requestAnimationFrame(() => requestAnimationFrame(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }));
  });

  // ── Modal ──
  const modal = document.getElementById('project-modal');
  const modalInner = document.getElementById('modal-inner');

  function openModal(id) {
    const p = PROJECTS.find(x => x.id === id);
    if (!p || !modal) return;

    modalInner.innerHTML = `
      <button class="modal-close" id="close-modal" aria-label="Close">✕</button>
      <div class="modal-img">
        ${p.image
          ? `<img src="${p.image}" alt="${p.title}">`
          : `<span style="font-size:5rem">${p.emoji}</span>`}
      </div>
      <div class="modal-content">
        <p class="modal-meta">${p.category} &nbsp;·&nbsp; ${p.year} &nbsp;·&nbsp; ${p.status}</p>
        <h2 class="modal-title">${p.title}</h2>
        <div class="modal-body">
          <p>${p.description}</p>
          <h4>🎯 The Problem</h4>
          <p>${p.problem}</p>
          <h4>💡 The Solution</h4>
          <p>${p.solution}</p>
          <h4>🛠 Tech Stack</h4>
          <div class="project-tags" style="margin-top:0.5rem">
            ${p.tech.map(t => `<span class="project-tag">${t}</span>`).join('')}
          </div>
          <div style="display:flex;gap:1rem;margin-top:1.5rem;flex-wrap:wrap">
            ${p.link && p.link !== '#'
              ? `<a href="${p.link}" target="_blank" class="btn btn-gold" style="font-size:0.85rem">🔗 Live Demo</a>`
              : ''}
            ${p.github && p.github !== '#'
              ? `<a href="${p.github}" target="_blank" class="btn btn-outline" style="font-size:0.85rem">⚙️ GitHub</a>`
              : ''}
          </div>
        </div>
      </div>
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    document.getElementById('close-modal').addEventListener('click', closeModal);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Delegate click events to project cards
  grid.addEventListener('click', e => {
    const card = e.target.closest('.project-card');
    if (card) openModal(parseInt(card.dataset.id));
  });
  grid.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const card = e.target.closest('.project-card');
      if (card) openModal(parseInt(card.dataset.id));
    }
  });

  // Close on overlay click
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });
  }
})();


/* ── 9. CERTIFICATES MODAL ── */
(function initCertModal() {
  const certGrid = document.querySelector('.certs-grid');
  const modal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('cert-modal-img');
  const modalName = document.getElementById('cert-modal-name');
  const closeBtn = document.getElementById('close-cert-modal');

  if (!certGrid || !modal) return;

  certGrid.addEventListener('click', e => {
    const card = e.target.closest('.cert-card');
    if (!card) return;

    const name = card.querySelector('.cert-name')?.textContent || '';
    const imgSrc = card.querySelector('.cert-img img')?.src || '';
    const emoji = card.querySelector('.cert-img span')?.textContent || '🏆';

    if (modalImg) {
      modalImg.innerHTML = imgSrc
        ? `<img src="${imgSrc}" alt="${name}" style="max-width:100%;border-radius:8px;">`
        : `<span style="font-size:6rem">${emoji}</span>`;
    }
    if (modalName) modalName.textContent = name;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  if (closeBtn) closeBtn.addEventListener('click', () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  });
  if (modal) modal.addEventListener('click', e => {
    if (e.target === modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
})();


/* ── 10. CONTACT FORM ── */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const original = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.disabled = true;
    btn.style.background = '#22c55e';
    btn.style.color = '#fff';

    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      btn.style.background = '';
      btn.style.color = '';
      form.reset();
    }, 3500);
  });
})();


/* ── 11. SMOOTH PARALLAX ── */
(function initParallax() {
  const heroContent = document.querySelector('.hero-content');
  if (!heroContent) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroContent.style.transform = `translateY(${y * 0.3}px)`;
    heroContent.style.opacity = `${1 - y / 600}`;
  }, { passive: true });
})();