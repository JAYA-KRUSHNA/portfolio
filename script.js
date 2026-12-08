/* ========================================================
   JAYA KRUSHNA PORTFOLIO — SCRIPT.JS
   Real Projects Data · Flagships · Filter & Search · Modal
   Three.js · Magnetic Cursor · Scroll Progress · Reveal
======================================================== */
'use strict';

// ─── VERIFIED PROJECTS DATA (Resume + github.com/JAYA-KRUSHNA) ───
const PROJECTS = [
  {
    id: 'advitiyans',
    number: '01',
    title: 'Advitiyans',
    subtitle: 'Student Performance & Placement Readiness Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & AWS Cloud',
    flagship: true,
    theme: 'purple',
    badgeText: 'Resume Flagship · 4,000+ Users',
    summary:
      'Production full-stack academic and employability platform adopted by 4,000+ students and 100+ faculty at RGMCET with multi-role access control, automated LeetCode/GitHub rolling cron sync, and HOD CGPA & placement analytics dashboards.',
    highlightChip: '4,000+ Students · 100+ Faculty · AWS Cloud',
    metrics: [
      { value: '4,000+', label: 'Students Served' },
      { value: '100+', label: 'Faculty Users' },
      { value: '11 Tables', label: 'PostgreSQL RDS Schema' },
    ],
    highlights: [
      'Built a full-stack academic & placement platform on AWS (Lambda, API Gateway, RDS PostgreSQL 16, S3, CloudFront) with AWS Cognito JWT multi-role access control.',
      'Automated LeetCode and GitHub profile synchronization with a rolling cron strategy for large-scale daily data refresh.',
      'Engineered HOD dashboards with live CGPA analytics, placement eligibility filters, weighted employability score calculation, and department-scoped reporting.',
      'Structured as an npm workspaces monorepo with shared Zod validation schemas across React 19 + Vite frontend, Express Lambda backend, and AWS CDK v2 IaC.',
    ],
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
    theme: 'cyan',
    badgeText: 'Resume Flagship · 0.888 AUC-ROC',
    summary:
      'LightGBM failure-prediction model trained on 1.4M+ hourly telemetry records with 68 engineered features to prioritize weekly maintenance visits across 320 LoRaWAN gateways — catching 67% more failures than the 3-Sigma baseline and cutting costs by €2,400.',
    highlightChip: '0.888 AUC-ROC · 1.4M+ Telemetry Rows · 74 Tests',
    metrics: [
      { value: '0.888', label: 'AUC-ROC Score' },
      { value: '+67%', label: 'Failures Caught vs 3σ' },
      { value: '€2,400', label: 'Cost Saved / Window' },
    ],
    highlights: [
      'Trained a cost-weighted LightGBM classifier over 1.4M+ hourly telemetry records across 320 LoRaWAN gateways using 68 domain-engineered features and GroupKFold CV.',
      'Implemented a complete MLOps pipeline with JSONL experiment tracking, KS-test statistical/schema/volume drift detection, pre-prediction validation gates, model versioning, and instant symlink rollback.',
      'Built an interactive Plotly HTML health dashboard with cost waterfall, feature importance, risk curves, and gateway heatmaps; verified by 74 passing Pytest tests and GitHub Actions CI in Docker.',
    ],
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
    summary:
      'Production-grade e-Governance platform for administering government subsidies, Direct Benefit Transfers (DBT), automated eligibility scoring, and multi-stage workflow verification with interactive analytics.',
    highlightChip: 'Infosys Springboard 7.0 · Java Spring Boot',
    metrics: [
      { value: 'Spring 3.3', label: 'Backend Microservices' },
      { value: 'JWT RBAC', label: 'Multi-Stage Security' },
      { value: 'Tableau/MPL', label: 'Data Visualizations' },
    ],
    highlights: [
      'Developed visual analytics dashboards with Matplotlib and Tableau during the Infosys Springboard 7.0 Data Visualization Internship.',
      'Built on Java 17+ & Spring Boot 3.3.3 with stateless JWT RBAC via Spring Security, Spring Data JPA / Hibernate, MySQL, and Swagger OpenAPI 3.0.',
      'Supports automated eligibility scoring, Excel/PDF report exports (Apache POI & OpenPDF), and Chart.js administrative monitoring.',
    ],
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
    summary:
      'AI-powered civic complaint management platform featuring 3-layer classification (rule-based + TF-IDF ML), multi-factor severity assessment, Civic Impact Priority Scoring (0–100), and duplicate clustering.',
    highlightChip: '30+ FastAPI Endpoints · 12 DB Models',
    metrics: [
      { value: '12 Categories', label: '3-Layer AI Classifier' },
      { value: '0–100', label: 'Civic Impact Score' },
      { value: '30+ APIs', label: 'FastAPI + RBAC' },
    ],
    highlights: [
      'Implemented 3-layer complaint classification combining 12-category rule analysis with TF-IDF + Logistic Regression / SVM / Random Forest models.',
      'Built severity scoring (0–10), urgency & safety-risk detection, TF-IDF cosine similarity for duplicate detection, and greedy incident clustering.',
      'Engineered a FastAPI + PostgreSQL + SQLAlchemy + Alembic backend (4 RBAC roles) paired with a React + TypeScript + Recharts glassmorphic dashboard.',
    ],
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
    summary:
      'Automated auditing framework that trains real models on public/CSV datasets, detects 7 classes of data leakage and evaluation flaws with evidence, and automatically repairs ML pipelines with before/after comparisons.',
    highlightChip: '7 Audit Modules · Auto-Repair · Benchmark Lab',
    metrics: [
      { value: '7 Modules', label: 'Leakage & Integrity Audits' },
      { value: '6 Datasets', label: 'OpenML / UCI / Sklearn' },
      { value: 'JSON/HTML', label: 'Evidence Reports' },
    ],
    highlights: [
      'Covers 7 audit checks: target leakage, preprocessing leakage, split contamination, split strategy, performance anomalies, evaluation integrity, and data quality.',
      'Generates and executes corrected scikit-learn pipelines so users can inspect before-vs-after metric changes.',
      'Includes a 7-page interactive Streamlit UI, SQLAlchemy persistence, Benchmark Lab for auditor precision/recall, and Pytest verification.',
    ],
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
    summary:
      'Real-time emergency locator built with Next.js 16 and Leaflet, querying OpenStreetMap Overpass API with multi-mirror failover and OSRM for genuine turn-by-turn driving navigation without proprietary API keys.',
    highlightChip: 'OSM Overpass Failover · OSRM Navigation HUD',
    metrics: [
      { value: '8 Services', label: 'Hospitals, Police, Fire...' },
      { value: '1–20 km', label: 'Dynamic GPS Radius' },
      { value: 'OSRM', label: 'Turn-by-Turn Routing' },
    ],
    highlights: [
      'Queries OpenStreetMap Overpass API across 3 failover mirrors for hospitals, ambulances, police, fire stations, and 24/7 pharmacies.',
      'Integrates OSRM driving route geometry, ETA calculations, and a full-screen step-by-step live navigation HUD.',
      'Features custom pulsing Leaflet markers, multi-category filters, and sorting by nearest distance or fastest travel time.',
    ],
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
    summary:
      'Intelligent learning platform powered by 5 TensorFlow.js neural networks delivering real-time student level classification, weak-area detection, NLP text analysis, quiz analytics, and Admin/Student portals.',
    highlightChip: '5 TensorFlow.js Neural Networks · Supabase',
    metrics: [
      { value: '5 Models', label: 'TensorFlow.js Neural Nets' },
      { value: 'OTP + JWT', label: 'Role-Based Auth' },
      { value: 'NLP', label: 'Difficulty & Topic Analysis' },
    ],
    highlights: [
      'Runs 5 client/server TensorFlow.js neural network models for personalized performance insights and learning-path progression.',
      'Includes an interactive Quiz System, peer Reference Library, and an NLP Text Analyzer for topic and difficulty estimation.',
      'Secured with 6-digit SMTP OTP verification, password reset flows, JWT middleware, and Student/Admin/SuperAdmin RBAC on Supabase PostgreSQL.',
    ],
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
    summary:
      'Autonomous recommendation agent that analyzes short-form watch telemetry, filters shallow clickbait via an Anti-Hype Disqualification Gate, and computes a 5-Factor Affinity Score to recommend engineering Reels.',
    highlightChip: '5-Factor Affinity Scorer · Live on Vercel',
    metrics: [
      { value: '5 Factors', label: 'Content-Aware Scoring' },
      { value: 'Anti-Hype', label: 'Clickbait Gate' },
      { value: 'Vercel', label: 'Live Deployment' },
    ],
    highlights: [
      'Extracts latent engineering interests from watch telemetry rather than falling for surface keyword traps.',
      'Evaluates candidate tech reels using category, tag Jaccard overlap, semantic transcript correlation, format intent, and cluster convergence.',
      'Outputs transparent recommendation reasoning and difficulty calibration via a live Next.js + TypeScript web interface.',
    ],
    tech: ['Next.js', 'TypeScript', 'CSS', 'Gemini AI', 'Recommender Systems', 'Vercel'],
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
    summary:
      'Constraint-based scheduling engine using a 4-phase Scored Constraint Satisfaction Problem (CSP) solver and 200-iteration swap optimization to generate conflict-free academic timetables.',
    highlightChip: 'Scored CSP · 200-Pass Swap Optimization',
    metrics: [
      { value: '0 Conflicts', label: 'Faculty / Room / Section' },
      { value: '6 Weights', label: 'Slot Quality Scoring' },
      { value: '3 Roles', label: 'Student / Faculty / Admin' },
    ],
    highlights: [
      'Executes a 4-phase Scored CSP pipeline (Labs → Theory → Free Periods → Optimization) followed by a 200-iteration swap pass.',
      'Scores slots across 6 constraints: Day Spread (+50), No Same-Day Repeat (−100), Time Preference (+15), Anti-Clustering (+10), Load Balance (+8), and Room Consistency (+3).',
      'Built with Next.js 15, TypeScript, SQLite (better-sqlite3), Prisma schema, JWT + OTP auth, Framer Motion, and Docker.',
    ],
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
    summary:
      'AI traffic monitoring and vehicle inspection platform leveraging deep learning and computer vision to detect vehicles, flag violations, and stream insights to a real-time enforcement dashboard.',
    highlightChip: 'Computer Vision · FastAPI + Next.js',
    metrics: [
      { value: 'Real-Time', label: 'Vehicle Detection' },
      { value: 'FastAPI', label: 'ML Inference API' },
      { value: 'Supabase', label: 'Violation Records' },
    ],
    highlights: [
      'Combines a Next.js + TypeScript web interface with a Python FastAPI + TensorFlow computer vision inference backend.',
      'Detects vehicles and identifies potential traffic violations from visual streams to assist inspection workflows.',
      'Stores inspection logs and analytics in Supabase for law-enforcement monitoring.',
    ],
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
    summary:
      'AI-powered agriculture platform comparing Random Forest, SVR, and Linear Regression across soil and environmental parameters to deliver precise fertilizer recommendations with 3D visualizations and PWA support.',
    highlightChip: '10,000+ Samples · Model Comparison · PWA',
    metrics: [
      { value: '3 Models', label: 'RF, SVR & Linear Reg' },
      { value: '10,000+', label: 'Agri Samples' },
      { value: '3D + PWA', label: 'Three.js & Offline Ready' },
    ],
    highlights: [
      'Analyzes soil NPK properties, crop types, and environmental variables using scikit-learn models with feature importance breakdowns.',
      'Includes an interactive Three.js agricultural scene, Chart.js & Plotly analytics, and SQLite prediction history tracking.',
      'Built as a WCAG 2.1 AA-focused Progressive Web App backed by Flask and ready for Docker/Gunicorn deployment.',
    ],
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
    summary:
      'High-octane 3D cyberpunk arcade highway racer engineered for 60–120 FPS using Three.js object pooling, zero-allocation render loops, 4 customizable hypercars, and 100% procedural Web Audio synthesis.',
    highlightChip: '60–120 FPS Object Pooling · Procedural Audio',
    metrics: [
      { value: '120 FPS', label: 'Zero-Alloc Render Loop' },
      { value: '4 Cars', label: '360° 3D Showroom' },
      { value: '0 Assets', label: '100% Web Audio Synth' },
    ],
    highlights: [
      'Eliminates garbage-collection frame drops with pre-allocated particle buffers and object pooling for road segments, traffic, and collectibles.',
      'Features 6-speed transmission RPM physics, drifting with tire smoke, nitro overdrive FOV distortion, near-miss multipliers, and 4 camera angles.',
      'Synthesizes supercar engine revs, turbo blow-off hiss, tire screeches, and a synthwave soundtrack procedurally via the Web Audio API.',
    ],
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
    summary:
      'Full-stack library management platform with dedicated admin and student portals, secure authentication, book cataloging, borrowing/returning workflows, due-date tracking, and automated email alerts.',
    highlightChip: 'Admin & Student Portals · Email Alerts',
    metrics: [
      { value: '2 Portals', label: 'Admin & Student' },
      { value: 'Flask', label: 'Python Backend' },
      { value: 'SQLite', label: 'Inventory & Loans' },
    ],
    highlights: [
      'Provides separate administrative cataloging controls and student book-discovery/borrowing workflows.',
      'Tracks due dates, lending history, and automated email notifications for upcoming or overdue returns.',
      'Built with Python Flask, SQLite, and responsive HTML/CSS/JavaScript.',
    ],
    tech: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/JAYA-KRUSHNA/Smart_Library',
  },
];

// ─── GITHUB SVG ICON HELPER ───────────────────────────────
const GITHUB_SVG = `<svg viewBox="0 0 24 24" width="13" height="13"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;
const EXTERNAL_SVG = `<svg viewBox="0 0 24 24" width="13" height="13"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

// ─── LOADER ───────────────────────────────────────────────
(function initLoader() {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loader-fill');
  if (!loader || !fill) return;
  let w = 0;
  const iv = setInterval(() => {
    w += 20 + Math.random() * 18;
    if (w >= 100) {
      w = 100;
      clearInterval(iv);
      setTimeout(() => loader.classList.add('done'), 260);
    }
    fill.style.width = w + '%';
  }, 55);
})();

// ─── INIT ON DOM READY ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderFlagships();
  renderProjects('all', '');
  initProjectFilters();
  initModal();
  initThree();
  initCursor();
  initNavbar();
  initScrollProgress();
  initHamburger();
  initTyped();
  initReveal();
  initCounters();
  initTilt();
  initActiveNav();
  initCopyButtons();
});

// ─── RENDER FLAGSHIP PROJECTS ─────────────────────────────
function renderFlagships() {
  const container = document.getElementById('flagship-grid');
  if (!container) return;

  const flagships = PROJECTS.filter((p) => p.flagship);
  container.innerHTML = flagships
    .map(
      (p) => `
      <article class="flagship-card ${p.theme === 'cyan' ? 'cyan-theme' : ''}" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Inspect ${p.title} details">
        <div class="flagship-top">
          <span class="flagship-pill">${p.badgeText}</span>
          <div class="project-links">
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-link" data-stop-modal>
              ${GITHUB_SVG} GitHub
            </a>
            ${
              p.live
                ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="project-link live" data-stop-modal>${EXTERNAL_SVG} Live</a>`
                : ''
            }
            ${
              p.video
                ? `<a href="${p.video}" target="_blank" rel="noopener noreferrer" class="project-link live" data-stop-modal>${EXTERNAL_SVG} Video</a>`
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
          ${p.tech.slice(0, 7).map((t) => `<span>${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <span class="project-badge ${p.category}">${p.categoryLabel}</span>
          <span class="details-hint">Inspect Architecture →</span>
        </div>
      </article>
    `
    )
    .join('');
}

// ─── RENDER ALL PROJECTS GRID (NO DUPLICATION) ───────────
function renderProjects(filter, query) {
  const grid = document.getElementById('projects-grid');
  const empty = document.getElementById('projects-empty');
  const featuredWrap = document.getElementById('featured-wrap');
  const heading = document.getElementById('catalog-heading');
  if (!grid) return;

  const q = query.trim().toLowerCase();
  const isDefaultAll = filter === 'all' && !q;

  if (featuredWrap) {
    featuredWrap.classList.toggle('hidden', !isDefaultAll);
  }

  const pool = isDefaultAll ? PROJECTS.filter((p) => !p.flagship) : PROJECTS;
  const filtered = pool.filter((p) => {
    const matchCat = filter === 'all' || p.category === filter;
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQuery;
  });

  if (heading) {
    if (isDefaultAll) {
      heading.textContent = `More Repositories (${filtered.length})`;
    } else if (q) {
      heading.textContent = `Search Results (${filtered.length})`;
    } else {
      const labels = {
        'ai-ml': 'AI & ML Projects',
        fullstack: 'Full-Stack & Cloud Projects',
        'cv-3d': 'Vision & 3D Projects',
      };
      heading.textContent = `${labels[filter] || 'Projects'} (${filtered.length})`;
    }
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  if (empty) empty.classList.add('hidden');
  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card" data-cat="${p.category}" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Open details for ${p.title}">
        <div class="project-card-inner">
          <div class="project-header">
            <span class="project-number">${p.number}</span>
            <div class="project-links">
              <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-link" data-stop-modal>
                ${GITHUB_SVG} GitHub
              </a>
              ${
                p.live
                  ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="project-link live" data-stop-modal>${EXTERNAL_SVG} Live</a>`
                  : ''
              }
              ${
                p.video
                  ? `<a href="${p.video}" target="_blank" rel="noopener noreferrer" class="project-link live" data-stop-modal>${EXTERNAL_SVG} Demo</a>`
                  : ''
              }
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
            <span class="details-hint">Details →</span>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  attachProjectInteractions();
}

// ─── FILTER & SEARCH EVENTS ───────────────────────────────
function initProjectFilters() {
  const pills = document.querySelectorAll('.filter-pill');
  const search = document.getElementById('project-search');
  let activeFilter = 'all';

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      activeFilter = pill.dataset.filter || 'all';
      renderProjects(activeFilter, search ? search.value : '');
    });
  });

  if (search) {
    search.addEventListener('input', () => {
      renderProjects(activeFilter, search.value);
    });
  }
}

// ─── PROJECT CARD CLICKS & MODAL ──────────────────────────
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
  if (!backdrop) return;

  closeBtn?.addEventListener('click', closeProjectModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      closeProjectModal();
    }
  });
  attachProjectInteractions();
}

function openProjectModal(id) {
  const project = PROJECTS.find((p) => p.id === id);
  const backdrop = document.getElementById('project-modal');
  if (!project || !backdrop) return;

  document.getElementById('modal-badge').textContent = `${project.number} · ${project.categoryLabel}`;
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-subtitle').textContent = project.subtitle;
  document.getElementById('modal-desc').textContent = project.summary;

  document.getElementById('modal-metrics').innerHTML = project.metrics
    .map(
      (m) => `
      <div class="metric-box">
        <span class="metric-val">${m.value}</span>
        <span class="metric-lbl">${m.label}</span>
      </div>`
    )
    .join('');

  document.getElementById('modal-highlights-list').innerHTML = project.highlights
    .map((h) => `<li>${h}</li>`)
    .join('');

  document.getElementById('modal-tech-tags').innerHTML = project.tech.map((t) => `<span>${t}</span>`).join('');

  const linksHtml = [
    `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${GITHUB_SVG} <span>View Source on GitHub</span></a>`,
  ];
  if (project.live) {
    linksHtml.push(
      `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${EXTERNAL_SVG} <span>Open Live App</span></a>`
    );
  }
  if (project.video) {
    linksHtml.push(
      `<a href="${project.video}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${EXTERNAL_SVG} <span>Watch Video Walkthrough</span></a>`
    );
  }
  document.getElementById('modal-links').innerHTML = linksHtml.join('');

  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const backdrop = document.getElementById('project-modal');
  if (!backdrop) return;
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// ─── THREE.JS BACKGROUND ──────────────────────────────────
function initThree() {
  const canvas = document.getElementById('bg-canvas');
  if (!window.THREE || !canvas) return;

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
  camera.position.z = 90;

  function makeTex(rgba) {
    const s = 64;
    const cv = document.createElement('canvas');
    cv.width = cv.height = s;
    const ctx = cv.getContext('2d');
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, rgba.replace('1)', '1)'));
    g.addColorStop(0.4, rgba.replace('1)', '0.48)'));
    g.addColorStop(1, rgba.replace('1)', '0)'));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    return new THREE.CanvasTexture(cv);
  }

  const groups = [
    { hex: 0x8b5cf6, rgba: 'rgba(139,92,246,1)', n: 240, sz: 2.2 },
    { hex: 0x06b6d4, rgba: 'rgba(6,182,212,1)', n: 180, sz: 2.0 },
    { hex: 0xec4899, rgba: 'rgba(236,72,153,1)', n: 110, sz: 1.8 },
    { hex: 0xfafafa, rgba: 'rgba(250,250,250,1)', n: 90, sz: 1.3 },
  ];

  const meshes = groups.map(({ hex, rgba, n, sz }) => {
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 330;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 330;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 200;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: sz,
      map: makeTex(rgba),
      color: hex,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      sizeAttenuation: true,
      alphaTest: 0.01,
    });
    const mesh = new THREE.Points(geo, mat);
    scene.add(mesh);
    return { mesh, mat, spd: 0.00012 + Math.random() * 0.00016 };
  });

  let tx = 0;
  let ty = 0;
  addEventListener('mousemove', (e) => {
    tx = (e.clientX / innerWidth - 0.5) * 0.12;
    ty = (e.clientY / innerHeight - 0.5) * 0.12;
  });
  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  let f = 0;
  (function animate() {
    requestAnimationFrame(animate);
    f++;
    meshes.forEach(({ mesh, mat, spd }, i) => {
      mesh.rotation.y += spd;
      mesh.rotation.x += spd * 0.4;
      mat.opacity = (i === 3 ? 0.14 : 0.3) + 0.06 * Math.sin(f * 0.008 + i);
    });
    camera.position.x += (tx * 12 - camera.position.x) * 0.014;
    camera.position.y += (-ty * 12 - camera.position.y) * 0.014;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  })();
}

// ─── CURSOR ───────────────────────────────────────────────
function initCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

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
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(tr);
  })();

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .project-card, .flagship-card, .filter-pill, .contact-card')) {
      ring.classList.add('hovered');
    } else {
      ring.classList.remove('hovered');
    }
  });
}

// ─── NAVBAR & SCROLL PROGRESS ─────────────────────────────
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', scrollY > 40);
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

// ─── HAMBURGER ────────────────────────────────────────────
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.classList.toggle('active', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.nav-link').forEach((l) =>
    l.addEventListener('click', () => {
      links.classList.remove('open');
      btn.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
    })
  );
}

// ─── TYPED TEXT ───────────────────────────────────────────
function initTyped() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  const phrases = [
    'Production Full-Stack Platforms',
    'LightGBM & MLOps Pipelines',
    'AI Computer Vision Systems',
    'Constraint-Based Schedulers',
    'Cloud-Native AWS Apps',
  ];
  let pi = 0;
  let ci = 0;
  let del = false;

  function run() {
    const cur = phrases[pi];
    if (!del) {
      el.textContent = cur.slice(0, ++ci);
      if (ci === cur.length) {
        del = true;
        return setTimeout(run, 1800);
      }
    } else {
      el.textContent = cur.slice(0, --ci);
      if (ci === 0) {
        del = false;
        pi = (pi + 1) % phrases.length;
        return setTimeout(run, 350);
      }
    }
    setTimeout(run, del ? 42 : 68);
  }
  run();
}

// ─── SCROLL REVEAL ────────────────────────────────────────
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

  // Ensure hero elements are immediately visible even before scroll
  document.querySelectorAll('.hero .reveal-up').forEach((el) => el.classList.add('visible'));
}

// ─── STAT COUNTERS ────────────────────────────────────────
function initCounters() {
  const stats = document.querySelectorAll('.stat-num');
  if (!stats.length) return;

  const animateStat = (el) => {
    const target = parseFloat(el.dataset.count || '0');
    const dec = el.dataset.decimal || '';
    const suffix = el.dataset.suffix || '';
    const dur = 1400;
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
    { threshold: 0.35 }
  );
  stats.forEach((el) => obs.observe(el));
}

// ─── 3D TILT ──────────────────────────────────────────────
function initTilt() {
  const card = document.getElementById('card-3d');
  const inner = card?.querySelector('.card-3d-inner');
  if (card && inner) {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rotX = -((e.clientY - r.top - r.height / 2) / (r.height / 2)) * 12;
      const rotY = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 12;
      inner.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
    });
    card.addEventListener('mouseleave', () => {
      inner.style.transform = 'rotateX(0) rotateY(0) scale(1)';
    });
  }
}

// ─── ACTIVE NAV ───────────────────────────────────────────
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const navObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((l) => l.classList.remove('active'));
          const m = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
          if (m) m.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -45% 0px' }
  );
  sections.forEach((s) => navObs.observe(s));
}

// ─── COPY BUTTONS & TOAST ─────────────────────────────────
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
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}
