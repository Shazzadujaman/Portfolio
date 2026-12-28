// All site content lives in this file.
//
// Images and the resume are picked up by filename at build time. Drop a file in
// place, rebuild, and it appears. Nothing here needs to change.
//   public/shazzadujaman-photo.jpg    hero photo
//   public/shazzadujaman-resume.pdf   resume links in the header and hero
//   public/projects/<slug>.png        project screenshot (16:9, about 1600px wide)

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

// Shown under the hero.
export const proof = [
  'At NoruvaLabs since June 2026',
  '1200+ problems solved',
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

export interface Job {
  role: string;
  organization: string;
  place: string;
  period: string;
  summary: string;
  points: Point[];
}

export const experience: Job[] = [
  {
    role: 'Junior Software Engineer',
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
  /** Skills the stack implies, such as Python for FastAPI. Used by the skills section. */
  alsoUses?: string[];
  /** Real repository only, never the GitHub profile. */
  repo?: string;
  live?: string;
}

// TODO(Shazzadujaman): add `repo` or `live` where a public link exists.
export const projects: Project[] = [
  {
    slug: 'noruva-ai',
    name: 'Noruva AI',
    description:
      'A real-time AI assistant you can talk to. I work on its backend: the APIs, the database and the AI features.',
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'Redis', 'WebSockets'],
    alsoUses: ['Python', 'REST APIs', 'React'],
  },
  {
    slug: 'torii',
    name: 'Torii',
    description:
      'Helps people prepare immigration applications. It processes their documents, gives eligibility guidance and prepares the forms.',
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'SQLAlchemy'],
    alsoUses: ['Python', 'React'],
  },
  {
    slug: 'revforge-os',
    name: 'REVFORGE OS',
    description:
      'Autonomous B2B lead generation and outbound email automation with AI agents. It finds real leads on companies’ own websites, verifies their emails and sends outreach only to verified addresses.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'AI agents', 'email automation APIs'],
    alsoUses: ['React'],
  },
  {
    slug: 'pbaas',
    name: 'PBaaS',
    description:
      'Personal Branding as a Service. You upload one 2-minute video and get an AI avatar with your cloned voice that makes weekly videos.',
    stack: ['Next.js', 'Supabase', 'HeyGen API', 'Remotion', 'FFmpeg'],
    alsoUses: ['React'],
  },
  {
    slug: 'meeting-ai',
    name: 'Meeting AI Assistant',
    description: 'My personal project. It gives you AI help during meetings and interviews.',
    stack: ['FastAPI', 'OpenAI API', 'LangGraph', 'Next.js', 'PostgreSQL'],
    alsoUses: ['Python', 'RAG', 'React'],
  },
  {
    slug: 'bank-system',
    name: 'Bank Management System',
    description:
      'An earlier project of mine: web banking with deposits, transfers, loan requests and email OTP. Admins can approve or reject loans and freeze accounts.',
    stack: ['Django', 'PostgreSQL', 'REST API'],
    alsoUses: ['Python', 'REST APIs'],
    repo: 'https://github.com/Shazzadujaman/Bank_management_system',
  },
];

export const skills = [
  { group: 'Backend', items: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'SQLAlchemy', 'Prisma', 'Redis', 'WebSockets', 'REST APIs'] },
  { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript'] },
  { group: 'AI', items: ['OpenAI API', 'LangGraph', 'RAG', 'n8n'] },
  { group: 'Tools', items: ['Git', 'Docker', 'Linux'] },
];

export const competitive = {
  summary: '1200+ problems solved across Codeforces, CodeChef and LeetCode.',
  solutions: 'https://github.com/Shazzadujaman/XPSC',
  profiles: [
    { platform: 'Codeforces', detail: '700+ solved', url: 'https://codeforces.com/profile/Hemal_404' },
    { platform: 'CodeChef', detail: '2-star', url: 'https://www.codechef.com/users/hemal_007' },
    { platform: 'LeetCode', detail: '', url: 'https://leetcode.com/Geek_007' },
  ],
};

export const achievements = [
  { result: '1st Runners-Up', event: 'ICT Olympiad, NSTU' },
  { result: 'Champion team', event: 'Intra-University Programming Contest' },
  { result: '2nd Runner-Up', event: 'CPU Programming Contest' },
];

export const leadership: Job[] = [
  {
    role: 'Joint Organizing Secretary',
    organization: 'IU Science Club',
    place: 'Islamic University, Kushtia',
    period: '2024 – Present',
    summary: 'Organized the 1st National Science Fest and the Intra-University Programming Contest.',
    points: [],
  },
  {
    role: 'General Member',
    organization: 'Competitive Programmers Union (CPU)',
    place: 'Islamic University, Kushtia',
    period: '2022 – Present',
    summary: '',
    points: [],
  },
];

export const education = {
  degree: 'BSc in Computer Science and Engineering',
  school: 'Islamic University, Kushtia',
  graduation: 'Expected graduation 2027',
  cgpa: 'CGPA 3.42',
};

export const navLinks = [
  { name: 'Experience', href: '/#experience' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Contact', href: '/#contact' },
];
