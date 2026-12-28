// All site content lives in this file.
//
// Images and the resume are picked up by filename at build time. Drop a file in
// place, rebuild, and it appears. Nothing here needs to change.
//   public/shazzadujaman-photo.jpg    hero photo
//   public/shazzadujaman-resume.pdf   resume links in the header and hero
//   public/projects/<slug>.png        project screenshot (16:9, about 1600px wide).
//                                     public/<slug>.png works too.

export const siteUrl = 'https://shazzadujaman-portfolio.netlify.app';

export const person = {
  name: 'Shazzadujaman Hemal',
  role: 'Junior Software Engineer',
  company: 'NoruvaLabs',
  location: 'Kushtia, Bangladesh',
  email: 'shazzadjaman@gmail.com',
  github: 'https://github.com/Shazzadujaman',
  linkedin: 'https://www.linkedin.com/in/shazzadujaman-hemal-b75266230',
};

export const hero = {
  headline: 'I build backend APIs and AI features.',
  intro:
    'Shazzadujaman Hemal, Junior Software Engineer at NoruvaLabs. Python, FastAPI and Next.js, working remotely from Kushtia, Bangladesh.',
};

// Problems solved, rounded down. The proof row, the achievements and the chart all use these.
export const solved = { total: 1000, codeforces: 600 };

// Shown under the hero.
export const proof = [
  'At NoruvaLabs since June 2026',
  `${solved.total}+ problems solved`,
  'BSc CSE, Islamic University (2027)',
];

export const about = [
  'I’m from Sonapur, Noakhali, and I live in Kushtia, where I study computer science at Islamic University. I work remotely for NoruvaLabs, mostly on the backend: APIs, databases and AI features, with some Next.js on the frontend. I’ve worked on Noruva AI, a real-time assistant you can talk to, and Torii, a platform that helps people prepare immigration applications. Outside work I do competitive programming, mostly on Codeforces, and I was on the champion team at the Intra-University Programming Contest. I expect to graduate in 2027, and what I want next is to keep growing as an engineer.',
];

export interface Point {
  /** Slug of the matching project, so the name links to its card. */
  project: string;
  name: string;
  text: string;
}

/** A job, a degree or a club role. */
export interface Entry {
  title: string;
  organization: string;
  place: string;
  period: string;
  summary?: string;
  points?: Point[];
}

export const experience: Entry[] = [
  {
    title: 'Junior Software Engineer',
    organization: 'NoruvaLabs',
    place: 'Remote',
    period: 'June 2026 – Present',
    summary: 'I work mainly with Python, FastAPI, PostgreSQL and SQLAlchemy, plus Next.js on the frontend.',
    points: [
      {
        project: 'noruva-ai',
        name: 'Noruva AI',
        text: 'I work on the backend, including REST APIs, database integration and the AI features behind a real-time assistant you can talk to.',
      },
      {
        project: 'torii',
        name: 'Torii',
        text: 'I work on the backend and AI parts, including document processing, eligibility guidance, automated form preparation and the Saudi Arabia application flow.',
      },
      {
        project: 'revforge-os',
        name: 'REVFORGE OS',
        text: 'I built the lead engine, including finding published business emails, the email verification gate and the sending pipeline.',
      },
      {
        project: 'pbaas',
        name: 'PBaaS',
        text: 'I’m building this now. One short video becomes an AI avatar that makes weekly videos.',
      },
    ],
  },
];

export interface Project {
  slug: string;
  name: string;
  description: string;
  stack: string[];
  live?: string;
  /** Public repository of this project only. Never a private one, never the GitHub profile. */
  repo?: string;
  /** Shown when there is nothing public to link to. */
  note?: string;
}

// TODO(Shazzadujaman): add `repo` when a project gets a public repository.
export const projects: Project[] = [
  {
    slug: 'noruva-ai',
    name: 'Noruva AI',
    description:
      'A real-time AI assistant you can talk to. It helps people during meetings and interviews. I work on its backend: the APIs, the database and the AI features.',
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'Redis', 'WebSockets', 'OpenAI API', 'LangGraph'],
    live: 'https://ai.noruvalabs.com/en',
  },
  {
    slug: 'torii',
    name: 'Torii',
    description:
      'Helps people prepare immigration applications. It processes their documents, gives eligibility guidance and prepares the forms.',
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'SQLAlchemy'],
    live: 'https://torii-web-gnmw66rqna-as.a.run.app/',
  },
  {
    slug: 'revforge-os',
    name: 'REVFORGE OS',
    description:
      'Autonomous B2B lead generation and outbound email automation with AI agents. It finds real leads on companies’ own websites, verifies their emails and sends outreach only to verified addresses.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'AI agents', 'email automation APIs'],
    note: 'Private NoruvaLabs project, no public link',
  },
  {
    slug: 'pbaas',
    name: 'PBaaS',
    description:
      'Personal Branding as a Service. You upload one 2\u2011minute video and get an AI avatar with your cloned voice that makes weekly videos.',
    stack: ['Next.js', 'Supabase', 'HeyGen API', 'Remotion', 'FFmpeg'],
    note: 'Private NoruvaLabs project, no public link',
  },
];

export const skills = [
  { group: 'Backend', items: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'SQLAlchemy', 'Prisma', 'Redis', 'WebSockets', 'REST APIs'] },
  { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript'] },
  { group: 'AI', items: ['OpenAI API', 'LangGraph', 'RAG', 'n8n'] },
  { group: 'Tools', items: ['Git', 'Docker', 'Linux'] },
];

export const competitive = {
  summary: `${solved.total}+ competitive programming problems solved`,
  solutions: 'https://github.com/Shazzadujaman/XPSC',
  profiles: [
    { platform: 'Codeforces', detail: `${solved.codeforces}+ solved`, url: 'https://codeforces.com/profile/Hemal__404' },
    { platform: 'CodeChef', detail: '2-star', url: 'https://www.codechef.com/users/hemal_007' },
    { platform: 'LeetCode', detail: '', url: 'https://leetcode.com/Geek__007' },
  ],
};

export const achievements = [
  { result: '1st Runners-Up', event: 'ICT Olympiad, NSTU' },
  { result: 'Champion team', event: 'Intra-University Programming Contest, IT Club' },
  { result: '2nd Runner-Up', event: 'CPU Programming Contest' },
];

export const leadership: Entry[] = [
  {
    title: 'Joint Organizing Secretary',
    organization: 'IU Science Club',
    place: 'Islamic University, Kushtia',
    period: '2024 – Present',
    summary:
      'I organized the 1st National Science Fest and the Intra-University Programming Contest, and handled event communication, scheduling and reports to the executive committee.',
  },
  {
    title: 'Batch Coordinator',
    organization: 'Competitive Programmers Union (CPU)',
    place: 'Islamic University, Kushtia',
    period: '2022 – Present',
    summary: 'I compete regularly and work with other members in contest preparation sessions.',
  },
];

export const education: Entry[] = [
  {
    title: 'BSc in Computer Science and Engineering',
    organization: 'Islamic University',
    place: 'Kushtia',
    period: '2021 – Present',
    summary:
      'Expected graduation 2027. CGPA 3.42. Courses include data structures and algorithms, object-oriented programming, operating systems, databases and computer networks.',
  },
  {
    title: 'Higher Secondary Certificate (HSC), Science',
    organization: 'Noakhali Government College',
    place: 'Noakhali',
    period: '2018 – 2020',
  },
];

export const navLinks = [
  { name: 'Experience', href: '/#experience' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Contact', href: '/#contact' },
];
