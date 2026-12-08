/* ===================================================================
   JAYA KRUSHNA PORTFOLIO — script.js
   Modular Vanilla JS · Three.js r134 · Spotlight · Theme Toggle
   Animated Timeline · CGPA Ring · Project Modal · Ctrl+K Palette
=================================================================== */
'use strict';

// ─── 1. VERIFIED PROJECTS DATA (Resume + github.com/JAYA-KRUSHNA) ───
const PROJECTS = [
  {
    id: 'advitiyans',
    number: '01',
    title: 'Advitiyans',
    subtitle: 'Student Performance & Placement Readiness Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & AWS Cloud',
    flagship: true,
    pushedAt: '2026-08-02',
    badgeText: 'Resume Flagship · 4,000+ Users',
    highlightChip: '4,000+ Students · 100+ Faculty · AWS Cloud',
    summary:
      'Full-stack academic and employability platform adopted by 4,000+ students and 100+ faculty at RGMCET with multi-role access control, rolling LeetCode/GitHub sync, and live HOD CGPA analytics.',
    metrics: [
      { value: '4,000+', label: 'Students Served' },
      { value: '100+', label: 'Faculty Users' },
      { value: '11 Tables', label: 'PostgreSQL RDS' },
    ],
    problem:
      'Departments lacked unified visibility into student CGPA trends, coding activity across LeetCode/GitHub, and placement readiness across thousands of students.',
    solution:
      'Built a centralized Student 360° platform featuring role-based access control, automated profile synchronization via a rolling cron strategy, and department-scoped HOD analytics.',
    architecture:
      'npm workspaces monorepo with React 19 + Vite + Recharts SPA on CloudFront/S3, Express.js Lambda API via API Gateway, PostgreSQL 16 RDS, AWS Cognito JWT triggers, and AWS CDK v2.',
    impact:
      'Adopted in production by 4,000+ students and 100+ faculty at RGMCET with weighted employability scoring and real-time placement filtering.',
    tech: ['React 19', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'AWS Cognito', 'AWS CDK', 'CloudFront', 'Recharts'],
    github: 'https://github.com/JAYA-KRUSHNA/Advitiyans',
    live: 'https://d1r0k8fn16z5du.cloudfront.net/#/',
  },
  {
    id: 'gateguard-ai',
    number: '02',
    title: 'GateGuard AI (LPDG)',
    subtitle: 'Intelligent Gateway Health Monitoring & Predictive Maintenance',
    category: 'ai-ml',
    categoryLabel: 'MLOps & Predictive ML',
    flagship: true,
    pushedAt: '2026-09-16',
    badgeText: 'Resume Flagship · 0.888 AUC-ROC',
    highlightChip: '0.888 AUC-ROC · 1.4M+ Rows · 74 Pytest Tests',
    summary:
      'LightGBM failure-prediction model on 1.4M+ hourly telemetry records with 68 engineered features across 320 LoRaWAN gateways — catching 67% more failures than the 3-Sigma baseline and saving €2,400.',
    metrics: [
      { value: '0.888', label: 'AUC-ROC Score' },
      { value: '+67%', label: 'Caught vs 3σ' },
      { value: '€2,400', label: 'Cost Saved' },
    ],
    problem:
      'Silent LoRaWAN gateway failures cost €600/week in penalties, while limited engineering bandwidth allows only 15 field visits per week across 320 active gateways.',
    solution:
      'Trained a cost-weighted LightGBM classifier across 68 domain features (connectivity, reboots, LoRa radio, meter reads, trends) to rank weekly maintenance priorities.',
    architecture:
      'Dockerized Python 3.12 pipeline with GroupKFold CV, JSONL experiment tracking, KS-test statistical/schema drift detection, pre-prediction validation gates, symlink model rollback, Plotly dashboard, and 74 Pytest tests.',
    impact:
      'Achieved 0.888 AUC-ROC, caught 67% more failing gateways than the 3-Sigma baseline, and reduced two-week operational costs from €79,800 to €77,400 (-€2,400).',
    tech: ['Python 3.12', 'LightGBM', 'Scikit-learn', 'Pandas', 'NumPy', 'SciPy', 'Plotly', 'Docker', 'GitHub Actions', 'Pytest'],
    github: 'https://github.com/JAYA-KRUSHNA/LPDG',
    video: 'https://drive.google.com/file/d/1t16ZdhUe7f13UEZwGnr8QrenM8gmgXX2/view?usp=sharing',
  },
  {
    id: 'digital-subsidy',
    number: '03',
    title: 'Digital Subsidy System',
    subtitle: 'e-Governance & Direct Benefit Transfer Administration Platform',
    category: 'fullstack',
    categoryLabel: 'Infosys Internship · Java',
    pushedAt: '2026-09-20',
    highlightChip: 'Infosys Springboard 7.0 · Java Spring Boot',
    summary:
      'Enterprise e-Governance platform for administering government subsidies, Direct Benefit Transfers (DBT), automated eligibility scoring, and multi-stage verification with data visualizations.',
    metrics: [
      { value: 'Spring 3.3', label: 'Java Backend' },
      { value: 'JWT RBAC', label: 'Workflow Security' },
      { value: 'Tableau / MPL', label: 'Analytics' },
    ],
    problem:
      'Public subsidy administration requires transparent eligibility scoring, multi-stage approvals, and accessible analytics across beneficiary disbursements.',
    solution:
      'Built an end-to-end DBT workflow system with automated eligibility rules, role-scoped approvals, exportable reports, and interactive Matplotlib/Tableau visual dashboards.',
    architecture:
      'Java 17+ & Spring Boot 3.3.3 microservices with Spring Security (JWT RBAC), Spring Data JPA / Hibernate, MySQL, Swagger OpenAPI 3.0, Tailwind CSS, Chart.js, Apache POI, and OpenPDF.',
    impact:
      'Delivered during the Infosys Springboard 7.0 Data Visualization Internship, turning complex subsidy records into clear administrative insights and Excel/PDF reports.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'Matplotlib', 'Tableau', 'Chart.js', 'Tailwind CSS'],
    github: 'https://github.com/JAYA-KRUSHNA/government-subsidy',
  },
  {
    id: 'civisense-ai',
    number: '04',
    title: 'CiviSense AI',
    subtitle: 'Intelligent Civic Complaint Prioritization System',
    category: 'ai-ml',
    categoryLabel: 'AI / NLP & Full-Stack',
    pushedAt: '2026-09-23',
    highlightChip: '30+ FastAPI Endpoints · 12 DB Models',
    summary:
      'AI-powered civic complaint platform combining 3-layer text classification, severity scoring (0–10), Civic Impact Priority Scoring (0–100), duplicate detection, and greedy incident clustering.',
    metrics: [
      { value: '12 Categories', label: '3-Layer AI' },
      { value: '0–100', label: 'Civic Impact Score' },
      { value: '30+ APIs', label: 'FastAPI + RBAC' },
    ],
    problem:
      'Municipal teams receive high volumes of unstructured civic complaints and duplicates, delaying urgent safety and infrastructure interventions.',
    solution:
      'Automated complaint triage on submission using multi-model NLP classification, safety/urgency flagging, TF-IDF duplicate detection, and incident clustering.',
    architecture:
      'FastAPI REST backend (30+ endpoints, 12 SQLAlchemy models, PostgreSQL, Alembic, JWT RBAC) paired with TF-IDF + Logistic Regression/SVM/Random Forest and a React + TypeScript + Recharts dashboard.',
    impact:
      'Ranks officer priority queues automatically across 8 weighted impact factors and surfaces category-level civic analytics.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Scikit-learn', 'React', 'TypeScript', 'Tailwind CSS', 'Docker'],
    github: 'https://github.com/JAYA-KRUSHNA/Complaint-analyser',
  },
  {
    id: 'ml-experiment-auditor',
    number: '05',
    title: 'ML Experiment Auditor',
    subtitle: 'Evidence-Driven Auditing & Auto-Repair of ML Pipelines',
    category: 'ai-ml',
    categoryLabel: 'ML Research & Auditing',
    pushedAt: '2026-11-14',
    highlightChip: '7 Audit Modules · Auto-Repair · Benchmark Lab',
    summary:
      'Automated auditing framework that trains real models on public or CSV datasets, detects 7 types of data leakage and evaluation integrity issues, and generates repaired pipelines.',
    metrics: [
      { value: '7 Modules', label: 'Leakage Audits' },
      { value: '6 Datasets', label: 'OpenML / UCI' },
      { value: 'JSON / HTML', label: 'Evidence Reports' },
    ],
    problem:
      'Silent data leakage (preprocessing before split, target leakage, row overlap, wrong split strategy) inflates ML evaluation scores and causes production failures.',
    solution:
      'Built an automated auditor that inspects data/code patterns, attaches quantitative evidence to findings, and synthesizes corrected scikit-learn pipelines.',
    architecture:
      '7-page Streamlit dashboard backed by modular Python audit engines, scikit-learn training pipelines, Plotly charts, SQLAlchemy/SQLite persistence, Benchmark Lab, and Pytest suite.',
    impact:
      'Measures its own detection precision/recall via controlled corruption benchmarks and outputs side-by-side before/after metrics with HTML/JSON audit reports.',
    tech: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'NumPy', 'Plotly', 'SQLAlchemy', 'SQLite', 'Pytest'],
    github: 'https://github.com/JAYA-KRUSHNA/Evidence-Driven-Automated-Auditing-and-Repair-of-Machine-Learning-Evaluation-Pipelines',
  },
  {
    id: 'lifeline-gps',
    number: '06',
    title: 'Lifeline GPS',
    subtitle: 'Real-Time Emergency Service Locator & Turn-by-Turn Routing',
    category: 'fullstack',
    categoryLabel: 'Geospatial Web App',
    pushedAt: '2026-10-14',
    highlightChip: 'OSM Overpass Failover · OSRM Navigation HUD',
    summary:
      'Real-time emergency locator built with Next.js 16 and Leaflet, querying OpenStreetMap Overpass API with multi-mirror failover and OSRM for genuine turn-by-turn driving navigation.',
    metrics: [
      { value: '8 Services', label: 'Hospitals, Police, Fire' },
      { value: '1–20 km', label: 'Dynamic GPS Radius' },
      { value: 'OSRM', label: 'Turn-by-Turn Nav' },
    ],
    problem:
      'Finding nearby emergency facilities with live turn-by-turn routing often depends on expensive proprietary map APIs.',
    solution:
      'Engineered a 100% open-data emergency locator querying OpenStreetMap Overpass across 3 failover mirrors with OSRM driving directions and a live navigation HUD.',
    architecture:
      'Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Leaflet interactive markers, multi-mirror Overpass queries, and OSRM step-by-step route geometry.',
    impact:
      'Covers 8 critical service categories within adjustable 1–20 km GPS radii with sorting by nearest distance or fastest travel time.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Leaflet', 'OSRM', 'OpenStreetMap API'],
    github: 'https://github.com/JAYA-KRUSHNA/emergency_service_locator',
  },
  {
    id: 'edutech',
    number: '07',
    title: 'EduTech',
    subtitle: 'AI-Powered Personalized Learning Platform',
    category: 'ai-ml',
    categoryLabel: 'Deep Learning · EdTech',
    pushedAt: '2026-04-26',
    highlightChip: '5 TensorFlow.js Neural Networks · Supabase',
    summary:
      'Intelligent learning platform powered by 5 TensorFlow.js neural networks delivering student level classification, weak-area detection, NLP difficulty analysis, quizzes, and RBAC portals.',
    metrics: [
      { value: '5 Models', label: 'TensorFlow.js Nets' },
      { value: 'OTP + JWT', label: 'Role-Based Auth' },
      { value: 'NLP', label: 'Topic & Difficulty' },
    ],
    problem:
      'Static learning portals treat every student identically instead of diagnosing weak topics and adapting study paths in real time.',
    solution:
      'Integrated 5 TensorFlow.js neural networks alongside quizzes, a peer reference library, and an NLP text analyzer for personalized difficulty feedback.',
    architecture:
      'Next.js 14, TypeScript, Tailwind CSS, TensorFlow.js 4.22, Supabase PostgreSQL, SMTP 6-digit OTP verification, and JWT cookie auth for Student/Admin/SuperAdmin.',
    impact:
      'Delivers real-time adaptive learning insights, platform-wide admin analytics, and visual progression from Foundation to Mastery.',
    tech: ['Next.js 14', 'TypeScript', 'TensorFlow.js', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'JWT'],
    github: 'https://github.com/JAYA-KRUSHNA/edutech',
  },
  {
    id: 'promptwars',
    number: '08',
    title: 'PromptWars',
    subtitle: 'AI Latent Interest Inference & Tech Reels Recommender',
    category: 'ai-ml',
    categoryLabel: 'Autonomous AI Agent',
    pushedAt: '2026-08-18',
    highlightChip: '5-Factor Affinity Scorer · Live on Vercel',
    summary:
      'Autonomous recommendation agent that inspects watch telemetry, disqualifies clickbait via an Anti-Hype Gate, and ranks engineering Reels using a 5-Factor Affinity Scoring engine.',
    metrics: [
      { value: '5 Factors', label: 'Content-Aware Score' },
      { value: 'Anti-Hype', label: 'Clickbait Gate' },
      { value: 'Vercel', label: 'Live App' },
    ],
    problem:
      'Naive keyword recommenders trap students in shallow memes and clickbait instead of inferring deeper software engineering career interests.',
    solution:
      'Built a multi-stage signal extraction and cross-reel cluster convergence engine with an explicit Anti-Hype Disqualification Gate.',
    architecture:
      'Next.js + TypeScript web interface evaluating category resonance, Jaccard tag overlap, semantic transcript correlation, format intent, and cluster alignment.',
    impact:
      'Deployed live on Vercel, explaining each engineering Reel recommendation with transparent affinity reasoning and difficulty calibration.',
    tech: ['Next.js', 'TypeScript', 'Gemini AI', 'Recommender Systems', 'CSS', 'Vercel'],
    github: 'https://github.com/JAYA-KRUSHNA/promptwars',
    live: 'https://promptwars-beige.vercel.app',
  },
  {
    id: 'optischedule',
    number: '09',
    title: 'OptiSchedule',
    subtitle: 'AI-Powered Academic Timetable Generator',
    category: 'fullstack',
    categoryLabel: 'Optimization & Full-Stack',
    pushedAt: '2026-03-05',
    highlightChip: 'Scored CSP · 200-Pass Swap Optimization',
    summary:
      'Constraint-based scheduling engine running a 4-phase Scored Constraint Satisfaction Problem (CSP) solver and 200-iteration swap optimization to generate conflict-free schedules.',
    metrics: [
      { value: '0 Conflicts', label: 'Faculty & Room' },
      { value: '6 Weights', label: 'Scored CSP' },
      { value: '200 Passes', label: 'Swap Optimizer' },
    ],
    problem:
      'Manual university timetable creation frequently produces faculty clashes, room double-bookings, and uneven daily subject clustering.',
    solution:
      'Implemented a 4-phase solver (Labs → Theory → Free Periods → Optimization) followed by 200 swap iterations scoring every slot across 6 weighted constraints.',
    architecture:
      'Next.js 15 (App Router), TypeScript, SQLite via better-sqlite3, Prisma schema, JWT + bcrypt + OTP auth for 3 roles, Framer Motion, and Docker.',
    impact:
      'Guarantees zero faculty, room, lab, and section conflicts while enforcing day spread (+50), no same-day repeat (-100), and room consistency.',
    tech: ['Next.js 15', 'TypeScript', 'SQLite', 'Prisma', 'Scored CSP', 'JWT', 'Framer Motion', 'Docker'],
    github: 'https://github.com/JAYA-KRUSHNA/TIME-TABLE-GENERATOR',
  },
  {
    id: 'slevis',
    number: '10',
    title: 'SLEVIS',
    subtitle: 'Smart Law Enforcement & Vehicle Inspection System',
    category: 'cv-3d',
    categoryLabel: 'AI / Computer Vision',
    pushedAt: '2026-02-18',
    highlightChip: 'Computer Vision · FastAPI + Next.js',
    summary:
      'AI-based traffic monitoring and vehicle inspection platform combining computer vision and deep learning models to detect vehicles, flag violations, and update an enforcement dashboard.',
    metrics: [
      { value: 'Real-Time', label: 'Vehicle Detection' },
      { value: 'FastAPI', label: 'Inference API' },
      { value: 'Supabase', label: 'Violation Logs' },
    ],
    problem:
      'Manual roadside traffic inspection struggles to monitor dense traffic streams and record potential violations consistently.',
    solution:
      'Built an automated vehicle detection and violation inspection pipeline paired with an interactive law-enforcement web dashboard.',
    architecture:
      'Next.js + TypeScript frontend connected to a Python FastAPI + TensorFlow inference service with Supabase persistence.',
    impact:
      'Streams real-time vehicle detection and violation inspection records into a unified monitoring view.',
    tech: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'TensorFlow', 'Supabase'],
    github: 'https://github.com/JAYA-KRUSHNA/SLEVIS',
  },
  {
    id: 'agrifert-predict',
    number: '11',
    title: 'AgriFert Predict',
    subtitle: 'Smart Fertilizer Management & Soil Analytics System',
    category: 'ai-ml',
    categoryLabel: 'Machine Learning · AgriTech',
    pushedAt: '2026-02-18',
    highlightChip: '10,000+ Samples · Model Comparison · PWA',
    summary:
      'ML agriculture web app comparing Random Forest, SVR, and Linear Regression on soil and climate features to recommend optimal fertilizers with 3D Three.js visualizations and PWA support.',
    metrics: [
      { value: '3 Models', label: 'RF, SVR & Linear Reg' },
      { value: '10,000+', label: 'Agri Samples' },
      { value: '3D + PWA', label: 'Offline Ready' },
    ],
    problem:
      'Improper fertilizer selection degrades soil health, wastes resources, and lowers agricultural crop yields.',
    solution:
      'Trained scikit-learn models across soil properties, crop types, and environmental variables with side-by-side model comparison and feature importance charts.',
    architecture:
      'Python + Flask backend, scikit-learn / Pandas / NumPy, SQLite history storage, Chart.js + Plotly dashboards, Three.js agricultural scene, and PWA support.',
    impact:
      'Provides instant fertilizer recommendations, prediction history tracking, and exportable reports in an accessible responsive UI.',
    tech: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'NumPy', 'SQLite', 'Three.js', 'Chart.js', 'Plotly'],
    github: 'https://github.com/JAYA-KRUSHNA/fertilizer_prediction',
  },
  {
    id: 'neon-velocity',
    number: '12',
    title: 'NEON VELOCITY',
    subtitle: 'Cyber Overdrive — 3D Arcade Highway Racing Game',
    category: 'cv-3d',
    categoryLabel: '3D WebGL & Web Audio',
    pushedAt: '2026-09-26',
    highlightChip: '60–120 FPS Object Pooling · Procedural Audio',
    summary:
      'High-octane 3D cyberpunk arcade highway racing game engineered for 60–120 FPS using Three.js object pooling, zero-allocation render loops, 4 hypercars, and procedural Web Audio synthesis.',
    metrics: [
      { value: '120 FPS', label: 'Zero-Alloc Loop' },
      { value: '4 Cars', label: '360° Showroom' },
      { value: '0 Assets', label: 'Web Audio Synth' },
    ],
    problem:
      'Browser 3D games often stutter from runtime garbage collection allocations and external audio loading delays.',
    solution:
      'Implemented full object pooling for road segments, traffic, and particle trails with zero per-frame allocations and 100% procedural Web Audio.',
    architecture:
      'Vanilla ES6+ JavaScript, Three.js scene with 4 camera views, 6-speed transmission RPM physics, drifting/nitro mechanics, and multi-oscillator Web Audio synthesizer.',
    impact:
      'Delivers instant-load 60–120 FPS gameplay with customizable hypercars, smart lane-switching traffic, and zero external audio asset requests.',
    tech: ['Three.js', 'JavaScript ES6+', 'Web Audio API', 'HTML5', 'CSS3'],
    github: 'https://github.com/JAYA-KRUSHNA/car-game',
  },
  {
    id: 'booksync',
    number: '13',
    title: 'BookSync',
    subtitle: 'Smart Library Management System',
    category: 'fullstack',
    categoryLabel: 'Web Application',
    pushedAt: '2025-10-29',
    highlightChip: 'Admin & Student Portals · Email Alerts',
    summary:
      'Full-stack library management platform with dedicated admin and student portals, authentication, book cataloging, borrowing/returning workflows, due-date tracking, and automated email notifications.',
    metrics: [
      { value: '2 Portals', label: 'Admin & Student' },
      { value: 'Flask', label: 'Python Backend' },
      { value: 'SQLite', label: 'Loan Tracking' },
    ],
    problem:
      'Manual library spreadsheets make book availability lookup, lending workflows, and overdue reminders slow and error-prone.',
    solution:
      'Created role-separated Admin and Student portals with due-date tracking and automated return-reminder emails.',
    architecture:
      'Python Flask web server with SQLite persistence and responsive HTML5/CSS3/JavaScript templates.',
    impact:
      'Streamlines campus library cataloging, borrowing/returning, and timely student notifications.',
    tech: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/JAYA-KRUSHNA/Smart_Library',
  },
];

// ─── ICON CONSTANTS ────────────────────────────────────────
const GITHUB_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;
const EXTERNAL_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

let threeUpdateTheme = null;
let currentVisibleIds = PROJECTS.map((p) => p.id);
let activeModalIndex = 0;
let lastFocusedElement = null;

// ─── BOOTSTRAP ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initTheme();
  renderFlagships();
  renderProjects('all', '', 'featured');
  initProjectFilters();
  initModal();
  initCommandPalette();
  initThree();
  initCursor();
  initMagneticButtons();
  initSpotlights();
  initNavbar();
  initScrollProgress();
  initHamburger();
  initTyped();
  initReveal();
  initCounters();
  initTilt();
  initTimelineProgress();
  initCGPARing();
  initActiveNav();
  initContactForm();
  initCopyButtons();
});

// ─── 2. PRELOADER ──────────────────────────────────────────
function initLoader() {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loader-fill');
  if (!loader || !fill) return;
  let w = 0;
  const iv = setInterval(() => {
    w += 24 + Math.random() * 20;
    if (w >= 100) {
      w = 100;
      clearInterval(iv);
      setTimeout(() => loader.classList.add('done'), 220);
    }
    fill.style.width = w + '%';
  }, 45);
}

// ─── 3. DARK / LIGHT THEME TOGGLE ──────────────────────────
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const meta = document.getElementById('theme-color-meta');
  if (!toggle) return;

  const syncState = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    toggle.setAttribute('aria-pressed', String(theme === 'light'));
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f8ff' : '#06060e');
    if (typeof threeUpdateTheme === 'function') threeUpdateTheme(theme);
  };

  syncState(document.documentElement.getAttribute('data-theme') || 'dark');

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('jk-theme', next);
    } catch {}
    syncState(next);
    showToast(`Switched to ${next} theme`);
  });
}

// ─── 4. FLAGSHIP & PROJECT CATALOG ─────────────────────────
function renderFlagships() {
  const container = document.getElementById('flagship-grid');
  if (!container) return;

  const flagships = PROJECTS.filter((p) => p.flagship);
  container.innerHTML = flagships
    .map(
      (p) => `
      <article class="flagship-card spotlight-card" data-project-id="${p.id}" data-cursor-label="Inspect" tabindex="0" role="button" aria-label="Inspect ${p.title} case study">
        <div class="flagship-top">
          <span class="flagship-pill">${p.badgeText}</span>
          <div class="project-links">
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-link" data-stop-modal>
              ${GITHUB_SVG} <span>GitHub</span>
            </a>
            ${
              p.live
                ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="project-link live" data-stop-modal>${EXTERNAL_SVG} <span>Live</span></a>`
                : ''
            }
            ${
              p.video
                ? `<a href="${p.video}" target="_blank" rel="noopener noreferrer" class="project-link live" data-stop-modal>${EXTERNAL_SVG} <span>Video</span></a>`
                : ''
            }
          </div>
        </div>
        <h3 class="flagship-title">${p.title}</h3>
        <p class="flagship-subtitle">${p.subtitle}</p>
        <p class="flagship-desc">${p.summary}</p>
        <div class="flagship-metrics">
          ${p.metrics
            .map(
              (m) => `
            <div class="metric-box">
              <span class="metric-val">${m.value}</span>
              <span class="metric-lbl">${m.label}</span>
            </div>`
            )
            .join('')}
        </div>
        <div class="project-tech">
          ${p.tech.slice(0, 6).map((t) => `<span>${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <span class="project-badge ${p.category}">${p.categoryLabel}</span>
          <span class="details-hint">Architecture →</span>
        </div>
      </article>
    `
    )
    .join('');
}

function renderProjects(filter, query, sortMode) {
  const grid = document.getElementById('projects-grid');
  const empty = document.getElementById('projects-empty');
  const featuredWrap = document.getElementById('featured-wrap');
  const heading = document.getElementById('catalog-heading');
  const countPill = document.getElementById('result-count-pill');
  if (!grid) return;

  const q = query.trim().toLowerCase();
  const isDefaultFeatured = filter === 'all' && !q && sortMode === 'featured';

  if (featuredWrap) {
    featuredWrap.classList.toggle('hidden', !isDefaultFeatured);
  }

  let list = isDefaultFeatured ? PROJECTS.filter((p) => !p.flagship) : [...PROJECTS];
  list = list.filter((p) => {
    const matchCat = filter === 'all' || p.category === filter;
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQuery;
  });

  if (sortMode === 'recent') {
    list.sort((a, b) => (a.pushedAt < b.pushedAt ? 1 : -1));
  }

  currentVisibleIds = isDefaultFeatured ? PROJECTS.map((p) => p.id) : list.map((p) => p.id);

  if (heading) {
    if (isDefaultFeatured) heading.textContent = `More Repositories (${list.length})`;
    else if (q) heading.textContent = `Search Results (${list.length})`;
    else if (sortMode === 'recent' && filter === 'all') heading.textContent = `All Repositories — Most Recent (${list.length})`;
    else {
      const labels = {
        'ai-ml': 'AI & ML Projects',
        fullstack: 'Full-Stack & Cloud Projects',
        'cv-3d': 'Vision & 3D Projects',
      };
      heading.textContent = `${labels[filter] || 'Projects'} (${list.length})`;
    }
  }

  if (countPill) {
    countPill.textContent = isDefaultFeatured ? `Showing 2 Flagships + ${list.length} Repos` : `Showing ${list.length} of ${PROJECTS.length}`;
  }

  if (list.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  if (empty) empty.classList.add('hidden');
  grid.innerHTML = list
    .map(
      (p, idx) => `
      <article class="project-card spotlight-card" data-project-id="${p.id}" data-cursor-label="Inspect" tabindex="0" role="button" aria-label="Open details for ${p.title}" style="animation: fade-in 0.35s var(--ease) ${Math.min(idx * 40, 280)}ms both">
        <div class="project-header">
          <span class="project-number">${p.number} · ${p.pushedAt.slice(0, 7)}</span>
          <div class="project-links">
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-link" data-stop-modal>
              ${GITHUB_SVG} <span>GitHub</span>
            </a>
            ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="project-link live" data-stop-modal>${EXTERNAL_SVG} <span>Live</span></a>` : ''}
            ${p.video ? `<a href="${p.video}" target="_blank" rel="noopener noreferrer" class="project-link live" data-stop-modal>${EXTERNAL_SVG} <span>Demo</span></a>` : ''}
          </div>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-full-name">${p.subtitle}</p>
        <span class="project-highlight-chip">${p.highlightChip}</span>
        <p class="project-desc">${p.summary}</p>
        <div class="project-tech">
          ${p.tech.slice(0, 5).map((t) => `<span>${t}</span>`).join('')}
          ${p.tech.length > 5 ? `<span>+${p.tech.length - 5}</span>` : ''}
        </div>
        <div class="project-footer">
          <span class="project-badge ${p.category}">${p.categoryLabel}</span>
          <span class="details-hint">Case Study →</span>
        </div>
      </article>
    `
    )
    .join('');

  attachProjectInteractions();
}

function initProjectFilters() {
  const segBtns = document.querySelectorAll('.seg-btn');
  const sortBtns = document.querySelectorAll('.sort-btn');
  const search = document.getElementById('project-search');
  const resetBtn = document.getElementById('reset-filters-btn');

  let activeFilter = 'all';
  let activeSort = 'featured';

  const apply = () => renderProjects(activeFilter, search ? search.value : '', activeSort);

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      segBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeFilter = btn.dataset.filter || 'all';
      apply();
    });
  });

  sortBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sortBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeSort = btn.dataset.sort || 'featured';
      apply();
    });
  });

  search?.addEventListener('input', apply);

  resetBtn?.addEventListener('click', () => {
    activeFilter = 'all';
    activeSort = 'featured';
    if (search) search.value = '';
    segBtns.forEach((b, i) => {
      b.classList.toggle('active', i === 0);
      b.setAttribute('aria-selected', String(i === 0));
    });
    sortBtns.forEach((b, i) => b.classList.toggle('active', i === 0));
    apply();
  });
}

// ─── 5. MODAL (PROBLEM -> SOLUTION -> ARCHITECTURE -> IMPACT + FOCUS TRAP) ───
function attachProjectInteractions() {
  document.querySelectorAll('[data-stop-modal]').forEach((link) => {
    link.addEventListener('click', (e) => e.stopPropagation());
  });

  document.querySelectorAll('[data-project-id]').forEach((card) => {
    card.addEventListener('click', () => openProjectModal(card.dataset.projectId));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(card.dataset.projectId);
      }
    });
  });
}

function initModal() {
  const backdrop = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  if (!backdrop) return;

  closeBtn?.addEventListener('click', closeProjectModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeProjectModal();
  });

  prevBtn?.addEventListener('click', () => stepModal(-1));
  nextBtn?.addEventListener('click', () => stepModal(1));

  document.addEventListener('keydown', (e) => {
    if (!backdrop.classList.contains('open')) return;
    if (e.key === 'Escape') closeProjectModal();
    if (e.key === 'ArrowLeft') stepModal(-1);
    if (e.key === 'ArrowRight') stepModal(1);
    if (e.key === 'Tab') trapModalFocus(e, backdrop);
  });

  attachProjectInteractions();
}

function trapModalFocus(e, container) {
  const focusables = container.querySelectorAll(
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function stepModal(dir) {
  const list = currentVisibleIds.length ? currentVisibleIds : PROJECTS.map((p) => p.id);
  activeModalIndex = (activeModalIndex + dir + list.length) % list.length;
  openProjectModal(list[activeModalIndex], false);
}

function openProjectModal(id, saveFocus = true) {
  const project = PROJECTS.find((p) => p.id === id);
  const backdrop = document.getElementById('project-modal');
  if (!project || !backdrop) return;

  if (saveFocus) lastFocusedElement = document.activeElement;
  const idx = currentVisibleIds.indexOf(id);
  activeModalIndex = idx >= 0 ? idx : 0;

  document.getElementById('modal-badge').textContent = `${project.number} · ${project.categoryLabel}`;
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-subtitle').textContent = project.subtitle;
  document.getElementById('modal-problem').textContent = project.problem;
  document.getElementById('modal-solution').textContent = project.solution;
  document.getElementById('modal-architecture').textContent = project.architecture;
  document.getElementById('modal-impact').textContent = project.impact;

  document.getElementById('modal-metrics').innerHTML = project.metrics
    .map(
      (m) => `
      <div class="metric-box">
        <span class="metric-val">${m.value}</span>
        <span class="metric-lbl">${m.label}</span>
      </div>`
    )
    .join('');

  document.getElementById('modal-tech-tags').innerHTML = project.tech.map((t) => `<span>${t}</span>`).join('');

  const linksHtml = [
    `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${GITHUB_SVG} <span>GitHub</span></a>`,
  ];
  if (project.live) {
    linksHtml.push(
      `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${EXTERNAL_SVG} <span>Live App</span></a>`
    );
  }
  if (project.video) {
    linksHtml.push(
      `<a href="${project.video}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${EXTERNAL_SVG} <span>Video Demo</span></a>`
    );
  }
  document.getElementById('modal-links').innerHTML = linksHtml.join('');

  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close')?.focus();
}

function closeProjectModal() {
  const backdrop = document.getElementById('project-modal');
  if (!backdrop) return;
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

// ─── 6. CTRL+K COMMAND PALETTE ─────────────────────────────
function initCommandPalette() {
  const backdrop = document.getElementById('cmd-palette');
  const trigger = document.getElementById('cmd-trigger');
  const input = document.getElementById('cmd-input');
  const listEl = document.getElementById('cmd-list');
  if (!backdrop || !input || !listEl) return;

  const commands = [
    { label: 'Go to Home', type: 'Section', action: () => (location.hash = '#home') },
    { label: 'Go to About & Coding Profiles', type: 'Section', action: () => (location.hash = '#about') },
    { label: 'Go to Experience & Education', type: 'Section', action: () => (location.hash = '#experience') },
    { label: 'Go to Projects (13)', type: 'Section', action: () => (location.hash = '#projects') },
    { label: 'Go to Skills & Tech Stack', type: 'Section', action: () => (location.hash = '#skills') },
    { label: 'Go to Achievements & Certifications', type: 'Section', action: () => (location.hash = '#achievements') },
    { label: 'Go to Contact', type: 'Section', action: () => (location.hash = '#contact') },
    { label: 'Toggle Dark / Light Theme', type: 'Action', action: () => document.getElementById('theme-toggle')?.click() },
    { label: 'Copy Email (jayakrushna1622@gmail.com)', type: 'Action', action: () => document.getElementById('copy-email-btn')?.click() },
    { label: 'Open Printable Resume', type: 'Action', action: () => (location.href = 'resume.html') },
    ...PROJECTS.map((p) => ({
      label: `Project: ${p.title} — ${p.subtitle}`,
      type: 'Project',
      action: () => openProjectModal(p.id),
    })),
  ];

  let selectedIdx = 0;
  let filtered = commands;

  const renderList = (query = '') => {
    const q = query.trim().toLowerCase();
    filtered = commands.filter((c) => c.label.toLowerCase().includes(q) || c.type.toLowerCase().includes(q));
    selectedIdx = 0;
    listEl.innerHTML = filtered
      .slice(0, 12)
      .map(
        (c, i) => `
        <li class="cmd-item ${i === 0 ? 'selected' : ''}" role="option" data-cmd-idx="${i}">
          <span>${c.label}</span>
          <span class="cmd-type">${c.type}</span>
        </li>`
      )
      .join('');

    listEl.querySelectorAll('.cmd-item').forEach((item) => {
      item.addEventListener('click', () => {
        const idx = Number(item.dataset.cmdIdx);
        closeCmd();
        filtered[idx]?.action();
      });
    });
  };

  const openCmd = () => {
    input.value = '';
    renderList('');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    setTimeout(() => input.focus(), 30);
  };

  const closeCmd = () => {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  };

  trigger?.addEventListener('click', openCmd);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCmd();
  });

  input.addEventListener('input', () => renderList(input.value));

  input.addEventListener('keydown', (e) => {
    const items = listEl.querySelectorAll('.cmd-item');
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % items.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + items.length) % items.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      closeCmd();
      filtered[selectedIdx]?.action();
      return;
    }
    items.forEach((el, i) => el.classList.toggle('selected', i === selectedIdx));
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('open')) closeCmd();
      else openCmd();
    } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      closeCmd();
    }
  });
}

// ─── 7. THREE.JS INTERACTIVE CONSTELLATION BACKGROUND ──────
function initThree() {
  const canvas = document.getElementById('bg-canvas');
  if (!window.THREE || !canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 1000);
  camera.position.z = 95;

  const isMobile = innerWidth < 768;
  const count = isMobile ? 48 : 95;
  const maxDist = isMobile ? 24 : 28;

  const positions = new Float32Array(count * 3);
  const velocities = [];
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 180;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 120;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    velocities.push({
      vx: (Math.random() - 0.5) * 0.055,
      vy: (Math.random() - 0.5) * 0.055,
      vz: (Math.random() - 0.5) * 0.03,
    });
  }

  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const ptMat = new THREE.PointsMaterial({
    size: isMobile ? 2.0 : 2.3,
    color: 0x8b5cf6,
    transparent: true,
    opacity: 0.65,
  });
  const points = new THREE.Points(ptGeo, ptMat);
  scene.add(points);

  const maxLines = (count * (count - 1)) / 2;
  const linePos = new Float32Array(maxLines * 6);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
  lineGeo.setDrawRange(0, 0);
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x06b6d4,
    transparent: true,
    opacity: 0.16,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(lines);

  threeUpdateTheme = (theme) => {
    ptMat.color.setHex(theme === 'light' ? 0x6d28d9 : 0x8b5cf6);
    lineMat.color.setHex(theme === 'light' ? 0x0284c7 : 0x06b6d4);
    lineMat.opacity = theme === 'light' ? 0.12 : 0.16;
  };
  threeUpdateTheme(document.documentElement.getAttribute('data-theme') || 'dark');

  let mx = 0;
  let my = 0;
  addEventListener('mousemove', (e) => {
    mx = ((e.clientX / innerWidth) - 0.5) * 12;
    my = -((e.clientY / innerHeight) - 0.5) * 10;
  });

  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  let animId = null;
  let paused = document.hidden;

  function animate() {
    if (paused) return;
    animId = requestAnimationFrame(animate);

    const pos = ptGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      pos[ix] += velocities[i].vx;
      pos[ix + 1] += velocities[i].vy;
      pos[ix + 2] += velocities[i].vz;
      if (Math.abs(pos[ix]) > 95) velocities[i].vx *= -1;
      if (Math.abs(pos[ix + 1]) > 65) velocities[i].vy *= -1;
      if (Math.abs(pos[ix + 2]) > 35) velocities[i].vz *= -1;
    }
    ptGeo.attributes.position.needsUpdate = true;

    let ptr = 0;
    let lineCount = 0;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < maxDist * maxDist) {
          linePos[ptr++] = pos[i * 3];
          linePos[ptr++] = pos[i * 3 + 1];
          linePos[ptr++] = pos[i * 3 + 2];
          linePos[ptr++] = pos[j * 3];
          linePos[ptr++] = pos[j * 3 + 1];
          linePos[ptr++] = pos[j * 3 + 2];
          lineCount += 2;
        }
      }
    }
    lineGeo.setDrawRange(0, lineCount);
    lineGeo.attributes.position.needsUpdate = true;

    camera.position.x += (mx - camera.position.x) * 0.02;
    camera.position.y += (my - camera.position.y) * 0.02;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }

  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
    if (!paused) animate();
    else if (animId) cancelAnimationFrame(animId);
  });

  if (!paused) animate();
}

// ─── 8. MAGNETIC CURSOR & BUTTONS & SPOTLIGHTS ─────────────
function initCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const label = document.getElementById('cursor-label');
  if (!dot || !ring) return;

  document.body.classList.add('custom-cursor-active');
  let mx = 0;
  let my = 0;
  let rx = 0;
  let ry = 0;

  addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  (function tr() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(tr);
  })();

  document.addEventListener('mouseover', (e) => {
    const labeled = e.target.closest('[data-cursor-label]');
    const interactive = e.target.closest('a, button, .spotlight-card');
    if (labeled && label) {
      label.textContent = labeled.dataset.cursorLabel || '';
      ring.classList.add('has-label');
      ring.classList.remove('hovered');
    } else if (interactive) {
      ring.classList.remove('has-label');
      ring.classList.add('hovered');
    } else {
      ring.classList.remove('has-label', 'hovered');
    }
  });
}

function initMagneticButtons() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.18;
      const dy = (e.clientY - r.top - r.height / 2) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

function initSpotlights() {
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.spotlight-card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
}

// ─── 9. NAVBAR, PROGRESS, HAMBURGER & ACTIVE NAV ───────────
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', scrollY > 36);
  update();
  addEventListener('scroll', update, { passive: true });
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  const update = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = h > 0 ? Math.min((scrollY / h) * 100, 100) + '%' : '0%';
  };
  update();
  addEventListener('scroll', update, { passive: true });
}

function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  const backdrop = document.getElementById('nav-backdrop');
  if (!btn || !links) return;

  const setOpen = (open) => {
    links.classList.toggle('open', open);
    btn.classList.toggle('active', open);
    backdrop?.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => setOpen(!links.classList.contains('open')));
  backdrop?.addEventListener('click', () => setOpen(false));
  document.querySelectorAll('.nav-link').forEach((l) => l.addEventListener('click', () => setOpen(false)));
}

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const navObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((l) => l.classList.remove('active'));
          document.querySelector(`.nav-link[href="#${e.target.id}"]`)?.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -45% 0px' }
  );
  sections.forEach((s) => navObs.observe(s));
}

// ─── 10. TYPED ROLES, REVEALS, COUNTERS, TILT, TIMELINE, CGPA ───
function initTyped() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  const phrases = [
    'Production Full-Stack Platforms',
    'AWS Cloud Architectures',
    'LightGBM & MLOps Pipelines',
    'Computer Vision Models',
    'Constraint-Based Schedulers',
  ];
  let pi = 0;
  let ci = phrases[0].length;
  let del = true;

  function run() {
    const cur = phrases[pi];
    if (!del) {
      el.textContent = cur.slice(0, ++ci);
      if (ci === cur.length) {
        del = true;
        return setTimeout(run, 2100);
      }
    } else {
      el.textContent = cur.slice(0, --ci);
      if (ci === 0) {
        del = false;
        pi = (pi + 1) % phrases.length;
        return setTimeout(run, 350);
      }
    }
    setTimeout(run, del ? 36 : 62);
  }
  setTimeout(run, 2000);
}

function initReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );
  els.forEach((el) => obs.observe(el));
  document.querySelectorAll('.hero .reveal-up').forEach((el) => el.classList.add('visible'));
}

function initCounters() {
  const stats = document.querySelectorAll('.stat-num');
  if (!stats.length) return;

  const animateStat = (el) => {
    const target = parseFloat(el.dataset.count || '0');
    const dec = el.dataset.decimal || '';
    const suffix = el.dataset.suffix || '';
    const dur = 1200;
    const t0 = performance.now();

    function tick(now) {
      const p = Math.min((now - t0) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      const val = Math.floor(target * ease);
      el.textContent = val.toLocaleString() + (p === 1 ? dec + suffix : '');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };

  if (!('IntersectionObserver' in window)) {
    stats.forEach(animateStat);
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        animateStat(e.target);
        obs.unobserve(e.target);
      });
    },
    { threshold: 0.3 }
  );
  stats.forEach((el) => obs.observe(el));
}

function initTilt() {
  const card = document.getElementById('card-3d');
  const inner = card?.querySelector('.card-3d-inner');
  if (!card || !inner) return;

  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const rotX = -((e.clientY - r.top - r.height / 2) / (r.height / 2)) * 10;
    const rotY = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 10;
    inner.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    inner.style.transform = 'rotateX(0) rotateY(0) scale(1)';
  });
}

function initTimelineProgress() {
  const timeline = document.getElementById('exp-timeline');
  const progress = document.getElementById('timeline-progress');
  if (!timeline || !progress) return;

  const update = () => {
    const rect = timeline.getBoundingClientRect();
    const viewMid = innerHeight * 0.65;
    const pct = Math.max(0, Math.min(100, ((viewMid - rect.top) / rect.height) * 100));
    progress.style.height = `${pct}%`;
  };
  update();
  addEventListener('scroll', update, { passive: true });
}

function initCGPARing() {
  const ring = document.getElementById('cgpa-ring-circle');
  if (!ring) return;

  const circumference = 2 * Math.PI * 42; // 263.89
  const pct = parseFloat(ring.dataset.percent || '90.8');
  const targetOffset = circumference * (1 - pct / 100);

  if (!('IntersectionObserver' in window)) {
    ring.style.strokeDashoffset = String(targetOffset);
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          ring.style.strokeDashoffset = String(targetOffset);
          obs.unobserve(ring);
        }
      });
    },
    { threshold: 0.4 }
  );
  obs.observe(ring);
}

// ─── 11. ASYNC CONTACT FORM & EMAIL COPY ───────────────────
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit-btn');
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    if (!form.checkValidity()) {
      statusEl.textContent = 'Please fill in your name, a valid email, and at least 10 characters.';
      statusEl.classList.add('error');
      form.reportValidity();
      return;
    }

    const originalHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending...</span>';

    try {
      const res = await fetch('https://formsubmit.co/ajax/jayakrushna1622@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error('Request failed');
      statusEl.textContent = 'Message sent! Thank you for reaching out — I will reply shortly.';
      statusEl.classList.add('success');
      form.reset();
      showToast('Message delivered');
    } catch {
      statusEl.textContent = 'Could not send directly. Please email jayakrushna1622@gmail.com directly.';
      statusEl.classList.add('error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml;
    }
  });
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied ${val}`);
      } catch {
        showToast(val);
      }
    });
  });
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}
