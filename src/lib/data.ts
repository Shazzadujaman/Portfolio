// All site content lives in this file.
//
// Images and the resume are picked up by filename at build time. Drop a file in
// place, rebuild, and it appears. Nothing here needs to change.
//   public/images/profile.jpg      hero photo
//   public/projects/<slug>.png     project screenshot (16:9, at least 1600px wide)
//   public/resume.pdf              resume links in the header, hero and contact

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
  'I’m from Sonapur, Noakhali, and I live in Kushtia, where I study computer science at Islamic University. I work remotely for NoruvaLabs, mostly on the backend: APIs, databases and AI features, with some Next.js on the frontend. I’ve worked on Noruva AI, a real-time assistant you can talk to, and Torii, a platform that helps people prepare immigration applications. Outside work I do competitive programming, mostly on Codeforces, and I was on the champion team at the Intra University Programming Contest. I expect to graduate in 2027, and what I want next is to keep growing as an engineer.',
];

export interface Job {
  role: string;
  organization: string;
  place: string;
  period: string;
  summary: string;
  points: string[];
}

export const experience: Job[] = [
  {
    role: 'Junior Software Engineer',
    organization: 'NoruvaLabs',
    place: 'Remote',
    period: 'June 2026 – Present',
    summary: 'I work mainly with Python, FastAPI, PostgreSQL and SQLAlchemy, plus Next.js on the frontend.',
    points: [
      'Noruva AI: I work on the backend, including REST APIs, database integration and the AI features behind the real-time assistant.',
      'Torii: I work on the backend and AI parts, including document processing, eligibility guidance, automated form preparation and the Saudi Arabia application flow.',
      'REVFORGE OS: I built the lead engine, which finds published business emails, verifies them, and passes only verified addresses to the sending pipeline I also built.',
      'PBaaS: I’m building this now. It turns one uploaded video into AI avatar videos for social media.',
    ],
  },
];

export interface Project {
  slug: string;
  name: string;
  description: string;
  stack: string[];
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
      'Asking an AI for help usually means stopping to type. Noruva AI listens instead, and answers in real time.',
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'Redis', 'WebSockets'],
  },
  {
    slug: 'torii',
    name: 'Torii',
    description:
      'Immigration applications involve a lot of documents, eligibility rules and forms. Torii processes the documents, gives eligibility guidance and prepares the forms automatically.',
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'SQLAlchemy'],
  },
  {
    slug: 'pbaas',
    name: 'PBaaS',
    description:
      'Personal Branding as a Service, for people who want to post video without filming every time. You upload one video and get AI avatar videos for social media.',
    stack: ['Next.js', 'Supabase', 'HeyGen API', 'Remotion'],
  },
  {
    slug: 'meeting-ai-assistant',
    name: 'Meeting AI Assistant',
    description:
      'An assistant that helps you prepare for a specific meeting. It writes personalized questions, gives feedback in real time and uses RAG to find relevant context.',
    stack: ['FastAPI', 'OpenAI API', 'LangGraph', 'Next.js', 'PostgreSQL'],
  },
  {
    slug: 'bank-management-system',
    name: 'Bank Management System',
    description:
      'A web banking system with deposits, transfers, loan requests and email OTP. Admins can approve or reject loans and freeze accounts.',
    stack: ['Django', 'PostgreSQL', 'REST API'],
    repo: 'https://github.com/Shazzadujaman/Bank_management_system',
  },
  {
    slug: 'revforge-os',
    name: 'REVFORGE OS',
    description:
      'Autonomous B2B lead generation and outbound email automation with AI agents. It finds leads on companies’ own websites, verifies their emails and sends outreach only to verified addresses.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'AI agents', 'email automation APIs'],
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
    { platform: 'CodeChef', detail: '2 star', url: 'https://www.codechef.com/users/hemal_007' },
    { platform: 'LeetCode', detail: '', url: 'https://leetcode.com/Geek_007' },
  ],
};

export const achievements = [
  { result: '1st Runners Up', event: 'ICT Olympiad, NSTU' },
  { result: 'Champion team', event: 'Intra University Programming Contest' },
  { result: '2nd Runner Up', event: 'CPU Programming Contest' },
];

export const leadership: Job[] = [
  {
    role: 'Joint Organizing Secretary',
    organization: 'IU Science Club',
    place: 'Islamic University, Kushtia',
    period: '2024 – Present',
    summary: 'Organized the 1st National Science Fest and the Intra University Programming Contest.',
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
