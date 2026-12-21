export interface ProjectPreviewVisual {
  id: string;
  title: string;
  caption: string;
  theme:
    | 'gokalifree-tools'
    | 'gokalifree-sandbox'
    | 'gokalifree-articles'
    | 'pms-erp'
    | 'autoanalyst'
    | 'empty-slot';
  metricBadge: string;
}

export interface ProjectItem {
  number: string;
  slug: string;
  isEmptyTemplate?: boolean;
  name: string;
  category: string;
  tagline: string;
  liveUrl: string;
  repoUrl: string;
  role: string;
  timeline: string;
  summary: string;
  challenge: string;
  architecture: string;
  results: string[];
  techStack: string[];
  previews: [ProjectPreviewVisual, ProjectPreviewVisual, ProjectPreviewVisual];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  status: string;
  highlights: string[];
}

export interface SkillCategoryItem {
  id: string;
  category: string;
  badge: string;
  summary: string;
  skills: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'NILESH THOKALE',
    fullName: 'Nilesh Thokale',
    heroHeading: "HI, I'M NILESH",
    heroSubtitle:
      'COMPUTER SCIENCE GRADUATE (B.C.S.) PURSUING M.SC. IN DATA SCIENCE — PASSIONATE ABOUT CRAFTING BOLD WEB APPS, AI SOLUTIONS & GOKALIFREE.IN',
    role: 'Computer Science Graduate (B.C.S.) · Pursuing M.Sc. in Data Science',
    university: 'Savitribai Phule Pune University (SPPU)',
    focus: 'Web Development, Cybersecurity Learning & AI-Assisted Engineering',
    location: 'Ahilyanagar, Maharashtra, India',
    phone: '+91 97664 07124',
    email: 'nileshthokale0@gmail.com',
    portfolioUrl: 'https://nileshthokale.vercel.app/',
    mainPlatformUrl: 'https://gokalifree.in',
    resumePdfUrl: '/assets/aistudio/Nilesh_Thokale_Resume_79f388ed.pdf',
    socials: {
      portfolio: 'https://nileshthokale.vercel.app/',
      github: 'https://github.com/nileshthokale',
      githubDisplay: 'github.com/nileshthokale',
      instagram: 'https://instagram.com/zx.nilya_r1',
      instagramDisplay: '@zx.nilya_r1',
      linkedin: 'https://www.linkedin.com/in/nileshthokale/',
      linkedinDisplay: 'linkedin.com/in/nileshthokale',
      gokalifree: 'https://gokalifree.in',
    },
  },
  navLinks: [
    { label: 'ABOUT', href: '#about' },
    { label: 'SERVICES', href: '#services' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'CONTACT', href: '#contact' },
  ],
  skillsMarquee: [
    { name: 'GOKALIFREE.IN', detail: '128+ Tools · 163 Commands' },
    { name: 'REACT.JS & VITE', detail: 'Frontend Web Engineering' },
    { name: 'TYPESCRIPT & JS', detail: 'Modern Client & Server Code' },
    { name: 'KALI LINUX & NMAP', detail: 'Cybersecurity & Recon' },
    { name: 'BURP SUITE & OWASP', detail: 'Web Security Testing' },
    { name: 'NODE.JS & EXPRESS', detail: 'REST APIs & Backend' },
    { name: 'PYTHON & MYSQL', detail: 'M.Sc. Data Science (SPPU)' },
    { name: 'AI & PROMPT ENG.', detail: 'AI-Assisted Development' },
  ],
  about: {
    heading: 'ABOUT ME',
    lines: [
      'Computer Science graduate (B.C.S., CGPA 7.09 — Grade A) currently pursuing an M.Sc. in Data Science at SPPU.',
      'I specialize in React.js web development, AI-assisted engineering, and cybersecurity.',
      'I built and maintain GoKaliFree (gokalifree.in) featuring 128+ security tools, 163 Linux commands, and 158+ articles.',
      "Let's create something amazing together!",
    ],
    ctaLabel: 'CONTACT ME',
  },
  services: [
    {
      number: '01',
      title: 'FRONTEND WEB DEVELOPMENT',
      description:
        'Creation of responsive, high-speed React.js, TypeScript, Vite, and Tailwind CSS web applications tailored for modern businesses, SaaS products, and interactive portfolios.',
      deliverables: ['React.js & TypeScript SPAs', 'Tailwind CSS Responsive Design', 'Vercel Deployment'],
    },
    {
      number: '02',
      title: 'CYBERSECURITY PLATFORMS & LABS',
      description:
        'Interactive browser-based security utilities, terminal sandboxes, and educational guides covering 128+ Kali Linux tools, 163 Linux commands, Nmap, Burp Suite, Wireshark, and OWASP Top 10.',
      deliverables: ['Browser Terminal Sandboxes', 'Kali Linux & Nmap Labs', 'OWASP Top 10 Documentation'],
    },
    {
      number: '03',
      title: 'BACKEND & REST API DEVELOPMENT',
      description:
        'Custom Node.js and Express.js backend services, secure CORS proxy architectures, RESTful APIs, and adaptive video/media streaming applications with MySQL databases.',
      deliverables: ['Node.js & Express.js APIs', 'MySQL Database Design', 'Secure Proxy Services'],
    },
    {
      number: '04',
      title: 'AI-ASSISTED SOFTWARE ENGINEERING',
      description:
        'Leveraging modern AI tools and structured prompt engineering workflows to accelerate full-stack development, automate repetitive code tasks, and improve software reliability.',
      deliverables: ['Prompt Engineering Workflows', 'AI-Enhanced Productivity', 'Rapid Prototyping'],
    },
    {
      number: '05',
      title: 'DATA SCIENCE & TECHNICAL SEO',
      description:
        'M.Sc. Data Science fundamentals in Python and SQL combined with end-to-end SEO strategy — sitemap architecture, keyword clustering, and internal linking for organic growth.',
      deliverables: ['Python & SQL Data Analysis', 'Sitemap & Keyword Clustering', 'Technical SEO Audits'],
    },
  ] as ServiceItem[],
  projects: [
    {
      number: '01',
      slug: 'gokalifree',
      isEmptyTemplate: false,
      name: 'GOKALIFREE',
      category: 'Cybersecurity Learning Platform (gokalifree.in)',
      tagline:
        'Free cybersecurity learning platform featuring 128+ security tools, 163 Linux commands, 480+ indexed pages, and an interactive browser terminal sandbox.',
      liveUrl: 'https://gokalifree.in',
      repoUrl: 'https://github.com/nileshthokale',
      role: 'Solo Creator & Full-Stack Developer',
      timeline: '2026 — Present',
      summary:
        'Developed and currently maintain GoKaliFree (gokalifree.in), a client-side React.js & TypeScript platform deployed on Vercel covering 128+ security tools, 163 Linux commands, and 480+ indexed pages for beginners and professionals learning ethical hacking.',
      challenge:
        'Built interactive, browser-based security utilities and a terminal sandbox to let users practice tools and commands directly in the browser without local setup.',
      architecture:
        'React.js, TypeScript, Vite, Node.js, Express.js, HTML5, CSS3, Tailwind CSS, Git, and Vercel with end-to-end SEO strategy (sitemap structure, keyword clustering, and internal linking).',
      results: [
        '128+ Kali Linux & ethical hacking security tools documented with practical examples',
        '163 Linux commands and 480+ pages published with full SEO clustering',
        'Interactive browser-based security utilities and zero-setup terminal sandbox',
      ],
      techStack: ['React.js', 'TypeScript', 'Vite', 'Node.js', 'Express.js', 'Tailwind CSS', 'Vercel'],
      previews: [
        {
          id: 'gkf-1',
          title: '128+ Kali Linux Tools & Live Command Atlas',
          caption: 'Interactive tool filter, syntax guide, and command copy on gokalifree.in',
          theme: 'gokalifree-tools',
          metricBadge: 'gokalifree.in · 128+ Tools',
        },
        {
          id: 'gkf-2',
          title: 'Interactive In-Browser Terminal Sandbox',
          caption: 'Live simulated Kali command line with instant execution',
          theme: 'gokalifree-sandbox',
          metricBadge: 'Web Terminal · Live',
        },
        {
          id: 'gkf-3',
          title: 'Live Security Utilities & Cyber Encoders',
          caption: 'Real-time Base64 encoder, SHA-256 calculator & port directory',
          theme: 'gokalifree-articles',
          metricBadge: 'Security Encoders',
        },
      ],
    },
    {
      number: '02',
      slug: 'pms-pharmacy-management-system',
      isEmptyTemplate: false,
      name: 'PHARMACY MANAGEMENT SYSTEM',
      category: 'Desktop ERP for Pharmacies — PMS (Windows)',
      tagline:
        'Complete Windows desktop ERP for retail pharmacies — billing, inventory, accounting and GST compliance in one system, now in daily use at a real pharmacy.',
      liveUrl: '',
      repoUrl: '',
      role: 'Solo Developer — Design, Build & Deployment',
      timeline: '2026 — Present',
      summary:
        'Designed and built PMS, a complete pharmacy management ERP for Windows that replaces separate billing, stock and accounting software with one system — counter billing, batch & expiry inventory, purchases, double-entry accounting and India GST compliance, with a cloud admin panel for licensing.',
      challenge:
        'Local pharmacies juggle separate tools for billing, stock and accounts, and still lose money on expired stock and GST filing errors. PMS brings the whole store into one fast, offline-first desktop app that keeps working without internet.',
      architecture:
        'Python with PySide6 (Qt6) desktop UI, SQLite (WAL mode) local database, double-entry accounting engine, GST + Schedule H1/NRX compliance registers, A6 bill printing, hardware-bound Ed25519 licensing with DPAPI protection and 48-hour offline grace, plus a FastAPI + Neon PostgreSQL Super Admin panel deployed on Vercel.',
      results: [
        'In daily use at a local pharmacy — the first customer is happy with the system',
        'Billing, batch/expiry inventory, purchases and double-entry accounting in one app',
        'GST-ready with Schedule H1/NRX registers and A6 invoice printing',
      ],
      techStack: ['Python', 'PySide6 (Qt6)', 'SQLite', 'FastAPI', 'PostgreSQL', 'Vercel'],
      previews: [
        {
          id: 'pms-1',
          title: 'Counter Billing & GST Invoicing',
          caption: 'Fast A6 bill printing with GST and Schedule H1/NRX registers',
          theme: 'pms-erp',
          metricBadge: 'PMS · In Daily Use',
        },
        {
          id: 'pms-2',
          title: 'Batch & Expiry Inventory Control',
          caption: 'Batch-wise stock with expiry alerts that cut medicine losses',
          theme: 'pms-erp',
          metricBadge: 'Inventory · Batch + Expiry',
        },
        {
          id: 'pms-3',
          title: 'Accounts & Cloud Admin Panel',
          caption: 'Double-entry accounting with a FastAPI Super Admin on Vercel',
          theme: 'pms-erp',
          metricBadge: 'Accounts · Double-Entry',
        },
      ],
    },
    {
      number: '03',
      slug: 'autoanalyst',
      isEmptyTemplate: false,
      name: 'AUTOANALYST',
      category: 'Data Analysis Automation (autooanalyst.vercel.app)',
      tagline:
        'Upload a CSV or Excel file and get a manager-ready report in seconds — every number computed from your actual file, no AI guesswork.',
      liveUrl: 'https://autooanalyst.vercel.app/',
      repoUrl: '',
      role: 'Solo Creator & Developer',
      timeline: '2026 — Present',
      summary:
        'Built and launched AutoAnalyst, a free web app that automatically cleans, classifies and analyses uploaded data files, then presents KPIs, charts and plain-language insights in five dashboard styles — with shareable reports and a guest trial, no sign-in needed to try.',
      challenge:
        'Small businesses and students lose hours building reports in Excel, while AI tools invent numbers that cannot be trusted. AutoAnalyst does the whole analysis automatically, and every figure is a real number computed from the uploaded file — verified against 100,000-row datasets.',
      architecture:
        'Web app deployed on Vercel with all analysis running in the browser, so data never leaves the device. Neon PostgreSQL stores login records only, report history stays on-device in IndexedDB, and share links carry a summary — never raw rows.',
      results: [
        'Every number computed from the actual file — verified exact on 100,000-row data',
        'Five dashboard styles with KPIs, charts and plain-language insights from one upload',
        'Private by design — in-browser analysis, share links never carry raw rows',
      ],
      techStack: ['Web App', 'In-Browser Analysis', 'Vercel', 'Neon PostgreSQL', 'IndexedDB'],
      previews: [
        {
          id: 'aa-1',
          title: 'Instant Dashboard From One Upload',
          caption: 'KPIs and charts generated automatically from your CSV or Excel file',
          theme: 'autoanalyst',
          metricBadge: 'autooanalyst.vercel.app · Live',
        },
        {
          id: 'aa-2',
          title: 'Five Report Styles, One Click',
          caption: 'Executive, analyst and presentation views of the same analysis',
          theme: 'autoanalyst',
          metricBadge: 'Reports · 5 Styles',
        },
        {
          id: 'aa-3',
          title: 'Insights in Plain Language',
          caption: 'What changed, why it matters — plus safe share links',
          theme: 'autoanalyst',
          metricBadge: 'Insights · Private by Design',
        },
      ],
    },
  ] as ProjectItem[],
  education: [
    {
      degree: 'Master of Science (M.Sc.) in Data Science',
      institution: 'Savitribai Phule Pune University (SPPU)',
      period: '2026 – Present',
      status: 'Pursuing',
      highlights: [
        'Pursuing M.Sc. in Data Science with focus on Python, SQL, statistical analysis, and AI-assisted development.',
      ],
    },
    {
      degree: 'Bachelor of Computer Science (B.C.S.)',
      institution: 'Savitribai Phule Pune University (SPPU)',
      period: '2023 – 2026',
      grade: 'C.G.P.A.: 7.09 · Final Grade: A',
      status: 'First Class with Distinction (Grade A)',
      highlights: [
        'Graduated with CGPA 7.09 (Final Grade A). Built GoKaliFree (gokalifree.in) and modern React/Node.js web applications.',
      ],
    },
  ] as EducationItem[],
  skillCategories: [
    {
      id: 'education-msc',
      category: 'M.Sc. in Data Science (SPPU)',
      badge: 'MS',
      summary:
        'Pursuing Master of Science in Data Science (2026 – Present) at Savitribai Phule Pune University, applying Python, SQL, and AI-assisted workflows to real-world problems.',
      skills: ['2026 – Present', 'Savitribai Phule Pune University', 'Data Science Fundamentals'],
    },
    {
      id: 'education-bcs',
      category: 'B.C.S. Computer Science (SPPU)',
      badge: 'BC',
      summary:
        'Completed Bachelor of Computer Science (2023 – 2026) at Savitribai Phule Pune University with C.G.P.A. 7.09 and Final Grade A.',
      skills: ['C.G.P.A.: 7.09', 'Final Grade: A', '2023 – 2026'],
    },
    {
      id: 'cybersecurity',
      category: 'Cybersecurity',
      badge: 'CS',
      summary:
        'Hands-on offensive & defensive security experience building GoKaliFree.in with 128+ security tools, 163 Linux commands, and 158+ educational articles.',
      skills: ['Kali Linux', 'Linux Commands', 'Nmap', 'Burp Suite (Basic)', 'Wireshark (Basic)', 'OWASP Top 10'],
    },
    {
      id: 'frontend',
      category: 'Frontend & Languages',
      badge: 'FE',
      summary:
        'Building responsive, fast client-side SPAs with modern JavaScript, TypeScript, React.js, Vite, HTML5, CSS3, and Tailwind CSS.',
      skills: ['JavaScript', 'TypeScript', 'React.js', 'Vite', 'Tailwind CSS', 'HTML5 & CSS3'],
    },
    {
      id: 'backend-db',
      category: 'Backend & Databases',
      badge: 'BE',
      summary:
        'Developing RESTful APIs, Node.js/Express.js services, secure CORS proxies, and relational MySQL database schemas.',
      skills: ['Node.js', 'Express.js', 'MySQL', 'REST APIs', 'SQL (Basic)', 'Python (Basic)'],
    },
    {
      id: 'ai-tools',
      category: 'AI & Developer Tools',
      badge: 'AI',
      summary:
        'Using AI-assisted development, prompt engineering, Git, GitHub, VS Code, Postman, and Vercel to ship production web applications.',
      skills: ['AI-Assisted Dev', 'Prompt Engineering', 'Git & GitHub', 'VS Code', 'Postman', 'Vercel'],
    },
  ] as SkillCategoryItem[],
};
