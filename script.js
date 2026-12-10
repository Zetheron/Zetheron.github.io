(function () {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const siteHeader = document.getElementById('siteHeader');
  const scrollLine = document.getElementById('scrollLine');
  const themeToggle = document.getElementById('themeToggle');
  const themeText = document.getElementById('themeText');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const showreelStage = document.getElementById('showreelStage');
  const marqueeTrack = document.getElementById('marqueeTrack');
  const scrubText = document.getElementById('scrubText');
  const caseCursor = document.getElementById('caseCursor');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailLabel = document.getElementById('copyEmailLabel');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const wibClock = document.getElementById('wibClock');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 1. Clone text for dual-layer Outcrowd rolling links
  document.querySelectorAll('.roll-link span').forEach((span) => {
    span.setAttribute('data-clone', span.textContent || '');
  });

  // 2. Theme Toggle (Default Dark Outcrowd Studio, switchable to High-Contrast Light)
  function setTheme(mode) {
    root.setAttribute('data-theme', mode);
    if (themeText) {
      themeText.textContent = mode === 'dark' ? 'TERANG' : 'GELAP';
    }
  }

  const savedTheme = localStorage.getItem('outcrowd-rp-theme');
  setTheme(savedTheme || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
      localStorage.setItem('outcrowd-rp-theme', next);
    });
  }

  // 3. Live Jakarta WIB Clock
  function tickClock() {
    if (!wibClock) return;
    try {
      const formatted = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      wibClock.textContent = `${formatted} WIB`;
    } catch {
      wibClock.textContent = 'UTC+7';
    }
  }
  tickClock();
  setInterval(tickClock, 30000);

  // 4. Mobile Menu
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? 'TUTUP' : 'MENU';
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = 'MENU';
      });
    });
  }

  // 5. Split-Line Masked Reveals, Fade Blocks & Metric Counters
  const lineContainers = document.querySelectorAll('.hero-display, .section-display, .contact-giant');
  const fadeBlocks = document.querySelectorAll('[data-fade]');
  const counters = document.querySelectorAll('[data-counter]');

  function runCounter(el) {
    if (el.dataset.done === '1') return;
    el.dataset.done = '1';

    const target = parseFloat(el.dataset.counter || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';

    if (reducedMotion) {
      el.textContent = `${target.toFixed(decimals)}${suffix}`;
      return;
    }

    const duration = 950;
    const start = performance.now();

    function frame(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    }
    requestAnimationFrame(frame);
  }

  if (!reducedMotion && 'IntersectionObserver' in window) {
    const inViewObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' }
    );

    lineContainers.forEach((el) => inViewObserver.observe(el));
    fadeBlocks.forEach((el) => inViewObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => counterObserver.observe(el));
  } else {
    lineContainers.forEach((el) => el.classList.add('is-inview'));
    fadeBlocks.forEach((el) => el.classList.add('is-inview'));
  }

  // 6. Prepare Scroll-Scrubbed Manifesto Words
  let scrubWords = [];
  if (scrubText && !reducedMotion) {
    const rawWords = (scrubText.textContent || '').trim().split(/\s+/);
    scrubText.innerHTML = rawWords
      .map((w) => `<span class="scrub-word" style="opacity:0.24">${w}</span>`)
      .join(' ');
    scrubWords = Array.from(scrubText.querySelectorAll('.scrub-word'));
  }

  // 7. Unified Scroll Engine (Smart Navbar, Reading Line, Expanding Showreel, Parallax, Word Scrub)
  let lastScrollY = window.scrollY || 0;
  let scrollVelocity = 0;
  let scrollTicking = false;
  const parallaxItems = document.querySelectorAll('[data-parallax]');

  function onScrollFrame() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const vh = window.innerHeight || 1;
    const docH = document.documentElement.scrollHeight - vh;

    // Header hide on down-scroll, reveal on up-scroll
    if (siteHeader) {
      const delta = y - lastScrollY;
      scrollVelocity = delta;
      if (y > 140 && delta > 6) {
        siteHeader.classList.add('is-hidden');
      } else if (delta < -6 || y <= 140) {
        siteHeader.classList.remove('is-hidden');
      }
    }
    lastScrollY = y;

    // Reading progress hairline
    if (scrollLine) {
      const progress = docH > 0 ? Math.min(Math.max(y / docH, 0), 1) : 0;
      scrollLine.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (!reducedMotion) {
      // Scroll-expanding Showreel stage (0.92 -> 1.00)
      if (showreelStage) {
        const rect = showreelStage.getBoundingClientRect();
        const enterRatio = Math.min(Math.max((vh - rect.top) / (vh * 0.85), 0), 1);
        const scale = 0.92 + enterRatio * 0.08;
        showreelStage.style.transform = `scale(${scale.toFixed(4)})`;
      }

      // Subtle vertical parallax on Case Study inner frames
      parallaxItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const speed = parseFloat(item.getAttribute('data-parallax') || '0.06');
          const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) * -speed;
          item.style.transform = `translate3d(0, ${centerOffset.toFixed(1)}px, 0)`;
        }
      });

      // Scroll-scrubbed Manifesto words illumination
      if (scrubText && scrubWords.length > 0) {
        const rect = scrubText.getBoundingClientRect();
        const startPoint = vh * 0.82;
        const endPoint = vh * 0.28;
        const totalProg = (startPoint - rect.top) / (startPoint - endPoint);
        const clamped = Math.min(Math.max(totalProg, 0), 1);
        const activeCount = Math.floor(clamped * scrubWords.length);

        scrubWords.forEach((wordEl, idx) => {
          wordEl.style.opacity = idx <= activeCount ? '1' : '0.24';
        });
      }
    }

    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        requestAnimationFrame(onScrollFrame);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  onScrollFrame();

  // 8. Continuous Seamless Marquee Loop (Reactive to scroll velocity)
  if (marqueeTrack && !reducedMotion) {
    let offset = 0;
    let baseSpeed = 0.65;

    function animateMarquee() {
      const halfWidth = marqueeTrack.scrollWidth / 2;
      const boost = Math.min(Math.abs(scrollVelocity) * 0.08, 2.8);
      offset -= baseSpeed + boost;
      scrollVelocity *= 0.9;

      if (Math.abs(offset) >= halfWidth && halfWidth > 0) {
        offset = 0;
      }
      marqueeTrack.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      requestAnimationFrame(animateMarquee);
    }
    requestAnimationFrame(animateMarquee);
  }

  // 9. Custom Smooth Cursor Follower on Case Studies & Magnetic Buttons
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer && !reducedMotion && caseCursor) {
    let mouseX = 0;
    let mouseY = 0;
    let curX = 0;
    let curY = 0;
    let cursorActive = false;

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      },
      { passive: true }
    );

    function renderCursor() {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      if (cursorActive) {
        caseCursor.style.left = `${curX.toFixed(1)}px`;
        caseCursor.style.top = `${curY.toFixed(1)}px`;
      }
      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    document.querySelectorAll('[data-case-card]').forEach((card) => {
      card.addEventListener('mouseenter', () => {
        cursorActive = true;
        caseCursor.classList.add('is-active');
      });
      card.addEventListener('mouseleave', () => {
        cursorActive = false;
        caseCursor.classList.remove('is-active');
      });
    });

    // Subtle Magnetic Pull on Primary Buttons
    document.querySelectorAll('.btn-magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  // 10. Interactive Services Accordion
  document.querySelectorAll('.service-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest('.service-item');
      const panel = trigger.nextElementSibling;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      const next = !isOpen;

      trigger.setAttribute('aria-expanded', String(next));
      if (parent) parent.classList.toggle('is-open', next);
      if (panel) panel.setAttribute('aria-hidden', String(!next));
    });
  });

  // 11. Scroll-Spy Active Nav State
  const sections = document.querySelectorAll('[data-section]');
  const navMap = new Map();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    navMap.set(a.getAttribute('data-nav'), a);
  });

  if ('IntersectionObserver' in window && sections.length > 0) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute('data-section');
            navMap.forEach((link, id) => {
              link.classList.toggle('is-active', id === key);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  // 12. Copy Email Button
  if (copyEmailBtn && copyEmailLabel) {
    const email = copyEmailBtn.getAttribute('data-email') || 'zetheron.id@gmail.com';
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyEmailLabel.textContent = 'Email tersalin!';
        copyEmailLabel.setAttribute('data-text', 'Email tersalin!');
        setTimeout(() => {
          copyEmailLabel.textContent = email;
          copyEmailLabel.setAttribute('data-text', email);
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 13. Project Inquiry Form
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const service = String(fd.get('service') || '').trim();
      const budget = String(fd.get('budget') || '').trim();
      const message = String(fd.get('message') || '').trim();

      const subject = encodeURIComponent(`[Brief Proyek] ${service} — ${name}`);
      const body = encodeURIComponent(
        `Halo Zetheron,\n\nNama: ${name}\nEmail: ${email}\nKebutuhan: ${service}\nTimeline: ${budget}\n\nRingkasan Proyek:\n${message}`
      );

      formStatus.textContent = 'Menyiapkan draf email proyek Anda...';
      window.location.href = `mailto:zetheron.id@gmail.com?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }
})();
