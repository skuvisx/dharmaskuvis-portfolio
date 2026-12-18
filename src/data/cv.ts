export interface CvRoleGroup {
  heading?: string;
  bullets: string[];
}

export interface CvExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  context?: string;
  groups: CvRoleGroup[];
  keyImpact?: string;
}

export interface CvProjectEntry {
  id: string;
  title: string;
  ownership: string;
  stack: string;
  url?: string;
  urlLabel?: string;
  description: string;
}

export const CV_HEADER = {
  fullName: "PUTRA DHARMA PRAJNA ADHITTHANA BUN",
  subtitle:
    "Informatics Undergraduate · Full-Stack Web Developer · Workplace Automation & Operations",
  alias: "Dharma · 温志量 (Wēn Zhì Liàng)",
  location: "Bekasi / Jakarta, Indonesia",
  phone: "+62 812-2374-5971",
  email: "putradharma176@gmail.com",
  portfolioUrl: "https://dharmaskuvis-portfolio.vercel.app",
  portfolioLabel: "dharmaskuvis-portfolio.vercel.app",
  linkedinUrl: "https://www.linkedin.com/in/putradhrm/",
  linkedinLabel: "linkedin.com/in/putradhrm",
  githubUrl: "https://github.com/skuvisx",
  githubLabel: "github.com/skuvisx",
  photo: "/images/profile.jpg",
};

export const CV_SUMMARY: string[] = [
  "Final-year Computer Science (Informatics) student at Universitas Bunda Mulia (GPA 3.11/4.00) with practical experience across full-stack web development, tax administration, bookkeeping, hospitality, and event operations. Builds web applications with Next.js, TypeScript, Python FastAPI, PostgreSQL, and Supabase alongside internal tools that streamline repetitive office work.",
  "Shipped six live web applications on Vercel, automated monthly tax reconciliation and bulk file naming during full-time office work at PT. Obor Maju Jaya, and served as President of KMB Dhammamitta UBM (2025 to 2026). Holds Google for Education (Gemini) and Dicoding certifications; open to full-time roles, internships, freelance projects, and cross-functional work.",
];

export const CV_COMPETENCIES: string[] = [
  "Full-Stack Web Development",
  "Tax & Financial Administration",
  "Process & Workflow Automation",
  "Python & REST API Engineering",
  "Relational Databases (SQL)",
  "Web Application Security (XSS)",
  "UI/UX & Interactive 3D Web",
  "Organizational Leadership",
  "Video Editing & Digital Marketing",
];

export const CV_WORK_EXPERIENCE: CvExperienceEntry[] = [
  {
    id: "kopi-konnichiwa",
    role: "Barista",
    organization: "Kopi Konnichiwa",
    period: "Sep 2026 - Nov 2026",
    location: "Indonesia (On-site)",
    context:
      "Specialty coffee outlet serving espresso-based and Japanese-style beverages.",
    groups: [
      {
        bullets: [
          "Prepared espresso and signature beverages to recipe and presentation standards during busy shift hours.",
          "Handled front-counter customer service, POS order flow, and daily bar station cleanliness and stock prep.",
        ],
      },
    ],
  },
  {
    id: "obor-maju-jaya",
    role: "Staff Tax Admin (Full-Time)",
    organization: "PT. Obor Maju Jaya (Obor Machinery Co.)",
    period: "Feb 2025 - Jan 2026",
    location: "Jakarta (On-site)",
    context:
      "Machinery trading company managing monthly corporate VAT, income tax reporting, and financial archives.",
    groups: [
      {
        heading: "Tax Administration & Reporting",
        bullets: [
          "Compiled, verified, and reconciled monthly VAT (PPN) and income tax (PPh) recap data in Microsoft Excel and prepared E-Faktur submissions.",
          "Organized monthly corporate tax records and supporting vouchers to keep filing ready for compliance reviews.",
        ],
      },
      {
        heading: "Internal Automation & Tooling",
        bullets: [
          "Built and applied an internal CORETAX vs. General Ledger (GL) PK matching workflow in Excel and Python to flag mismatched or missing entries faster.",
          "Created a batch auto-rename script capable of reading and renaming hundreds to thousands of tax files in one run to match strict company naming standards.",
        ],
      },
    ],
    keyImpact:
      "Automated repetitive monthly tax reconciliation and bulk file naming on the job, reducing manual clerical errors and cutting time spent on closing prep.",
  },
  {
    id: "pramata-makmur",
    role: "Assistant Accountant (Contract)",
    organization: "Pramata Makmur Bersama",
    period: "Nov 2024 - Jan 2025",
    location: "Bekasi (On-site)",
    groups: [
      {
        bullets: [
          "Managed daily petty cash valuation, receipt verification, and disbursement logs.",
          "Recorded daily accounting journal entries accurately inside Accurate Desktop.",
        ],
      },
    ],
  },
  {
    id: "event-ops",
    role: "Event Crew & Operational Support",
    organization:
      "Semasa Di · Magix Metro Media (Jakarta Fair) · Berkah Dharma Lestari",
    period: "Apr 2024 - Jun 2026",
    location: "Jakarta (On-site)",
    groups: [
      {
        bullets: [
          "Served as Gate Crew at Semasa Piknik (annual 2024 to 2026), guiding visitors and keeping multi-day venue flow orderly.",
          "Supported booth operations at Jakarta Fair (PRJ) Eid Festival with Magix Metro Media (Kopi Tubruk Gadjah) and served as Volunteer Operator for Master Hsin Ting Dhammatalks (Sep 2024).",
        ],
      },
    ],
  },
];

export const CV_PROJECTS: CvProjectEntry[] = [
  {
    id: "mandarinpath",
    title: "MandarinPath",
    ownership: "Solo Build",
    stack: "Next.js 14, TypeScript, Supabase, PostgreSQL, PWA",
    url: "https://mandarinpath.vercel.app",
    urlLabel: "mandarinpath.vercel.app",
    description:
      "Built a full-stack Mandarin learning PWA covering HSK 1 to 6 (4,991 words) and HSK 3.0 (10,969 words) with SM-2 spaced repetition, interactive Hanzi stroke checking, 4-tone contour training, and Supabase cloud sync.",
  },
  {
    id: "anitopia",
    title: "Anitopia",
    ownership: "Team Project",
    stack: "Python, FastAPI, Scikit-learn, NumPy, Three.js, PostgreSQL",
    url: "https://anitopia-sigma.vercel.app",
    urlLabel: "anitopia-sigma.vercel.app",
    description:
      "Co-developed an AI anime discovery and recommendation platform across 4,124 MyAnimeList titles with live Jikan API feeds and GitHub Actions automation. Authored the Three.js 3D scroll experience, theme switcher, mobile layout fixes, and technical SEO.",
  },
  {
    id: "pawcare",
    title: "PawCare Pluit",
    ownership: "Solo Build",
    stack: "Next.js 16, React 19, TypeScript, Framer Motion, Zachman EAP",
    url: "https://pawcare-indol.vercel.app",
    urlLabel: "pawcare-indol.vercel.app",
    description:
      "Translated an Enterprise Architecture Planning (Zachman 6x6) blueprint into a live role-based pet shop prototype unifying online booking, cashier POS, anti-conflict grooming queue, inventory tracking, CRM, and owner dashboards.",
  },
  {
    id: "additional-live",
    title: "W-allet, Netizen Waras & Break the Loop UBM",
    ownership: "Solo & Team Builds",
    stack: "FastAPI, PostgreSQL, Next.js, Three.js (R3F), Recharts",
    url: "https://dharmaskuvis-portfolio.vercel.app/#work",
    urlLabel: "All 6 live apps on portfolio",
    description:
      "Co-built W-allet (FastAPI digital wallet with printable PDF receipts, CSV financial recaps, and mobile navigation); built Netizen Waras (12-section 3D anti-cyberbullying site with a 103-comment toxicity analyzer) and Break the Loop UBM.",
  },
  {
    id: "xss-thesis",
    title: "Automated XSS Security Testing Framework (Undergraduate Thesis)",
    ownership: "In Progress",
    stack: "Python, OWASP ZAP, Selenium WebDriver, CSP, Trusted Types",
    description:
      "Developing a Python DAST framework combining OWASP ZAP scanning with Selenium browser verification to evaluate unprotected web baselines (K0) against layered XSS defenses (K1 to K3: input sanitization, output encoding, CSP, and Trusted Types).",
  },
];

export const CV_LEADERSHIP: CvExperienceEntry[] = [
  {
    id: "kmb-ubm",
    role: "President (Period KMB-19)",
    organization: "KMB Dhammamitta, Universitas Bunda Mulia",
    period: "Jun 2025 - Jun 2026",
    location: "North Jakarta",
    groups: [
      {
        bullets: [
          "Led the campus Buddhist student organization, steering cross-division programs, auditorium panel representation, external youth partnerships, and transition to Period KMB-20.",
          "Managed annual budget tracking, expense realization, inventory records, and delivered a 52-slide financial accountability report.",
          "Progressed from Public Relations & Media Staff and Spiritual Coordinator (Oct 2023 - Jun 2025), coordinating Dharma discussions, Kathina Puja registration, and Mitta Day event videography.",
        ],
      },
    ],
  },
  {
    id: "tanz-parfume",
    role: "Marketing, Promotional Video Editor & Reseller",
    organization: "TANZ Parfume / TANZ Collection",
    period: "2025 - 2026",
    location: "Bekasi / Online",
    groups: [
      {
        bullets: [
          "Filmed and edited short-form promotional Reels for TANZ 30ml EDP fragrances while managing direct reseller sales, customer follow-ups, and verified buyer feedback (8/10 to 9.5/10 ratings).",
        ],
      },
    ],
  },
];

export const CV_EDUCATION = [
  {
    degree: "Bachelor of Computer Science (Informatics)",
    institution: "Universitas Bunda Mulia (UBM), Jakarta",
    period: "Sep 2023 - Present",
    details:
      "Faculty of Technology & Design | Current GPA: 3.11 / 4.00 (118 credits completed)",
  },
  {
    degree: "High School Diploma (Natural Science)",
    institution: "SMA Ananda Bekasi",
    period: "2020 - 2023",
    details:
      "Vice Chairman, Buddhist Youth of Ananda (BIYODA) · GoodNews Journalism · Youth Science Club (KIR)",
  },
];

export const CV_CERTIFICATIONS: {
  title: string;
  detail: string;
  verifyUrl?: string;
}[] = [
  {
    title: "Gemini Certified University Student",
    detail: "Google for Education (Dec 2026 - Dec 2029, Accredible Verified)",
    verifyUrl:
      "https://edu.google.accredible.com/99be2fff-9afe-4580-993e-25b27988219b#acc.coX346aF",
  },
  {
    title: "Gemini Academy for Higher Education (24 JP)",
    detail:
      "Google for Education & Paideia Educational Solutions (Issued Dec 2026, ID: GGLM26120215)",
  },
  {
    title: "Dicoding Academy Verified Certifications (5 Credentials)",
    detail:
      "Basic Project Management, Learn Basic AI, Learn Basic Data Science, Learn Basic SQL, and Personal Development Strategy (Oct 2024 - Oct 2027)",
  },
  {
    title: "GEMASTIK XVII 2024",
    detail:
      "Participant, Software Development Division (National Student ICT Competition)",
  },
  {
    title: "National Mathematical Olympiad (NaMO) 2020",
    detail: "Participant (Math Q.A & Zenius)",
  },
];

export const CV_SKILLS_TABLE = [
  {
    label: "Languages",
    value:
      "Indonesian (Native) · English (B1 Intermediate) · Mandarin Chinese (A1 Elementary)",
  },
  {
    label: "Web & Frontend",
    value:
      "TypeScript · JavaScript (ES6+) · HTML5/CSS3 · Next.js · React · Tailwind CSS · Three.js · GSAP · Framer Motion",
  },
  {
    label: "Backend & Data",
    value:
      "Python · FastAPI · PostgreSQL · Supabase · SQL · Scikit-learn · NumPy · Pandas · Zod · Vitest",
  },
  {
    label: "Security & Tools",
    value:
      "OWASP ZAP · Selenium WebDriver · CSP & Trusted Types · Git & GitHub Actions · Vercel · Technical SEO",
  },
  {
    label: "Finance & Media",
    value:
      "Microsoft Excel · CORETAX & E-Faktur · Accurate Desktop · CapCut · Adobe Lightroom · Canva · Google Gemini",
  },
];
