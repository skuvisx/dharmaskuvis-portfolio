export interface ProjectItem {
  slug: string;
  title: string;
  nativeTitle?: string;
  subtitle: string;
  category:
    | "Web & Full-Stack"
    | "AI & ML"
    | "Enterprise & FinTech"
    | "Digital Campaign";
  year: string;
  ownership: "Solo Build" | "Team Project";
  status: "Live on Vercel";
  liveUrl: string;
  liveDomain: string;
  repoUrl: string;
  screenshotPath: string;
  accentHex: string;
  embeddable: boolean;
  summary: string;
  problem: string;
  objectives: string[];
  verifiedFeatures: string[];
  myContribution: string;
  stack: string[];
  verifiedModules: string[];
  commitsNote: string;
}

export interface ResearchItem {
  id: string;
  code: string;
  title: string;
  category: string;
  status:
    | "Applied at Workplace"
    | "Thesis Research · In Progress"
    | "Academic Research · Applied"
    | "Product Demo · IG Reel";
  summary: string;
  methodology: string[];
  stack: string[];
  highlightNote: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: "Work" | "Leadership" | "Marketing & Media";
  location: string;
  description: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  code: string;
  description: string;
  items: { name: string; context: string }[];
}

export interface EngineeringChapter {
  index: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  metricsLabel: string;
  stack: string[];
  layerName: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  period: string;
  credentialId: string;
  verifyUrl?: string;
  skills: string[];
}

export interface GalleryPhoto {
  id: string;
  figure: string;
  src: string;
  title: string;
  category: "Stage & Campus" | "Leadership" | "Creative & Craft";
  caption: string;
  location: string;
  /** Desktop 12-col span for mathematically flush gap-free rows */
  desktopSpan: string;
  objectPosition?: string;
}

export interface CreativeHighlight {
  id: string;
  tag: string;
  title: string;
  description: string;
  platform: string;
  href: string;
}

export const PROFILE = {
  fullName: "Putra Dharma Prajna Adhitthana Bun",
  nickname: "Dharma",
  chineseName: "温志量",
  chinesePinyin: "Wēn Zhì Liàng",
  chineseDisplay: "温志量 (Wēn Zhì Liàng)",
  handle: "skuvisx",
  igHandle: "skuvis_",
  role: "Computer Science Student, Developer & Creative Builder",
  heroHeadline: "Putra Dharma Prajna Adhitthana Bun",
  heroBio:
    "Computer Science undergraduate at Universitas Bunda Mulia combining software engineering foundations with real-world work in tax administration, internal automation, hospitality, event operations, and visual media. Certified by Google for Education (Gemini) and Dicoding across AI, SQL, Data Science, and Project Management. Open to full-time roles, internships, freelance projects, and collaborations across tech, operations, and creative work.",
  availability: "Open for Work, Freelance & Collaborations",
  location: "Bekasi / Jakarta, Indonesia",
  university: "Universitas Bunda Mulia (UBM)",
  faculty: "Faculty of Technology & Design",
  major: "B.Sc. in Informatics (Computer Science)",
  cohort: "2023 – Present",
  gpa: "3.11",
  creditsCompleted: "118 Credits",
  email: "putradharma176@gmail.com",
  whatsappDisplay: "0812-2374-5971",
  whatsappUrl: "https://wa.me/6281223745971",
  githubUrl: "https://github.com/skuvisx",
  linkedinUrl: "https://www.linkedin.com/in/putradhrm/",
  instagramUrl: "https://www.instagram.com/skuvis_/",
  profileImage: "/images/profile.jpg",
  profileBaristaImage: "/images/gallery-editorial-collage.jpg",
  profileStageImage: "/images/gallery-batik-speaking.jpg",
  profileStreetImage: "/images/gallery-street-angle.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://dharmaskuvis.is-a.dev",
};

export const MARQUEE_TOKENS = [
  "PUTRA DHARMA PRAJNA ADHITTHANA BUN",
  "温志量 · WĒN ZHÌ LIÀNG",
  "NEXT.JS & TYPESCRIPT",
  "THREE.JS · WEBGL · GSAP",
  "PYTHON FASTAPI & AUTOMATION",
  "GOOGLE GEMINI CERTIFIED",
  "GEMASTIK XVII 2024",
  "VIDEO, MARKETING & OPERATIONS",
];

export const ENGINEERING_CHAPTERS: EngineeringChapter[] = [
  {
    index: "01",
    tag: "Layer 01 · Interface & Motion",
    title: "Editorial UI & Interactive 3D",
    subtitle: "Built to look distinct without making visitors hunt for buttons.",
    description:
      "I pair Next.js, TypeScript, Tailwind CSS, Three.js, GSAP, Framer Motion, and Lenis with hands-on photography and video editing instincts. Every scroll transition feels intentional while navigation stays direct.",
    metricsLabel: "Used in Netizen Waras, PawCare & Anitopia",
    stack: ["Next.js", "TypeScript", "Three.js", "GSAP", "Framer Motion", "Lenis"],
    layerName: "Front Glass",
  },
  {
    index: "02",
    tag: "Layer 02 · Application Core",
    title: "Full-Stack Web Apps & APIs",
    subtitle: "Typed React frontends backed by FastAPI, Supabase & PostgreSQL.",
    description:
      "From a complete HSK 1 to 6 Mandarin learning PWA to FastAPI digital wallet ledgers and serverless Scikit-learn/NumPy recommendations across 4,124 anime titles. Every build is live and open to inspect.",
    metricsLabel: "6 live apps on Vercel · GEMASTIK XVII participant",
    stack: ["React 18/19", "Python FastAPI", "PostgreSQL", "Supabase", "Scikit-learn", "GitHub Actions"],
    layerName: "Logic Core",
  },
  {
    index: "03",
    tag: "Layer 03 · Application Security",
    title: "Automated XSS Testing Research",
    subtitle: "Evaluating layered web defenses through reproducible experiments.",
    description:
      "Developing an automated Dynamic Application Security Testing (DAST) framework in Python that integrates OWASP ZAP and Selenium WebDriver to compare unprotected baselines (K0) against layered defenses (K1 to K3).",
    metricsLabel: "Ongoing undergraduate research at UBM",
    stack: ["OWASP ZAP", "Selenium WebDriver", "CSP", "Trusted Types", "Input Sanitization", "Python"],
    layerName: "Defense Ring",
  },
  {
    index: "04",
    tag: "Layer 04 · Workplace Automation & Ops",
    title: "Tools Built from Real Daily Work",
    subtitle: "Tax automation, bulk document renaming, barista shifts, and leadership.",
    description:
      "Working on E-Faktur and VAT recaps, building internal CORETAX matching workflows and a bulk auto-renamer for hundreds to thousands of tax files, working shifts at Kopi Konnichiwa, and leading KMB Dhammamitta UBM shaped how I solve practical problems.",
    metricsLabel: "CORETAX & Bulk Renamer · Accurate Desktop · Barista · KMB",
    stack: ["Python Automation", "Excel / E-Faktur", "Zachman EAP", "PostgreSQL", "POS & CRM"],
    layerName: "Data Base",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "mandarinpath",
    title: "MandarinPath",
    nativeTitle: "汉语之路",
    subtitle: "Mandarin Learning Web App & PWA for Indonesian Speakers",
    category: "Web & Full-Stack",
    year: "2026",
    ownership: "Solo Build",
    status: "Live on Vercel",
    liveUrl: "https://mandarinpath.vercel.app",
    liveDomain: "mandarinpath.vercel.app",
    repoUrl: "https://github.com/skuvisx/mandarinpath",
    screenshotPath: "/projects/mandarinpath.png",
    accentHex: "#10B981",
    embeddable: true,
    summary:
      "Personal Mandarin learning PWA featuring the complete HSK 1 to 6 (4,991 words) and HSK 3.0 Band 1 to 9 (10,969 words) lexicon, SM-2 spaced repetition, interactive Hanzi stroke checking, 4-tone visualization, and Supabase cloud sync.",
    problem:
      "Indonesian Mandarin learners usually jump between separate dictionaries, flashcard apps, stroke writers, and tone charts without one cohesive study workflow tailored to their native language.",
    objectives: [
      "Combine HSK vocabulary lookup, SM-2 spaced repetition, Hanzi stroke practice, tone training, and grammar inside one fast web and PWA interface.",
      "Keep daily study smooth across desktop and mobile with Supabase Auth and PostgreSQL sync.",
    ],
    verifiedFeatures: [
      "Full HSK 1 to 6 (4,991 words) & HSK 3.0 Band 1 to 9 (10,969 words) dictionary and vocabulary trainer",
      "SM-2 Spaced Repetition review queue and daily target analytics",
      "Interactive Hanzi stroke writer and real-time checker on MiZiGe canvas (hanzi-writer)",
      "Pinyin 4-tone SVG contour and tone sandhi lab with microphone recording",
      "10 App Router modules: analytics, auth, curriculum, diagnostic, grammar, listening, quiz, tones, vocabulary, writing",
      "Supabase SSR authentication, SQL migrations, and PWA manifest",
    ],
    myContribution:
      "Designed, built, and deployed end-to-end solo (9/9 commits on main), covering Next.js App Router architecture, HSK data pipelines, Supabase schema and auth, interactive Hanzi/tone modules, and Vercel hosting.",
    stack: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "hanzi-writer", "Zod", "Vitest", "PWA"],
    verifiedModules: ["/vocabulary", "/writing", "/tones", "/listening", "/grammar", "/diagnostic", "/quiz", "/analytics"],
    commitsNote: "Original repo · 9 commits by skuvisx",
  },
  {
    slug: "anitopia",
    title: "Anitopia",
    nativeTitle: "アニトピア",
    subtitle: "AI Anime Recommender (4,124 MyAnimeList Titles) & Three.js Scroll",
    category: "AI & ML",
    year: "2026",
    ownership: "Team Project",
    status: "Live on Vercel",
    liveUrl: "https://anitopia-sigma.vercel.app",
    liveDomain: "anitopia-sigma.vercel.app",
    repoUrl: "https://github.com/skuvisx/Anitopia",
    screenshotPath: "/projects/anitopia.png",
    accentHex: "#F97316",
    embeddable: true,
    summary:
      "Interactive anime discovery catalog and AI recommendation platform across 4,124 MyAnimeList titles with live Jikan API seasonal feeds, FastAPI + Scikit-learn/NumPy inference, Three.js 3D scroll, Supabase PostgreSQL history CRUD, and GitHub Actions automation.",
    problem:
      "Typical anime directories rely on plain genre tags and rarely run lightweight serverless ML recommendations alongside an expressive visual catalog.",
    objectives: [
      "Serve fast anime recommendations and score predictions within Vercel serverless limits using lightweight NumPy inference from Scikit-learn models.",
      "Deliver smooth 3D scroll visuals, Dark/Light themes, saved recommendation history, and clean search engine indexing.",
    ],
    verifiedFeatures: [
      "AI recommendation and score prediction across 4,124 MyAnimeList titles (recommender.joblib & score_predictor.joblib + NumPy serverless inference)",
      "Live seasonal trending feed via Jikan API plus automated GitHub Actions seasonal dataset/model updates",
      "Three.js 3D scroll choreography, trending carousel, anime mascot, and Dark/Light theme switcher",
      "PostgreSQL (Supabase) recommendation history CRUD (/predict) and Chart.js visuals",
      "Technical SEO: Google Site Verification, robots.txt, sitemap.xml, canonical URLs, and JSON-LD",
    ],
    myContribution:
      "Co-developed with teammate (txc) for a Python Web Framework final project. Authored 5 of 7 commits: Three.js 3D scroll experience, dark/light theme switcher, anime mascot and trending carousel, mobile layout/modal fixes, and technical SEO (robots.txt, sitemap.xml, canonical, JSON-LD).",
    stack: ["Python", "FastAPI", "Jinja2", "Three.js", "Chart.js", "Scikit-learn", "NumPy", "PostgreSQL (Supabase)", "GitHub Actions"],
    verifiedModules: ["/", "/catalog", "/predict", "/contact", "inferensi.py", "routers/api.py"],
    commitsNote: "Co-developed with txc · 5 commits by skuvisx",
  },
  {
    slug: "pawcare",
    title: "PawCare Pluit",
    subtitle: "Integrated Pet Shop, POS, Grooming, Inventory, CRM & Zachman MPTI",
    category: "Enterprise & FinTech",
    year: "2026",
    ownership: "Solo Build",
    status: "Live on Vercel",
    liveUrl: "https://pawcare-indol.vercel.app",
    liveDomain: "pawcare-indol.vercel.app",
    repoUrl: "https://github.com/skuvisx/PawCare",
    screenshotPath: "/projects/pawcare.png",
    accentHex: "#22C55E",
    embeddable: true,
    summary:
      "Pet care storefront and multi-module operations prototype translating Enterprise Architecture Planning (Zachman 6×6 Matrix) for PawCare Pluit into a live RBAC dashboard covering POS, Anti-Conflict Grooming Scheduler, Inventory, CRM, and Owner Reports.",
    problem:
      "Small pet shops often split storefront bookings, cashier POS, grooming queues, stock checks, and pet allergy notes across disconnected spreadsheets.",
    objectives: [
      "Turn my Zachman Enterprise Architecture Planning (PawCare Pluit EAP) blueprint into a tangible, clickable web system.",
      "Unify customer booking with role-based operational views inside one clean editorial interface.",
    ],
    verifiedFeatures: [
      "Storefront and online grooming booking (StorefrontView) with Pluit Maps integration and loyalty discount flow",
      "Cashier POS (PosView) and Anti-Conflict Grooming Queue Scheduler (GroomingView)",
      "Inventory and Procurement tracker (InventoryView) plus Customer/Pet CRM with allergy and points tracking (CrmView)",
      "Owner Executive Dashboard (DashboardView) and Zachman 6×6 + MPTI Control View (MptiControlView)",
      "Built on Next.js 16, React 19, Tailwind CSS v4, and Framer Motion with role switcher",
    ],
    myContribution:
      "Built solo (4/4 commits on main) using Next.js 16, React 19, TypeScript, and Framer Motion, translating my Zachman EAP research into a live multi-module application.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Lucide React", "Zachman EAP"],
    verifiedModules: ["StorefrontView", "PosView", "GroomingView", "InventoryView", "CrmView", "DashboardView", "MptiControlView"],
    commitsNote: "Original repo · 4 commits by skuvisx",
  },
  {
    slug: "netizenwaras",
    title: "Netizen Waras",
    subtitle: "Anti-Cyberbullying Campaign, 3D Web & Toxicity Analyzer",
    category: "Digital Campaign",
    year: "2026",
    ownership: "Solo Build",
    status: "Live on Vercel",
    liveUrl: "https://netizenwaras.vercel.app",
    liveDomain: "netizenwaras.vercel.app",
    repoUrl: "https://github.com/skuvisx/netizenwaras",
    screenshotPath: "/projects/netizenwaras.png",
    accentHex: "#8B5CF6",
    embeddable: true,
    summary:
      "A 12-section interactive anti-cyberbullying campaign for UBM Informatics coursework pairing React Three Fiber visuals, Recharts data charts, cyberpsychology concepts, story simulation, a 103-comment toxicity analyzer/heatmap, and an awareness quiz.",
    problem:
      "Static digital literacy posters rarely hold attention. Interactive simulations let visitors test real comment toxicity and experience digital empathy firsthand.",
    objectives: [
      "Blend data visualization, cyberpsychology theory, and interactive simulations into one memorable campaign site.",
      "Build a live comment toxicity simulator and awareness quiz to make reflection hands-on.",
    ],
    verifiedFeatures: [
      "12 editorial sections covering stats, cyberpsychology theory, story simulation, timeline, and actionable tips",
      "Live Comment Simulator and Toxicity Heatmap powered by toxicityAnalyzer.js and a 103-comment dataset",
      "Interactive charts with Recharts (CyberbullyingBarChart & RolePieChart)",
      "3D integration with Three.js (@react-three/fiber & @react-three/drei) and Framer Motion",
      "14-event timeline and interactive 4-question quiz",
    ],
    myContribution:
      "Designed and coded solo (10/10 commits on main) for a UBM Informatics midterm project, writing all 12 React sections, the toxicity analyzer, charts, 3D scene, and deployment.",
    stack: ["Next.js 14", "React 18", "JavaScript", "Tailwind CSS", "Three.js (R3F)", "Framer Motion", "Recharts"],
    verifiedModules: ["ToxicityAnalyzer", "HeatmapToxicComments", "CommentSimulator", "StorySimulation", "CyberbullyingBarChart", "QuizSection"],
    commitsNote: "Original repo · 10 commits by skuvisx",
  },
  {
    slug: "w-allet",
    title: "W-allet",
    subtitle: "Simulated Digital Wallet with FastAPI, PostgreSQL & Mobile UX",
    category: "Enterprise & FinTech",
    year: "2026",
    ownership: "Team Project",
    status: "Live on Vercel",
    liveUrl: "https://w-allet-eight.vercel.app",
    liveDomain: "w-allet-eight.vercel.app",
    repoUrl: "https://github.com/skuvisx/W-allet",
    screenshotPath: "/projects/wallet.png",
    accentHex: "#3B82F6",
    embeddable: false,
    summary:
      "Simulated digital wallet built with Python FastAPI, Jinja2, bcrypt authentication, and a 5-table PostgreSQL relational schema. Supports top-ups, peer transfers, payments, printable PDF receipts, CSV financial recaps, and Android-ready mobile navigation.",
    problem:
      "Reliable transaction systems need clean relational schemas, hashed auth, auditable receipts, exportable reports, and smooth mobile navigation.",
    objectives: [
      "Separate User and Admin dashboards over relational PostgreSQL tables with bcrypt auth.",
      "Provide printable transaction receipts, CSV-exportable recaps, and comfortable mobile ergonomics.",
    ],
    verifiedFeatures: [
      "Bcrypt login/register, profile management, and separate Admin/User dashboards",
      "Wallet flows: Top-up, Peer Balance Transfers, Service Payments, and Master CRUD",
      "Printable/PDF Transaction Receipts (/transaksi/{id}) and 6 printable/CSV-exportable reports",
      "Server-side validation, error handlers, and responsive Android mobile bottom-navigation bar",
    ],
    myContribution:
      "Co-developed with teammate (txc) for Python Web Framework coursework. Authored 3 of 4 commits: printable transaction receipts, daily/payment-method recap reports, CSV export, validation/error handlers, and Web & Android mobile UI/UX.",
    stack: ["Python", "FastAPI", "Starlette", "Jinja2", "PostgreSQL", "bcrypt", "Responsive Mobile UI", "CSV Export"],
    verifiedModules: ["auth_router.py", "dashboard_router.py", "transaksi_router.py", "laporan_router.py", "master_router.py"],
    commitsNote: "Co-developed with txc · 3 commits by skuvisx",
  },
  {
    slug: "break-the-loop-ubm",
    title: "Break the Loop UBM",
    subtitle: "Gaming Addiction Awareness & Digital Well-Being Portal",
    category: "Digital Campaign",
    year: "2026",
    ownership: "Solo Build",
    status: "Live on Vercel",
    liveUrl: "https://breaktheloopubm.vercel.app",
    liveDomain: "breaktheloopubm.vercel.app",
    repoUrl: "https://github.com/skuvisx/break-the-loop-ubm",
    screenshotPath: "/projects/breaktheloop.png",
    accentHex: "#EC4899",
    embeddable: true,
    summary:
      "Zero-dependency single-file awareness portal created for a UBM Cyberpsychology final project, helping students recognize gaming addiction loops through self-check prompts, habit tracking, wellness reads, and campaign media.",
    problem:
      "Students caught in compulsive gaming cycles need a fast, approachable self-check page that opens instantly on any phone or laptop.",
    objectives: [
      "Ship a lightweight static portal with zero framework bloat.",
      "Combine self-check flow, habit tracking ideas, and cyberpsychology education in one clean page.",
    ],
    verifiedFeatures: [
      "Single-file HTML/CSS/JS build with near-instant page load",
      "Sections: Education, Self-Check, Habits Tracker, Wellness Blog, and Campaign Media",
      "Live deployment on Vercel for a UBM Cyberpsychology final presentation",
    ],
    myContribution:
      "Built and deployed solo (6/6 commits on main) on Vercel.",
    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "Vercel"],
    verifiedModules: ["Education", "Self-Check", "Habits Tracker", "Wellness Blog", "Campaign Media"],
    commitsNote: "Original repo · 6 commits by skuvisx",
  },
];

export const RESEARCH_AND_RD: ResearchItem[] = [
  {
    id: "coretax-gl-reconciliation",
    code: "01",
    title: "CORETAX Tax Automation & Bulk Document Auto-Renamer",
    category: "Workplace Automation · Tax & Finance Ops",
    status: "Applied at Workplace",
    summary:
      "Built and applied directly during my work as Staff Tax Admin at PT. Obor Maju Jaya (Obor Machinery Co.): an internal workflow automating CORETAX vs General Ledger (GL) PK reconciliation alongside a batch auto-rename program that reads and renames hundreds to thousands of tax files in a single run to match strict company archive formats.",
    methodology: [
      "Automated CORETAX DPP vs GL PK matching in Excel and Python to flag matched records, missing entries, and value differences faster",
      "Created a batch document auto-renamer capable of processing hundreds to thousands of documents in one standardized naming run",
      "Cut repetitive manual filing errors and sped up monthly VAT and income tax recap preparation",
    ],
    stack: ["Python", "Excel Automation", "Batch File Processing", "CORETAX & E-Faktur", "GL Reconciliation"],
    highlightNote:
      "Used internally for real company tax administration workflows; source files remain private to protect company data.",
  },
  {
    id: "xss-thesis",
    code: "02",
    title: "Automated XSS Security Testing Framework & Layered Defense Evaluation",
    category: "Cybersecurity · Undergraduate Thesis",
    status: "Thesis Research · In Progress",
    summary:
      "Developing an automated Dynamic Application Security Testing (DAST) framework in Python that pairs OWASP ZAP scanning with Selenium WebDriver browser verification to evaluate layered defenses (K0 baseline vs K1 to K3 hardened configurations) against Reflected and Stored XSS.",
    methodology: [
      "K0 Baseline: Unprotected student portal target for controlled vulnerability detection",
      "K1 to K3 Layered Defenses: Input Sanitization, Output Encoding, Content Security Policy (CSP), Trusted Types, and Redirect Allowlisting",
      "Automated verification loop combining OWASP ZAP API with Selenium browser checks to reduce false positives",
    ],
    stack: ["Python", "OWASP ZAP", "Selenium WebDriver", "DAST", "CSP", "Trusted Types"],
    highlightNote:
      "Active undergraduate thesis at Universitas Bunda Mulia. Experimental results will only be published after controlled runs finish.",
  },
  {
    id: "rapikas-umkm",
    code: "03",
    title: "RapiKas: WhatsApp Cashflow & Stock Assistant for Indonesian SMEs",
    category: "FinTech · Small Business Tooling",
    status: "Product Demo · IG Reel",
    summary:
      "Showcased via Instagram Reels (Dec 2026): a chat-first bookkeeping and inventory assistant built for Indonesian micro and small businesses (30.2M+ SMEs), turning everyday WhatsApp expense texts or receipt photos into structured COGS, stock updates, and daily net profit.",
    methodology: [
      "Removes heavy accounting dashboards so small business owners can record cashflow straight inside WhatsApp",
      "Shaped directly by real tax administration, bookkeeping, and coffee/retail floor experience",
    ],
    stack: ["WhatsApp Workflow", "Cashflow & COGS", "Inventory Tracking", "Product Demo"],
    highlightNote:
      "Featured publicly on @skuvis_ Reels (Dec 2026); currently in active product validation.",
  },
  {
    id: "pawcare-eap",
    code: "04",
    title: "PawCare Pluit: Enterprise Architecture Planning (Zachman 6×6)",
    category: "Enterprise Architecture · Information Systems",
    status: "Academic Research · Applied",
    summary:
      "Business, information systems, and technology architecture analysis for PawCare Pluit, mapping operational bottlenecks across storefront, grooming, inventory, and CRM directly into the live PawCare web prototype.",
    methodology: [
      "Mapped Business, Information Systems, and Technology Architecture matrices (Zachman 6×6)",
      "Translated Zachman and MPTI governance controls into the working PawCare web app",
    ],
    stack: ["Zachman Framework", "Business Process Analysis", "MPTI Governance", "Information Systems"],
    highlightNote:
      "Directly implemented in the live PawCare Pluit web prototype.",
  },
];

/**
 * 9 100% REAL photos of Dharma arranged into 4 mathematically flush 12-column rows on desktop:
 * Row 1: 7 + 5 = 12
 * Row 2: 4 + 4 + 4 = 12
 * Row 3: 7 + 5 = 12
 * Row 4: 6 + 6 = 12
 * ZERO AI-generated meme photos, ZERO empty grid gaps!
 */
export const VISUAL_DOSSIER: GalleryPhoto[] = [
  {
    id: "panel-speaker",
    figure: "01 · UBM Auditorium",
    src: "/images/gallery-panel-speaker.jpg",
    title: "Panel Speaker on Campus Stage",
    category: "Stage & Campus",
    caption:
      "Speaking on the main UBM auditorium panel representing KMB Dhammamitta alongside campus leadership.",
    location: "Universitas Bunda Mulia",
    desktopSpan: "lg:col-span-7",
    objectPosition: "object-center",
  },
  {
    id: "barista-konnichiwa",
    figure: "02 · Barista Floor",
    src: "/images/gallery-editorial-collage.jpg",
    title: "Behind the Bar at Kopi Konnichiwa",
    category: "Creative & Craft",
    caption:
      "Hands-on service discipline, speed under rush hours, and visual collage craft from my time as Barista (Sep to Nov 2026).",
    location: "Kopi Konnichiwa",
    desktopSpan: "lg:col-span-5",
    objectPosition: "object-top",
  },
  {
    id: "certificate",
    figure: "03 · Recognition",
    src: "/images/gallery-certificate.jpg",
    title: "Certificate of Appreciation",
    category: "Leadership",
    caption:
      "Receiving recognition on stage for leadership and speaker contributions at Universitas Bunda Mulia.",
    location: "Universitas Bunda Mulia",
    desktopSpan: "lg:col-span-4",
    objectPosition: "object-top",
  },
  {
    id: "street-angle",
    figure: "04 · Visual Study",
    src: "/images/gallery-street-angle.jpg",
    title: "0.5x Wide-Angle Editorial Frame",
    category: "Creative & Craft",
    caption:
      "Experimenting with perspective, grain, and bold framing. The same visual sensibility I carry into web layouts and Reels.",
    location: "@skuvis_",
    desktopSpan: "lg:col-span-4",
    objectPosition: "object-center",
  },
  {
    id: "batik-elevator",
    figure: "05 · Daily Shift",
    src: "/images/gallery-elevator.jpg",
    title: "Between Campus, Work & Projects",
    category: "Creative & Craft",
    caption:
      "Balancing university classes, office administration shifts, creative shoots, and late-night builds.",
    location: "Jakarta",
    desktopSpan: "lg:col-span-4",
    objectPosition: "object-[50%_25%]",
  },
  {
    id: "kmb-team",
    figure: "06 · Leadership",
    src: "/images/gallery-kmb-team.jpg",
    title: "KMB Dhammamitta UBM Cohort (2025 to 2026)",
    category: "Leadership",
    caption:
      "Leading Period KMB-19 (Jun 2025 to Jun 2026): cross-division programs, budget tracking, inventory, and a 52-slide annual financial accountability report.",
    location: "Mudita Center · Jakarta",
    desktopSpan: "lg:col-span-7",
    objectPosition: "object-center",
  },
  {
    id: "batik-speaking",
    figure: "07 · Public Speaking",
    src: "/images/gallery-batik-speaking.jpg",
    title: "Community Address in Batik",
    category: "Leadership",
    caption:
      "Delivering remarks to cross-campus student communities with clarity and composure.",
    location: "Jakarta",
    desktopSpan: "lg:col-span-5",
    objectPosition: "object-top",
  },
  {
    id: "speaking-kmb",
    figure: "08 · Facilitation",
    src: "/images/gallery-speaking.jpg",
    title: "Facilitating Campus Sessions",
    category: "Stage & Campus",
    caption:
      "Guiding workshops, Dharma discussions, and student meetings across campus divisions.",
    location: "UBM Campus",
    desktopSpan: "lg:col-span-6",
    objectPosition: "object-top",
  },
  {
    id: "waisak-joy",
    figure: "09 · Campus Ops",
    src: "/images/gallery-waisak.jpg",
    title: "Vesak Celebration & Event Coordination",
    category: "Stage & Campus",
    caption:
      "Keeping campus events structured, warm, and smoothly executed from planning to stage.",
    location: "Universitas Bunda Mulia",
    desktopSpan: "lg:col-span-6",
    objectPosition: "object-top",
  },
];

export const CREATIVE_HIGHLIGHTS: CreativeHighlight[] = [
  {
    id: "ig-rapikas",
    tag: "Product Demo · Dec 2026",
    title: "RapiKas SME Product Reel",
    description:
      "Scripted, filmed, and edited a product demo introducing a WhatsApp cashflow and stock assistant for Indonesian micro and small businesses.",
    platform: "Instagram Reels (@skuvis_)",
    href: "https://www.instagram.com/skuvis_/reel/Dgfn6UATwry/",
  },
  {
    id: "ig-tanz",
    tag: "Marketing & Video Edit",
    title: "TANZ Parfume Promo Campaign",
    description:
      "Handled marketing, promotional video editing, and reselling for TANZ 30ml EDP, backed by real buyer ratings (8/10 and 9.5/10 in Highlights).",
    platform: "Instagram Reels & Highlights",
    href: "https://www.instagram.com/skuvis_/reel/DbN6mFuTG_S/",
  },
  {
    id: "ig-media-div",
    tag: "Media Division · Videography",
    title: "Mitta Day Event Recap",
    description:
      "Shot, color-graded, and edited event coverage behind the camera for the campus Media Division.",
    platform: "Instagram Reels (@skuvis_)",
    href: "https://www.instagram.com/skuvis_/reel/Dc87yPpTqFy/",
  },
  {
    id: "ig-collab",
    tag: "Paid Partnership",
    title: "Sponsored Culinary Reel",
    description:
      "Produced a sponsored short-form cooking Reel (#koepoekoepoe), handling pacing, lighting, and rhythmic editing.",
    platform: "Instagram Paid Partnership",
    href: "https://www.instagram.com/skuvis_/reel/DVal0lME6xg/",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages & Core CS",
    code: "01",
    description:
      "Algorithmic base backed by A grades in Advanced Algorithms, Data Structures & Statistics, plus GEMASTIK XVII 2024.",
    items: [
      { name: "TypeScript", context: "MandarinPath, PawCare" },
      { name: "JavaScript (ES6+)", context: "Netizen Waras, Break the Loop" },
      { name: "Python", context: "Anitopia, W-allet, Tax Automation, XSS" },
      { name: "HTML5 & CSS3", context: "All web projects" },
      { name: "SQL", context: "PostgreSQL, Supabase, Dicoding SQL" },
      { name: "C++, C#, Flutter/Dart", context: "Academic OOP & Mobile coursework" },
    ],
  },
  {
    category: "Frontend, 3D & Motion",
    code: "02",
    description:
      "Responsive editorial interfaces with Three.js, GSAP, Framer Motion, and Lenis.",
    items: [
      { name: "Next.js (14–16)", context: "App Router, SSR, Technical SEO" },
      { name: "React (18–19)", context: "Modular component architecture" },
      { name: "Tailwind CSS (v3/v4)", context: "Design systems & dark/light themes" },
      { name: "Three.js & R3F", context: "Anitopia, Netizen Waras, Portfolio" },
      { name: "GSAP & Lenis", context: "ScrollTrigger choreography & smooth scroll" },
      { name: "Framer Motion", context: "PawCare, Netizen Waras, micro-interactions" },
      { name: "Recharts & Chart.js", context: "Interactive analytics & data viz" },
    ],
  },
  {
    category: "Backend, Data & AI",
    code: "03",
    description:
      "Structured APIs, relational databases, and applied AI tools (Google Gemini Certified & Dicoding AI/Data Science).",
    items: [
      { name: "FastAPI & Jinja2", context: "Anitopia & W-allet backends" },
      { name: "Supabase & PostgreSQL", context: "Auth, SSR, relational tables, CRUD" },
      { name: "Scikit-learn & NumPy", context: "Anitopia 4,124-title recommender" },
      { name: "Google Gemini & NotebookLM", context: "Google for Education Certified (24 JP)" },
      { name: "Pandas & Batch Scripts", context: "CORETAX matching & bulk file renamer" },
      { name: "Zod & Vitest", context: "Validation & unit tests in MandarinPath" },
    ],
  },
  {
    category: "Cybersecurity & Deployment",
    code: "04",
    description:
      "Security-first web mindset supported by active automated XSS DAST research.",
    items: [
      { name: "OWASP ZAP", context: "Automated XSS DAST research" },
      { name: "Selenium WebDriver", context: "Browser security verification" },
      { name: "XSS Layered Defense", context: "Sanitization, Encoding, CSP, Trusted Types" },
      { name: "Git & GitHub Actions", context: "Version control & seasonal ML CI" },
      { name: "Vercel & Technical SEO", context: "Production deploys, sitemap, JSON-LD" },
    ],
  },
  {
    category: "Finance Ops, Media & Hospitality",
    code: "05",
    description:
      "Cross-functional discipline from tax administration, accounting, barista work, video editing, and leadership.",
    items: [
      { name: "Excel, CORETAX & E-Faktur", context: "1 yr VAT & income tax recap & automation" },
      { name: "Accurate Desktop", context: "Petty cash & accounting journals" },
      { name: "Project Management", context: "Dicoding Certified · KMB President" },
      { name: "Video & Photo Editing", context: "CapCut, Lightroom, Canva, Veo 3, TANZ" },
      { name: "Barista & Hospitality", context: "Kopi Konnichiwa · PRJ · Semasa Di" },
    ],
  },
];

export const COURSEWORK_HIGHLIGHTS = [
  { course: "Advanced Algorithms", grade: "A", credits: 4 },
  { course: "Data Structures", grade: "A", credits: 4 },
  { course: "Statistics & Probability", grade: "A", credits: 2 },
  { course: "Cybersecurity Forensics", grade: "B+", credits: 4 },
  { course: "Software Engineering", grade: "B+", credits: 4 },
  { course: "Human-Computer Interaction", grade: "B+", credits: 4 },
  { course: "Computer Graphics", grade: "B+", credits: 2 },
  { course: "Game Programming", grade: "B+", credits: 4 },
  { course: "IT Research Methods", grade: "B+", credits: 2 },
  { course: "Entrepreneurship", grade: "B+", credits: 4 },
  { course: "Artificial Intelligence", grade: "B", credits: 4 },
  { course: "Cybersecurity", grade: "B", credits: 4 },
  { course: "UI/UX Design", grade: "B", credits: 4 },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "kopi-konnichiwa",
    period: "Sep 2026 – Nov 2026",
    role: "Barista",
    organization: "Kopi Konnichiwa",
    type: "Work",
    location: "Indonesia · On-site",
    description:
      "Prepared specialty coffee and beverage orders with consistent quality while maintaining fast, friendly customer service during peak hours.",
    highlights: [
      "Crafted espresso and signature Japanese-style coffee drinks to recipe standards under fast-paced shift volume",
      "Handled front-counter customer communication, POS order flow, and clean bar station operations",
    ],
  },
  {
    id: "kmb-president",
    period: "Jun 2025 – Jun 2026",
    role: "President",
    organization: "KMB Dhammamitta (Universitas Bunda Mulia)",
    type: "Leadership",
    location: "North Jakarta · On-site",
    description:
      "Led the Buddhist student community at UBM for Period KMB-19, steering campus programs, financial accountability, and cross-university networks.",
    highlights: [
      "Directed organizational strategy, division coordination, and smooth handover to Period KMB-20",
      "Managed organizational financial reporting, budget realization tracking, inventory documentation, and a 52-slide annual accountability report",
      "Represented UBM on auditorium panels and across external Buddhist youth organizations",
    ],
  },
  {
    id: "obor-maju-jaya",
    period: "Feb 2025 – Jan 2026",
    role: "Staff Tax Admin (Full-Time)",
    organization: "PT. Obor Maju Jaya / Obor Machinery Co.",
    type: "Work",
    location: "Jakarta, Indonesia · On-site",
    description:
      "Managed monthly tax administration workflows, E-Faktur submissions, and internal automation scripts to cut repetitive spreadsheet and filing bottlenecks.",
    highlights: [
      "Compiled and verified monthly VAT and income tax recap data in Microsoft Excel and prepared E-Faktur submissions",
      "Applied an internal CORETAX vs GL PK matching workflow to speed up monthly discrepancy checks",
      "Built a batch auto-rename program to standardize hundreds to thousands of tax document files in a single run",
    ],
  },
  {
    id: "pramata-makmur",
    period: "Nov 2024 – Jan 2025",
    role: "Assistant Accountant (Contract)",
    organization: "Pramata Makmur Bersama",
    type: "Work",
    location: "Bekasi, West Java · On-site",
    description:
      "Supported day-to-day bookkeeping operations and petty cash accountability using Accurate Desktop.",
    highlights: [
      "Managed petty cash valuation, verification, and disbursement logs",
      "Recorded daily accounting journal entries cleanly inside Accurate Desktop",
    ],
  },
  {
    id: "kmb-spiritual",
    period: "Oct 2023 – Jun 2025",
    role: "Spiritual Coordinator & Public Relations Staff",
    organization: "KMB Dhammamitta (Universitas Bunda Mulia)",
    type: "Leadership",
    location: "Jakarta · UBM",
    description:
      "Progressed from Public Relations Staff and Media Division to Spiritual Coordinator prior to serving as President.",
    highlights: [
      "Coordinated campus spiritual sessions, Dharma discussions, Kathina Puja public relations and registration, and Meet & Greet operator duties",
      "Contributed poster design, photography, and Media Division videography and editing (Mitta Day)",
    ],
  },
  {
    id: "semasa-magix",
    period: "Apr 2024 – Jun 2026",
    role: "Event Crew & Volunteer Operator",
    organization: "Semasa Di · Magix Metro Media (Jakarta Fair) · Berkah Dharma Lestari",
    type: "Work",
    location: "Jakarta, Indonesia · On-site",
    description:
      "Frontline crowd operations, visitor guidance, and live event operator across recurring Jakarta public events.",
    highlights: [
      "Gate Crew at Semasa Piknik (annual 2024 to 2026): visitor navigation and conducive crowd flow",
      "Event Crew at Jakarta Fair (PRJ) Eid Festival with Magix Metro Media (Kopi Tubruk Gadjah booth)",
      "Volunteer Operator at Berkah Dharma Lestari for Master Hsin Ting Dhammatalks (Sep 2024)",
    ],
  },
  {
    id: "tanz-parfume",
    period: "2025 – 2026",
    role: "Marketing, Video Promotion Editor & Reseller",
    organization: "TANZ Parfume / TANZ Collection",
    type: "Marketing & Media",
    location: "Bekasi / Online",
    description:
      "Handled promotional content production, digital marketing, and direct reselling for TANZ 30ml Eau de Parfum.",
    highlights: [
      "Shot and edited promotional Reels showcasing TANZ fragrances (including Scandaliesm 30ml EDP)",
      "Managed direct reseller outreach, customer follow-ups, and verified buyer testimonials (8/10 and 9.5/10 ratings)",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Gemini Certified University Student",
    issuer: "Google for Education",
    period: "Dec 2026 – Dec 2029",
    credentialId: "Accredible Verified",
    verifyUrl:
      "https://edu.google.accredible.com/99be2fff-9afe-4580-993e-25b27988219b#acc.coX346aF",
    skills: ["Google Gemini", "Applied Generative AI", "Higher Education"],
  },
  {
    title: "Gemini Academy for Higher Education Training & Certification (24 JP)",
    issuer: "Google for Education · Paideia Educational Solutions (UBM)",
    period: "Issued Dec 1, 2026",
    credentialId: "GGLM26120215",
    skills: ["Deep Research", "NotebookLM", "Veo 3", "Vibe Coding", "Gemini Live"],
  },
  {
    title: "Basic Project Management",
    issuer: "Dicoding Academy",
    period: "Oct 2024 – Oct 2027",
    credentialId: "MRZMYL1LKZYQ",
    skills: ["Project Management"],
  },
  {
    title: "Learn Basic AI",
    issuer: "Dicoding Academy",
    period: "Oct 2024 – Oct 2027",
    credentialId: "MRZMY85K3ZYQ",
    skills: ["Artificial Intelligence", "Deep Learning"],
  },
  {
    title: "Learn Basic Data Science",
    issuer: "Dicoding Academy",
    period: "Oct 2024 – Oct 2027",
    credentialId: "L4PQ5QWVQZO1",
    skills: ["Data Science", "Excel", "CRISP-DM"],
  },
  {
    title: "Learn Basic Structured Query Language (SQL)",
    issuer: "Dicoding Academy",
    period: "Oct 2024 – Oct 2027",
    credentialId: "NVP747RERPR0",
    skills: ["SQL", "DBMS"],
  },
  {
    title: "Learn Personal Development Strategy",
    issuer: "Dicoding Academy",
    period: "Oct 2024",
    credentialId: "6RPNY1JD9Z2M",
    skills: ["Personal Development", "Mindfulness"],
  },
];

export const ACADEMIC_COMPETITIONS = [
  "GEMASTIK XVII 2024: Participant, Software Development Division",
  "National Mathematical Olympiad (NaMO) 2020: Participant (Math Q.A & Zenius)",
  "Vice Chairman, Buddhist Youth of Ananda (BIYODA), SMA Ananda Bekasi (2022 to 2023)",
];

export const LANGUAGES = [
  { name: "Indonesian", level: "Native / Professional" },
  { name: "English", level: "B1 Intermediate" },
  { name: "Mandarin Chinese", level: "A1 Elementary" },
];
