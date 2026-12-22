export interface CvLink {
  label: string;
  href: string;
}

export interface CvExperience {
  role: string;
  org: string;
  period: string;
  dateTime: string;
  highlights: string[];
}

export interface CvProject {
  name: string;
  period: string;
  href?: string;
  /** Slug of the work case study, when one exists. */
  work?: string;
  description: string;
  stack: string[];
  highlights: string[];
}

export interface CvSkillGroup {
  category: string;
  items: string[];
}

export interface CvEducation {
  degree: string;
  school: string;
  period: string;
  gpa: string;
  thesis: string;
}

export interface Cv {
  name: string;
  nameLines: [string, string];
  siteName: string;
  title: string;
  location: string;
  locationShort: string;
  email: string;
  website: string;
  links: CvLink[];
  summary: string;
  description: string;
  heroIntro: string;
  aboutDelivery: string;
  availability: string;
  availabilityShort: string;
  heroFocus: string;
  featuredSkills: string[];
  experience: CvExperience[];
  projects: CvProject[];
  education: CvEducation;
  skills: CvSkillGroup[];
  languages: string[];
  certifications: string[];
  awards: string[];
  development: string[];
}

// Canonical professional profile. The landing sections, CV page,
// Person schema, page metadata, and /llms.txt all read from this object.
export const cv = {
  name: 'I Putu Ekajaya Awidya Putra',
  nameLines: ['I Putu Ekajaya', 'Awidya Putra'],
  siteName: 'Work of Ekajaya',
  title: 'Full-Stack Engineer',
  location: 'Tabanan, Bali, Indonesia',
  locationShort: 'Bali, Indonesia',
  email: 'ekajaya740@gmail.com',
  website: 'workofekajaya.com',
  links: [
    { label: 'workofekajaya.com', href: 'https://workofekajaya.com' },
    { label: 'github.com/ekajaya740', href: 'https://github.com/ekajaya740' },
    { label: 'linkedin.com/in/ekajaya740', href: 'https://www.linkedin.com/in/ekajaya740' },
    { label: 'profill.link/ekajaya740', href: 'https://profill.link/ekajaya740' },
  ],
  summary:
    'Full-stack engineer who builds production web apps and runs coding agents on them. Works on backend architecture, authentication, concurrency, analytics, and cloud infrastructure with Spring Boot, Node.js, and React/Next.js. Runs agents with repo rules, isolated worktrees, and review gates. Open to remote roles as a full-stack engineer, backend engineer, AI engineer, or software engineer.',
  description:
    'Full-stack engineer in Bali. Builds production web apps with Spring Boot, Node.js, and React/Next.js, and runs coding agents with repo rules and review gates.',
  heroIntro:
    'I build production web apps with Spring Boot, Node.js, Next.js, and Astro, and run coding agents on them with repo rules, isolated worktrees, and review gates.',
  aboutDelivery:
    'Work starts as an issue with a plan before any code. Each issue gets its own worktree, port range, and database, so two branches can run at once without sharing state. AGENTS.md names the file that owns each rule, and nothing merges until the build, the browser check, and the checks each area declares pass.',
  availability:
    'Open to remote full-stack, backend, or AI engineering roles and project work. Based in Bali, Indonesia.',
  availabilityShort: 'Open to remote full-stack, backend, or AI engineering roles',
  heroFocus: 'Coding agents, backend architecture',
  featuredSkills: [
    'Spring Boot',
    'Node.js',
    'Next.js',
    'Astro',
    'TypeScript',
    'PostgreSQL',
    'Docker',
    'Coding agents',
  ],
  experience: [
    {
      role: 'Full-Stack Web Developer',
      org: 'PT SUM Digital Konsultan',
      period: 'Oct 2024 — Present',
      dateTime: '2024-10',
      highlights: [
        'Embedded with an international client’s product team, building a modular Spring Boot backend across multiple services',
        'Added Keycloak (OIDC) authentication across the system',
        'Built a time-based QR code system with HMAC validation to reject replayed codes',
        'Wrote K6 concurrency tests and used them to find race conditions before release',
        'Containerized the app with Docker so dev and production run the same stack',
        'Maintained Ruby on Rails client apps, including performance work and new features',
        'Built the frontend for a file translation service with Nuxt 3, Pinia, and Zod/Vee-Validate',
        'Used IndexedDB and Local Storage to speed up client-side data handling',
      ],
    },
    {
      role: 'Junior Software Developer Intern',
      org: 'Geonet.me',
      period: 'Mar — Jun 2023',
      dateTime: '2023-03',
      highlights: [
        'Migrated legacy front-end code to Next.js, TypeScript, and Tailwind CSS, and helped set up the Turborepo monorepo',
      ],
    },
  ],
  projects: [
    {
      name: 'Profill.link',
      period: 'Aug 2025 — Present',
      href: 'https://profill.link',
      work: 'profill-link',
      description:
        'Digital identity platform with multi-language profiles, custom themes, and contact sharing.',
      stack: ['Astro', 'Hono', 'PostgreSQL', 'TimescaleDB', 'Redis', 'Cloudflare Workers'],
      highlights: [
        'Built a digital identity platform with multi-language profiles, custom themes, and contact sharing',
        'Split the system into two services: an Astro frontend and a Hono backend',
        'Deployed across four providers: Cloudflare Workers, Railway, Neon, and Upstash, with separate environments',
        'Stored visit, link-click, and geographic analytics as time-series data in TimescaleDB',
        'Maintained a GitHub Actions CI/CD pipeline for builds and deployments',
        'Runs coding agents on the Profill build with repo rules, review gates, and one worktree and one Postgres database per branch',
        'Shaped product features with non-technical stakeholders',
      ],
    },
    {
      name: 'Website-based Confection Information System',
      period: 'Jan — May 2024',
      description:
        'Web-based information system for CV. Khris Production, from UI/UX design to deployment.',
      stack: ['Next.js', 'TypeScript', 'Google Cloud Run'],
      highlights: [
        'Led development of a web-based information system for CV. Khris Production, from UI/UX design to deployment',
        'Built the frontend with Next.js, TypeScript, and React Hook Form, and the backend API over REST',
        'Set up GitHub Actions CI/CD and deployed containerized services to Google Cloud Run',
      ],
    },
  ],
  education: {
    degree: 'Bachelor of Information Systems',
    school: 'Stikom Bali Institute of Technology and Business',
    period: '2020 — 2024',
    gpa: '3.79 / 4.0',
    thesis: 'Website-based Confection Information System for CV. Khris Production',
  },
  skills: [
    {
      category: 'Languages',
      items: ['Java', 'TypeScript', 'JavaScript', 'Ruby', 'SQL'],
    },
    {
      category: 'Frontend',
      items: ['Next.js', 'React', 'Vue', 'Nuxt', 'Astro', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      items: ['Spring Boot', 'Node.js', 'Hono', 'Ruby on Rails', 'REST APIs', 'OIDC / OAuth2'],
    },
    {
      category: 'Database',
      items: ['PostgreSQL', 'TimescaleDB', 'MySQL', 'Redis', 'IndexedDB'],
    },
    {
      category: 'AI & agentic delivery',
      items: ['Coding agents', 'MCP', 'Repo rules', 'Review gates', 'Isolated worktrees'],
    },
    {
      category: 'Coding agent tools',
      items: ['Claude Code', 'Codex', 'Gemini CLI', 'OpenCode', 'omp'],
    },
    {
      category: 'DevOps & Tools',
      items: ['Docker', 'Git', 'GitHub Actions', 'CI/CD', 'Linux', 'Keycloak', 'K6', 'Performance testing'],
    },
    {
      category: 'Cloud & Infra',
      items: ['Cloudflare Workers', 'Vercel', 'Google Cloud', 'Railway', 'Neon'],
    },
  ],
  languages: [
    'English — IELTS 7.0 (Reading 8.5, Listening 6.5, Writing 6.0, Speaking 6.0)',
    'Indonesian — Native',
    'Japanese — Beginner',
  ],
  certifications: [
    'Certified Programmer (CPro)',
    'IELTS General Training — 7.0 overall',
  ],
  awards: [
    '3rd Place — App Development Competition (2022)',
    '3rd Place — Capture The Flag (2020)',
    '3rd Place — Programming Competition Udayana (2019)',
  ],
  development: [
    'DevOps fundamentals (CI/CD, Docker, Kubernetes)',
    'Coding agents in delivery workflows',
  ],
} satisfies Cv;
