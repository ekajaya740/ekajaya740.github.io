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
  title: string;
  location: string;
  email: string;
  website: string;
  links: CvLink[];
  summary: string;
  experience: CvExperience[];
  projects: CvProject[];
  education: CvEducation;
  skills: CvSkillGroup[];
  languages: string[];
  certifications: string[];
  awards: string[];
  development: string[];
}

export const cv = {
  name: 'I Putu Ekajaya Awidya Putra',
  title: 'Full-Stack Engineer',
  location: 'Tabanan, Bali, Indonesia',
  email: 'contact@workofekajaya.com',
  website: 'workofekajaya.com',
  links: [
    { label: 'workofekajaya.com', href: 'https://workofekajaya.com' },
    { label: 'github.com/ekajaya740', href: 'https://github.com/ekajaya740' },
    { label: 'linkedin.com/in/ekajaya740', href: 'https://www.linkedin.com/in/ekajaya740' },
    { label: 'profill.link/ekajaya740', href: 'https://profill.link/ekajaya740' },
  ],
  summary:
    'Full-stack engineer focused on building scalable, production-ready web applications, with strong expertise in backend systems and cloud-native infrastructure. Experienced in designing and delivering end-to-end products using Spring Boot, Node.js, and modern frontend frameworks, with hands-on work in authentication, concurrency, and analytics. Runs coding agents as a production system — repo rules, issue-to-code planning, isolated worktrees, and review gates. On Profill.link that system has 642 recorded sessions across 3 apps and 15 packages.',
  experience: [
    {
      role: 'Fullstack Web Developer',
      org: 'PT SUM Digital Konsultan',
      period: 'Oct 2024 — Present',
      dateTime: '2024-10',
      highlights: [
        'Placed on-site with an international client, contributing as a full member of their product development team',
        'Designed and developed a modular Spring Boot backend architecture to improve maintainability and scalability across multiple services',
        'Implemented secure authentication using Keycloak (OIDC), standardizing identity management across the system',
        'Built a time-based QR code system with HMAC validation, preventing replay attacks and improving access security',
        'Designed and executed concurrency tests using K6 to simulate high-load scenarios, identifying race conditions and improving system reliability',
        'Containerized the application using Docker, ensuring consistent development and production environments',
        'Developed and maintained client web applications using Ruby on Rails, focusing on performance optimization and feature delivery',
        'Built a modern frontend for a file translation service using Nuxt 3, Pinia, and Zod/Vee-Validate, improving form reliability and user experience',
        'Optimized client-side performance by leveraging IndexedDB and Local Storage for efficient data handling',
        'Collaborated within a structured development workflow using version control and team-based delivery practices',
      ],
    },
    {
      role: 'Junior Software Developer Intern',
      org: 'Geonet.me',
      period: 'Mar — Jun 2023',
      dateTime: '2023-03',
      highlights: [
        'Contributed to front-end modernization by migrating legacy codebases to Next.js, TypeScript, and Tailwind CSS',
        'Helped establish a monorepo architecture (Turborepo) to improve code reuse and development efficiency',
        'Collaborated with the development team using Git/GitHub for version control and project coordination',
      ],
    },
  ],
  projects: [
    {
      name: 'Profill.link',
      period: 'Aug 2025 — Present',
      href: 'https://profill.link/ekajaya740',
      highlights: [
        'Built a high-performance, customizable digital identity platform supporting multi-language profiles, dynamic theming, and contact-sharing features',
        'Designed and implemented a distributed architecture using Astro (frontend) and Hono (backend)',
        'Deployed across Cloudflare Workers, Railway, Neon (PostgreSQL + TimescaleDB), and Upstash (Redis/queue) with multi-environment configuration',
        'Implemented analytics tracking using TimescaleDB to efficiently store and query time-series data such as visits, link clicks, and geographic activity',
        'Developed and maintained a full CI/CD pipeline using GitHub Actions, automating build and deployment workflows',
        'Integrated AI-assisted development workflows to accelerate feature delivery and improve engineering efficiency',
        'Runs an agentic delivery system across 3 apps and 15 packages: 642 recorded sessions, repo rules, review gates, and one worktree plus Postgres per branch',
        'Collaborated with non-technical stakeholders to align product features with business needs',
      ],
    },
    {
      name: 'Website-based Confection Information System',
      period: 'Jan — May 2024',
      highlights: [
        'Led end-to-end development of a web-based information system, from UI/UX design to deployment, for CV. Khris Production',
        'Built a responsive frontend using Next.js, TypeScript, and React Hook Form',
        'Developed a backend API using Golang (Fiber) and integrated it with the frontend via RESTful services',
        'Implemented a CI/CD pipeline using GitHub Actions, deploying containerized services to Google Cloud Run',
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
      items: ['Spring Boot', 'Node.js', 'Hono', 'Fiber', 'Ruby on Rails'],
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
    'AI-assisted development workflows',
  ],
} satisfies Cv;
