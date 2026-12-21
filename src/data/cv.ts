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
  availability: string;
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

// Canonical professional profile. The landing sections, CV page, CV image,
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
    'Full-stack engineer focused on backend architecture, authentication, concurrency, analytics, and cloud infrastructure. Builds web apps with Spring Boot, Node.js, and React/Next.js. Open to remote full-stack, backend, or software engineering roles. Runs coding agents with repo rules, issue-to-code planning, isolated worktrees, and review gates.',
  description:
    'Full-stack engineer in Bali. Builds web apps with Spring Boot, Node.js, and React/Next.js, mostly on the backend. Runs coding agents with repo rules and review gates.',
  heroIntro:
    'I build production web apps with Spring Boot, Node.js, Next.js, and Astro. I also run coding agents on these projects, with repo rules, isolated worktrees, and review gates.',
  availability:
    'Open to remote full-stack roles and project work. Based in Bali, Indonesia.',
  featuredSkills: [
    'Spring Boot',
    'Node.js',
    'Next.js',
    'Astro',
    'TypeScript',
    'PostgreSQL',
    'Docker',
  ],
  experience: [
    {
      role: 'Fullstack Web Developer',
      org: 'PT SUM Digital Konsultan',
      period: 'Oct 2024 — Present',
      dateTime: '2024-10',
      highlights: [
        'Worked on-site with an international client as part of their product team',
        'Built a modular Spring Boot backend across multiple services',
        'Added Keycloak (OIDC) authentication across the system',
        'Built a time-based QR code system with HMAC validation to reject replayed codes',
        'Wrote K6 concurrency tests for high-load scenarios and used them to find race conditions',
        'Containerized the app with Docker for consistent dev and production environments',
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
        'Migrated legacy front-end code to Next.js, TypeScript, and Tailwind CSS',
        'Helped set up a Turborepo monorepo',
      ],
    },
  ],
  projects: [
    {
      name: 'Profill.link',
      period: 'Aug 2025 — Present',
      href: 'https://profill.link',
      description:
        'Digital identity platform with multi-language profiles, custom themes, and contact sharing.',
      stack: ['Astro', 'Hono', 'PostgreSQL', 'TimescaleDB', 'Redis', 'Cloudflare Workers'],
      highlights: [
        'Built a digital identity platform with multi-language profiles, custom themes, and contact sharing',
        'Split the system into an Astro frontend and a Hono backend',
        'Deployed to Cloudflare Workers, Railway, Neon (PostgreSQL + TimescaleDB), and Upstash (Redis and queues) with separate environments',
        'Stored visit, link-click, and geographic analytics as time-series data in TimescaleDB',
        'Maintained a GitHub Actions CI/CD pipeline for builds and deployments',
        'Runs coding agents on the Profill build with repo rules, review gates, and one worktree plus Postgres per branch',
        'Worked with non-technical stakeholders to shape product features',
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
        'Built the frontend with Next.js, TypeScript, and React Hook Form',
        'Built the backend API and connected it to the frontend over REST',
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
      items: ['Spring Boot', 'Node.js', 'Hono', 'Ruby on Rails', 'REST APIs'],
    },
    {
      category: 'Database',
      items: ['PostgreSQL', 'TimescaleDB', 'MySQL', 'Redis', 'IndexedDB'],
    },
    {
      category: 'DevOps & Tools',
      items: ['Docker', 'Git', 'GitHub Actions', 'CI/CD', 'Linux', 'Keycloak'],
    },
    {
      category: 'Cloud & Infra',
      items: ['Cloudflare Workers', 'Vercel', 'Google Cloud', 'Railway', 'Neon'],
    },
    {
      category: 'Agentic delivery',
      items: ['Coding agents', 'MCP', 'Repo rules', 'Review gates', 'Isolated worktrees'],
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
