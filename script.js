(function () {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const siteHeader = document.getElementById('siteHeader');
  const scrollLine = document.getElementById('scrollLine');
  const langToggle = document.getElementById('langToggle');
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
  const metaDescription = document.getElementById('metaDescription');
  const wibClock = document.getElementById('wibClock');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ==========================================================================
  // 1. Bilingual Dictionary (Indonesian & English)
  // ==========================================================================
  const TRANSLATIONS = {
    id: {
      page_title: 'Zetheron — Independent Mobile & Web Developer',
      meta_desc:
        'Independent Mobile & Web Developer di Jakarta. Membangun aplikasi Android berbasis Flutter & Dart serta antarmuka web modern berkinerja tinggi.',
      skip_link: 'Lewati ke konten utama',
      cursor_view: 'LIHAT DETAIL \u2197',
      brand_aria: 'Zetheron Beranda',
      nav_aria: 'Navigasi Utama',
      nav_work: 'Karya',
      nav_services: 'Layanan',
      nav_approach: 'Pendekatan',
      nav_contact: 'Kontak',
      lang_aria: 'Ganti bahasa ke Inggris',
      theme_aria: 'Ganti tema tampilan',
      theme_light: 'TERANG',
      theme_dark: 'GELAP',
      header_cta: 'Mulai Proyek',
      menu_aria: 'Buka atau tutup menu navigasi',
      menu_open: 'MENU',
      menu_close: 'TUTUP',

      hero_index: '(00) INDEPENDENT MOBILE & WEB DEVELOPER',
      hero_status: 'TERBUKA UNTUK PROYEK BARU',
      hero_aria: 'Membangun aplikasi mobile dan web tajam, cepat, dan terstruktur.',
      hero_l1: 'Membangun aplikasi',
      hero_l2: 'mobile &amp; web <em class="accent-word">tajam</em>,',
      hero_l3: 'cepat, & terstruktur.',
      hero_lead:
        'Saya merancang dan menulis kode aplikasi Android berbasis Flutter serta antarmuka web modern berkinerja tinggi\u2014menggabungkan presisi tipografi, gerak interaktif 60fps yang mulus, dan arsitektur kode yang bersih tanpa bloat.',
      hero_cta: 'Diskusikan Proyek',
      copy_tag: 'SALIN',
      email_copied: 'Email tersalin!',

      reel_top_l: 'INTERACTIVE BUILD REEL \u2014 MOBILE & WEB',
      reel_top_r: '60 FPS MOTION \u2022 TARGET LCP < 1.0S',
      reel_aria: 'Pratinjau sistem antarmuka interaktif',
      reel_main_kicker: 'ARSITEKTUR MOBILE & WEB',
      reel_metric_unit: 'TARGET SKOR PERFORMA LIGHTHOUSE',
      reel_side_kicker: 'KAPABILITAS INTI',
      reel_live: 'Kode semantik bersih tanpa dependensi berat',

      marquee_aria: 'Keahlian Utama',
      mq_1: 'FLUTTER & DART',
      mq_2: 'MATERIAL 3 UI',
      mq_3: 'OFFLINE-FIRST APPS',
      mq_4: 'ARSITEKTUR WEB',
      mq_5: 'INTERACTIVE MOTION',
      mq_6: 'PERFORMA & AKSESIBILITAS',

      work_index: '(01) KARYA & EKSPLORASI',
      work_h_l1: 'Produk rilis nyata',
      work_h_l2: '& eksplorasi antarmuka.',

      c1_head: 'ZETTASK // ANDROID PRODUCTIVITY',
      c1_art_title: 'Timeline Harian & To-Do List Offline-First.',
      c1_m1_label: 'ARSITEKTUR DATA',
      c1_m1_val: '100% Lokal',
      c1_m2_label: 'INTEGRASI',
      c1_m2_val: 'Kalender & Notifikasi',
      c1_desc:
        'Aplikasi offline-first daily timeline & to-do list untuk Android berbasis Flutter & Dart dengan desain Material 3, pengingat lokal, dan integrasi kalender perangkat.',
      c1_repo_label: 'REPOSITORI SUMBER:',

      c2_head: 'ZETHERON // WEB ARCHITECTURE',
      c2_foot: 'Dual-Theme \u2022 Bilingual ID/EN \u2022 60fps Motion',
      c2_desc:
        'Arsitektur landing page portofolio zero-framework dengan performa tinggi, dual theme, dan sistem animasi kinetik berbasis Vanilla JS & Modern CSS.',

      c3_kicker: 'CONCEPT / LAB \u2014 WEB PRODUCTIVITY & UMKM MICRO-TOOLS',
      c3_art_title:
        'Eksplorasi konsep antarmuka perkakas mikro web dengan fokus kecepatan muat instan dan aksesibilitas tinggi.',
      c3_s1_label: 'STATUS',
      c3_s2_label: 'FOKUS UTAMA',
      c3_s2_val: 'Cepat & Aksesibel',
      c3_title: 'Web Productivity & UMKM Micro-Tools',
      c3_desc:
        'Eksplorasi konsep UI dan purwarupa utilitas web ringan untuk kebutuhan operasional harian\u2014terbuka untuk dikustomisasi menjadi produk bisnis Anda.',

      app_index: '(02) PENDEKATAN KERJA',
      manifesto_text:
        'Produk digital yang hebat bukan sekadar kumpulan efek visual. Ia harus memuat dalam hitungan milidetik, terasa intuitif sejak sentuhan pertama, dan dibangun di atas kode bersih yang sepenuhnya menjadi milik Anda.',
      m1_cap: 'Target waktu muat halaman inti (Largest Contentful Paint)',
      m2_cap: 'Hak penuh atas kode sumber & repositori Git diserahkan ke klien',
      m3_cap: 'Respon komunikasi langsung tanpa perantara agensi',

      srv_index: '(03) LAYANAN & KAPABILITAS',
      srv_h_l1: 'Eksekusi menyeluruh',
      srv_h_l2: 'dari konsep ke produksi.',

      s1_name: 'Interactive Landing Page & Website Portofolio',
      s1_dur: '1\u20133 MINGGU',
      s1_desc:
        'Perancangan dan pengembangan halaman web produk, profil bisnis, atau portofolio kustom tanpa template lambat\u2014mengutamakan kecepatan muat, tipografi tajam, animasi transisi yang mulus, dan struktur SEO teknis yang rapi.',
      s1_d1: 'Arsitektur Konten & Tata Letak Responsif',
      s1_d2: 'Semantic HTML5, Modern CSS, & Vanilla JS',
      s1_d3: 'Sistem Dual-Theme & Gerak Interaktif 60fps',
      s1_d4: 'Optimasi Core Web Vitals & SEO Teknis',

      s2_name: 'Aplikasi Mobile Android (Flutter & Dart)',
      s2_dur: '3\u20136 MINGGU',
      s2_desc:
        'Pembangunan aplikasi Android modern dari MVP hingga siap rilis menggunakan Flutter & Dart dengan sistem desain Material 3, arsitektur offline-first yang andal, notifikasi lokal, dan integrasi fitur perangkat.',
      s2_d1: 'Flutter & Dart Modular Architecture',
      s2_d2: 'Antarmuka Material 3 Terang & Gelap',
      s2_d3: 'Penyimpanan Lokal Offline-First',
      s2_d4: 'Build APK / App Bundle Siap Rilis',

      s3_name: 'Antarmuka Web Kustom & Micro-Tools',
      s3_dur: '2\u20134 MINGGU',
      s3_desc:
        'Pembuatan perkakas web ringan, kalkulator operasional, maupun antarmuka produktivitas terfokus yang langsung menjawab kebutuhan pengguna tanpa ketergantungan framework berlebihan.',
      s3_d1: 'Komponen Antarmuka Modular & Aksesibel',
      s3_d2: 'Manajemen State Ringan & Penyimpanan Lokal',
      s3_d3: 'Integrasi REST API & Format Ekspor Data',
      s3_d4: 'Responsif Presisi di Desktop & Ponsel',

      s4_name: 'Audit Performa, Refactoring UI, & Aksesibilitas',
      s4_dur: '1\u20132 MINGGU',
      s4_desc:
        'Penanganan langsung untuk halaman web atau antarmuka aplikasi yang terasa berat di perangkat seluler: memangkas aset dan skrip berlebih, merapikan struktur kode, serta meningkatkan keterbacaan sesuai standar WCAG.',
      s4_d1: 'Audit Render, Aset, & Beban Skrip',
      s4_d2: 'Refactoring Struktur HTML/CSS/JS & Widget',
      s4_d3: 'Perbaikan Kontras Warna & Navigasi Keyboard',
      s4_d4: 'Dokumentasi Perubahan via Git',

      wf_index: '(04) ALUR KERJA',
      wf_heading: 'Kolaborasi langsung tanpa birokrasi agensi.',
      prin_kicker: 'STANDAR EKSEKUSI // ENGINEERING PRINCIPLES',
      prin_1: 'Kode bersih dari nol\u2014tanpa template lambat atau dependensi berlebih.',
      prin_2: 'Kontras tinggi (WCAG AA+), responsif, dan teruji di perangkat nyata.',
      prin_3: 'Serah terima penuh kode sumber dan riwayat repositori via Git.',

      wf1_num: 'TAHAP 01',
      wf1_title: 'Penyelarasan Target & Spesifikasi',
      wf1_desc:
        'Diskusi terfokus untuk memetakan sasaran produk, cakupan fitur inti, jadwal rilis bertahap, serta estimasi pengerjaan yang transparan sejak awal.',
      wf2_num: 'TAHAP 02',
      wf2_title: 'Arah Visual, Struktur, & Prototipe Interaksi',
      wf2_desc:
        'Menyusun hierarki tipografi, tata letak antarmuka, dan rasa gerak langsung pada kode prototipe agar pengalaman nyata dapat diuji lebih dini.',
      wf3_num: 'TAHAP 03',
      wf3_title: 'Pengembangan Produksi & Pratinjau Berkala',
      wf3_desc:
        'Penulisan kode terstruktur disertai pembaruan tautan staging atau build APK berkala sehingga Anda dapat memantau progres langsung dari perangkat Anda.',
      wf4_num: 'TAHAP 04',
      wf4_title: 'Rilis, Serah Terima Git, & Dukungan Pasca-Rilis',
      wf4_desc:
        'Deployment akhir, penyerahan penuh hak kode sumber & repositori Git kepada Anda, dilengkapi panduan teknis dan pendampingan pasca-peluncuran.',

      ct_index: '(05) MULAI KOLABORASI',
      ct_h_l1: 'Punya ide produk?',
      ct_h_l2: '<em class="accent-word">Mari wujudkan.</em>',
      ct_intro:
        'Kirimkan ringkasan singkat mengenai ide aplikasi Android, kebutuhan website, atau proyek yang ingin ditingkatkan. Saya membalas setiap pesan secara langsung dalam waktu kurang dari 24 jam.',
      ct_email_label: 'SUREL LANGSUNG',
      ct_github_label: 'GITHUB & REPOSITORI',

      f_name_label: 'NAMA LENGKAP',
      f_name_ph: 'Nama Anda',
      f_email_label: 'ALAMAT EMAIL',
      f_email_ph: 'nama@domain.com',
      f_srv_label: 'JENIS KEBUTUHAN',
      f_srv_1: 'Interactive Landing Page / Website',
      f_srv_2: 'Aplikasi Android (Flutter & Dart)',
      f_srv_3: 'Antarmuka Web Kustom / Micro-Tools',
      f_srv_4: 'Audit Performa & Refactoring UI',
      f_time_label: 'ESTIMASI TIMELINE',
      f_time_1: 'Segera (Bulan Ini)',
      f_time_2: '1 \u2013 2 Bulan ke Depan',
      f_time_3: 'Fleksibel / Diskusi Awal',
      f_msg_label: 'RINGKASAN PROYEK',
      f_msg_ph: 'Ceritakan tujuan produk, fitur utama, atau tantangan antarmuka Anda saat ini...',
      f_submit: 'Kirim Brief Proyek',
      form_preparing: 'Menyiapkan draf email proyek Anda...',

      mail_subject_prefix: '[Brief Proyek]',
      mail_greeting: 'Halo Zetheron,',
      mail_name: 'Nama',
      mail_email: 'Email',
      mail_service: 'Kebutuhan',
      mail_timeline: 'Timeline',
      mail_summary: 'Ringkasan Proyek',

      footer_role: 'INDEPENDENT MOBILE & WEB DEVELOPER',
      footer_top: 'KEMBALI KE ATAS \u2191'
    },

    en: {
      page_title: 'Zetheron — Independent Mobile & Web Developer',
      meta_desc:
        'Independent Mobile & Web Developer based in Jakarta. Building Flutter & Dart Android apps alongside high-performance modern web interfaces.',
      skip_link: 'Skip to main content',
      cursor_view: 'VIEW DETAILS \u2197',
      brand_aria: 'Zetheron Home',
      nav_aria: 'Primary Navigation',
      nav_work: 'Work',
      nav_services: 'Services',
      nav_approach: 'Approach',
      nav_contact: 'Contact',
      lang_aria: 'Switch language to Indonesian',
      theme_aria: 'Toggle color theme',
      theme_light: 'LIGHT',
      theme_dark: 'DARK',
      header_cta: 'Start a Project',
      menu_aria: 'Toggle navigation menu',
      menu_open: 'MENU',
      menu_close: 'CLOSE',

      hero_index: '(00) INDEPENDENT MOBILE & WEB DEVELOPER',
      hero_status: 'AVAILABLE FOR NEW PROJECTS',
      hero_aria: 'Engineering sharp, fast mobile and web digital products.',
      hero_l1: 'Engineering sharp,',
      hero_l2: '<em class="accent-word">fast</em> mobile &amp; web',
      hero_l3: 'digital products.',
      hero_lead:
        'I design and build Flutter-powered Android applications alongside high-performance web interfaces\u2014combining crisp typographic hierarchy, fluid 60fps interactive motion, and clean, zero-bloat code.',
      hero_cta: 'Discuss a Project',
      copy_tag: 'COPY',
      email_copied: 'Email copied!',

      reel_top_l: 'INTERACTIVE BUILD REEL \u2014 MOBILE & WEB',
      reel_top_r: '60 FPS MOTION \u2022 TARGET LCP < 1.0S',
      reel_aria: 'Interactive interface system preview',
      reel_main_kicker: 'MOBILE & WEB ARCHITECTURE',
      reel_metric_unit: 'TARGET LIGHTHOUSE PERFORMANCE SCORE',
      reel_side_kicker: 'CORE CAPABILITIES',
      reel_live: 'Zero-bloat semantic code with clean architecture',

      marquee_aria: 'Core Capabilities',
      mq_1: 'FLUTTER & DART',
      mq_2: 'MATERIAL 3 UI',
      mq_3: 'OFFLINE-FIRST APPS',
      mq_4: 'WEB ARCHITECTURE',
      mq_5: 'INTERACTIVE MOTION',
      mq_6: 'PERFORMANCE & ACCESSIBILITY',

      work_index: '(01) SELECTED WORK & LAB',
      work_h_l1: 'Shipped products',
      work_h_l2: '& interface explorations.',

      c1_head: 'ZETTASK // ANDROID PRODUCTIVITY',
      c1_art_title: 'Offline-First Daily Timeline & To-Do List.',
      c1_m1_label: 'DATA ARCHITECTURE',
      c1_m1_val: '100% Local',
      c1_m2_label: 'INTEGRATION',
      c1_m2_val: 'Calendar & Reminders',
      c1_desc:
        'Offline-first Android daily timeline & to-do list app built with Flutter & Dart, featuring Material 3 design, local reminders, and native device calendar integration.',
      c1_repo_label: 'SOURCE REPOSITORY:',

      c2_head: 'ZETHERON // WEB ARCHITECTURE',
      c2_foot: 'Dual-Theme \u2022 Bilingual ID/EN \u2022 60fps Motion',
      c2_desc:
        'High-performance zero-framework portfolio landing page system featuring dual themes and kinetic motion architecture built purely with Vanilla JS & Modern CSS.',

      c3_kicker: 'CONCEPT / LAB \u2014 WEB PRODUCTIVITY & SME MICRO-TOOLS',
      c3_art_title:
        'Interface explorations for lightweight web micro-tools engineered around instant load times and high accessibility.',
      c3_s1_label: 'STATUS',
      c3_s2_label: 'PRIMARY FOCUS',
      c3_s2_val: 'Fast & Accessible',
      c3_title: 'Web Productivity & SME Micro-Tools',
      c3_desc:
        'UI concept explorations and lightweight web utility prototypes for everyday operational workflows\u2014ready to be tailored into custom tools for your business.',

      app_index: '(02) ENGINEERING APPROACH',
      manifesto_text:
        'Great digital products are more than visual effects. They must load in milliseconds, feel intuitive from the very first tap, and stand on clean, maintainable code that belongs entirely to you.',
      m1_cap: 'Target core page load time (Largest Contentful Paint)',
      m2_cap: 'Full source code & Git repository ownership handed over to clients',
      m3_cap: 'Direct developer communication response with zero agency middlemen',

      srv_index: '(03) SERVICES & CAPABILITIES',
      srv_h_l1: 'End-to-end execution',
      srv_h_l2: 'from concept to release.',

      s1_name: 'Interactive Landing Pages & Portfolio Websites',
      s1_dur: '1\u20133 WEEKS',
      s1_desc:
        'Custom design and development for product launches, company profiles, or tailored portfolios free from sluggish templates\u2014prioritizing fast load times, sharp typography, fluid transitions, and technical SEO.',
      s1_d1: 'Content Architecture & Responsive Layout',
      s1_d2: 'Semantic HTML5, Modern CSS, & Vanilla JS',
      s1_d3: 'Dual-Theme System & 60fps Interactive Motion',
      s1_d4: 'Core Web Vitals & Technical SEO Tuning',

      s2_name: 'Android Mobile Applications (Flutter & Dart)',
      s2_dur: '3\u20136 WEEKS',
      s2_desc:
        'End-to-end Android app development from MVP to production using Flutter & Dart with Material 3 UI, reliable offline-first local storage, scheduled notifications, and native device integration.',
      s2_d1: 'Flutter & Dart Modular Architecture',
      s2_d2: 'Light & Dark Material 3 Interface',
      s2_d3: 'Offline-First Local Data Persistence',
      s2_d4: 'Release-Ready APK / App Bundle Builds',

      s3_name: 'Custom Web Interfaces & Micro-Tools',
      s3_dur: '2\u20134 WEEKS',
      s3_desc:
        'Focused web utilities, operational calculators, and lightweight productivity interfaces built to solve everyday workflows without bloated framework overhead.',
      s3_d1: 'Modular & Accessible UI Components',
      s3_d2: 'Lightweight State & Browser Persistence',
      s3_d3: 'REST API Integration & Data Export',
      s3_d4: 'Precision Desktop & Mobile Responsiveness',

      s4_name: 'Performance Audits, UI Refactoring, & Accessibility',
      s4_dur: '1\u20132 WEEKS',
      s4_desc:
        'Hands-on optimization for existing web pages or mobile interfaces that feel sluggish: trimming excess assets and scripts, refactoring code structure, and fixing readability to meet WCAG standards.',
      s4_d1: 'Render, Asset, & Script Payload Audit',
      s4_d2: 'Clean HTML/CSS/JS & Widget Refactoring',
      s4_d3: 'WCAG Contrast & Keyboard Navigation Fixes',
      s4_d4: 'Documented Handover via Git',

      wf_index: '(04) WORKFLOW',
      wf_heading: 'Direct collaboration without agency bureaucracy.',
      prin_kicker: 'EXECUTION STANDARDS // ENGINEERING PRINCIPLES',
      prin_1: 'Clean code written from scratch\u2014no bloated templates or unnecessary dependencies.',
      prin_2: 'High contrast (WCAG AA+), responsive layouts, and real-device testing.',
      prin_3: 'Full source code ownership and clean repository handover via Git.',

      wf1_num: 'PHASE 01',
      wf1_title: 'Goal Alignment & Technical Scope',
      wf1_desc:
        'Focused discussion to map product objectives, core feature scope, milestone schedule, and a transparent project estimate upfront.',
      wf2_num: 'PHASE 02',
      wf2_title: 'Visual Direction, Layout, & Motion Prototype',
      wf2_desc:
        'Crafting typographic hierarchy, asymmetric layouts, and interactive motion directly in code prototypes so real usability is tested early.',
      wf3_num: 'PHASE 03',
      wf3_title: 'Production Build & Regular Previews',
      wf3_desc:
        'Structured engineering paired with regular staging links or APK preview builds so you can review tangible progress right on your own device.',
      wf4_num: 'PHASE 04',
      wf4_title: 'Launch, Full Git Handover, & Post-Release Support',
      wf4_desc:
        'Final deployment and 100% handover of source code & Git repositories to you, complete with technical documentation and post-launch support.',

      ct_index: '(05) START A COLLABORATION',
      ct_h_l1: 'Have a product idea?',
      ct_h_l2: '<em class="accent-word">Let\u2019s build it.</em>',
      ct_intro:
        'Send over a short summary of your Android app concept, website requirements, or an existing interface you want to elevate. I reply personally to every message within 24 hours.',
      ct_email_label: 'DIRECT EMAIL',
      ct_github_label: 'GITHUB & REPOSITORIES',

      f_name_label: 'FULL NAME',
      f_name_ph: 'Your name',
      f_email_label: 'EMAIL ADDRESS',
      f_email_ph: 'name@domain.com',
      f_srv_label: 'PROJECT TYPE',
      f_srv_1: 'Interactive Landing Page / Website',
      f_srv_2: 'Android App (Flutter & Dart)',
      f_srv_3: 'Custom Web Interface / Micro-Tools',
      f_srv_4: 'Performance Audit & UI Refactoring',
      f_time_label: 'ESTIMATED TIMELINE',
      f_time_1: 'Immediately (This Month)',
      f_time_2: 'Next 1 \u2013 2 Months',
      f_time_3: 'Flexible / Early Discussion',
      f_msg_label: 'PROJECT SUMMARY',
      f_msg_ph: 'Share your product goals, core features, or current interface challenges...',
      f_submit: 'Send Project Brief',
      form_preparing: 'Preparing your project email draft...',

      mail_subject_prefix: '[Project Brief]',
      mail_greeting: 'Hello Zetheron,',
      mail_name: 'Name',
      mail_email: 'Email',
      mail_service: 'Project Type',
      mail_timeline: 'Timeline',
      mail_summary: 'Project Summary',

      footer_role: 'INDEPENDENT MOBILE & WEB DEVELOPER',
      footer_top: 'BACK TO TOP \u2191'
    }
  };

  let currentLang = localStorage.getItem('zetheron-lang') === 'en' ? 'en' : 'id';
  let scrubWords = [];
  let isCopyFeedbackActive = false;

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
    return dict[key] !== undefined ? dict[key] : '';
  }

  // ==========================================================================
  // 2. Sync Kinetic Hover & Scroll-Scrub Animations on Init & Language Change
  // ==========================================================================
  function syncRollLinks() {
    document.querySelectorAll('.roll-link span').forEach((span) => {
      span.setAttribute('data-clone', span.textContent || '');
    });
  }

  function syncRollWraps() {
    document.querySelectorAll('.roll-wrap').forEach((wrap) => {
      wrap.setAttribute('data-text', wrap.textContent || '');
    });
  }

  function updateScrubIllumination() {
    if (reducedMotion || !scrubText || scrubWords.length === 0) return;
    const vh = window.innerHeight || 1;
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

  function renderManifesto(text) {
    if (!scrubText) return;
    if (reducedMotion) {
      scrubText.textContent = text;
      scrubWords = [];
      return;
    }
    const rawWords = text.trim().split(/\s+/);
    scrubText.innerHTML = rawWords
      .map((w) => `<span class="scrub-word" style="opacity:0.24">${w}</span>`)
      .join(' ');
    scrubWords = Array.from(scrubText.querySelectorAll('.scrub-word'));
    updateScrubIllumination();
  }

  function updateThemeLabel() {
    if (!themeText) return;
    const mode = root.getAttribute('data-theme') || 'dark';
    themeText.textContent = mode === 'dark' ? t('theme_light') : t('theme_dark');
  }

  function updateMenuLabel() {
    if (!menuToggle || !mainNav) return;
    const isOpen = mainNav.classList.contains('is-open');
    menuToggle.textContent = isOpen ? t('menu_close') : t('menu_open');
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    root.setAttribute('lang', currentLang);

    // Document Title & Meta Description
    document.title = t('page_title');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('meta_desc'));
    }

    // Text Content Elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = t(key);
      }
    });

    // Controlled Accent HTML Elements (Split-line headings with <em class="accent-word">)
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key) {
        el.innerHTML = t(key);
      }
    });

    // Form Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.setAttribute('placeholder', t(key));
      }
    });

    // Accessible Aria Labels
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) {
        el.setAttribute('aria-label', t(key));
      }
    });

    // Language Switcher Active State
    if (langToggle) {
      langToggle.querySelectorAll('[data-lang-opt]').forEach((opt) => {
        opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === currentLang);
      });
    }

    // Dynamic Stateful Labels
    updateThemeLabel();
    updateMenuLabel();

    if (isCopyFeedbackActive && copyEmailLabel) {
      copyEmailLabel.textContent = t('email_copied');
    }

    if (formStatus && formStatus.dataset.statusKey) {
      formStatus.textContent = t(formStatus.dataset.statusKey);
    }

    // Re-build Scroll-Scrubbed Manifesto & Re-sync All Dual-Layer Rolling Animations
    renderManifesto(t('manifesto_text'));
    syncRollLinks();
    syncRollWraps();
  }

  // ==========================================================================
  // 3. Theme Toggle (Default Dark Studio, switchable to High-Contrast Light)
  // ==========================================================================
  function setTheme(mode) {
    const validMode = mode === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', validMode);
    updateThemeLabel();
  }

  // Migrate gracefully if user had legacy key, then persist under 'zetheron-theme'
  const savedTheme = localStorage.getItem('zetheron-theme');
  setTheme(savedTheme || 'dark');

  // Initialize language & sync all animations
  applyLanguage(currentLang);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
      localStorage.setItem('zetheron-theme', next);
    });
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLang = currentLang === 'id' ? 'en' : 'id';
      localStorage.setItem('zetheron-lang', nextLang);
      applyLanguage(nextLang);
    });
  }

  // ==========================================================================
  // 4. Live Jakarta WIB Clock
  // ==========================================================================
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

  // ==========================================================================
  // 5. Mobile Menu
  // ==========================================================================
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      updateMenuLabel();
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        updateMenuLabel();
      });
    });
  }

  // ==========================================================================
  // 6. Split-Line Masked Reveals, Fade Blocks & Metric Counters
  // ==========================================================================
  const lineContainers = document.querySelectorAll('.hero-display, .section-display, .contact-giant');
  const fadeBlocks = document.querySelectorAll('[data-fade]');
  const counters = document.querySelectorAll('[data-counter]');

  function runCounter(el) {
    if (el.dataset.done === '1') return;
    el.dataset.done = '1';

    const target = parseFloat(el.dataset.counter || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';

    if (reducedMotion) {
      el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      return;
    }

    const duration = 950;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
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

  // ==========================================================================
  // 7. Unified Scroll Engine (Smart Navbar, Reading Line, Showreel, Parallax, Scrub)
  // ==========================================================================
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
      updateScrubIllumination();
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

  // ==========================================================================
  // 8. Continuous Seamless Marquee Loop (Reactive to scroll velocity)
  // ==========================================================================
  if (marqueeTrack && !reducedMotion) {
    let offset = 0;
    const baseSpeed = 0.65;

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

  // ==========================================================================
  // 9. Custom Smooth Cursor Follower on Case Studies & Magnetic Buttons
  // ==========================================================================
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

  // ==========================================================================
  // 10. Interactive Services Accordion
  // ==========================================================================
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

  // ==========================================================================
  // 11. Scroll-Spy Active Nav State
  // ==========================================================================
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

  // ==========================================================================
  // 12. Copy Email Button
  // ==========================================================================
  if (copyEmailBtn && copyEmailLabel) {
    const email = copyEmailBtn.getAttribute('data-email') || 'zetheron.id@gmail.com';
    let copyTimer = null;

    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        isCopyFeedbackActive = true;
        const copiedMsg = t('email_copied');
        copyEmailLabel.textContent = copiedMsg;
        copyEmailLabel.setAttribute('data-text', copiedMsg);

        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          isCopyFeedbackActive = false;
          copyEmailLabel.textContent = email;
          copyEmailLabel.setAttribute('data-text', email);
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // ==========================================================================
  // 13. Project Inquiry Form (Localized mailto: Draft)
  // ==========================================================================
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const message = String(fd.get('message') || '').trim();

      const serviceSelect = document.getElementById('service');
      const budgetSelect = document.getElementById('budget');
      const serviceText =
        serviceSelect && serviceSelect.selectedIndex >= 0
          ? serviceSelect.options[serviceSelect.selectedIndex].text.trim()
          : String(fd.get('service') || '').trim();
      const budgetText =
        budgetSelect && budgetSelect.selectedIndex >= 0
          ? budgetSelect.options[budgetSelect.selectedIndex].text.trim()
          : String(fd.get('budget') || '').trim();

      const subject = encodeURIComponent(`${t('mail_subject_prefix')} ${serviceText} \u2014 ${name}`);
      const body = encodeURIComponent(
        `${t('mail_greeting')}\n\n` +
          `${t('mail_name')}: ${name}\n` +
          `${t('mail_email')}: ${email}\n` +
          `${t('mail_service')}: ${serviceText}\n` +
          `${t('mail_timeline')}: ${budgetText}\n\n` +
          `${t('mail_summary')}:\n${message}`
      );

      formStatus.dataset.statusKey = 'form_preparing';
      formStatus.textContent = t('form_preparing');
      window.location.href = `mailto:zetheron.id@gmail.com?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }
})();
