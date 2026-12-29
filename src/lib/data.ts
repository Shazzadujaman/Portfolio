// All text on the site lives in this file.
// To change the photo, the resume or a project picture, replace the file in
// public/ and keep its name.

export const siteUrl = 'https://shazzadujaman-portfolio.netlify.app';

export const personalInfo = {
  name: 'Shazzadujaman Hemal',
  shortName: 'Shazzad Hemal',
  role: 'Junior Software Engineer',
  company: 'NoruvaLabs',
  email: 'shazzadjaman@gmail.com',
  phone: '+8801824774705',
  location: 'Kushtia, Bangladesh',
  github: 'https://github.com/Shazzadujaman',
  linkedin: 'https://www.linkedin.com/in/shazzadujaman-hemal-b75266230',
  codeforces: 'https://codeforces.com/profile/Hemal__404',
  resumeUrl: '/shazzadujaman-resume.pdf',
  /** The office photo (shazzadujaman-photo.jpg) cut out, on a transparent background */
  summary:
    'I build backend APIs and AI features with Python, FastAPI and Next.js, working remotely from Kushtia, Bangladesh.',
  bio: [
    "I’m from Noakhali, and I live in Kushtia, where I study computer science at Islamic University. I work remotely for NoruvaLabs, mostly on the backend: APIs, databases and AI features, with some Next.js on the frontend. I’ve worked on Noruva AI, a real-time assistant you can talk to, and Torii, a platform that helps people prepare immigration applications.",
    'Outside work I do competitive programming, mostly on Codeforces, and I was on the champion team at the Intra-University Programming Contest. I expect to graduate in 2027, and what I want next is to keep growing as an engineer.',
    'I speak Bangla (native) and English (professional).',
  ],
};

/** The menu, in the same order as the sections on the page. */
export const navLinks = [
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Skills', id: 'skills' },
  { name: 'Achievements', id: 'achievements' },
  { name: 'Education', id: 'education' },
  { name: 'Contact', id: 'contact' },
];

export interface Step {
  icon: 'search' | 'mail' | 'send' | 'video' | 'avatar' | 'calendar';
  label: string;
  text: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  /** My own part in the product */
  part: string;
  stack: string[];
  /** A public address only. Leave it out when the product is private. */
  live?: string;
  /** A tall screenshot. The card scrolls through it. */
  image?: { src: string; width: number; height: number };
  /** How the product works, shown when there is no public screenshot */
  steps?: Step[];
}

export const projects: Project[] = [
  {
    id: 'noruva-ai',
    title: 'Noruva AI',
    description: 'A real-time AI assistant you can talk to. It helps people during meetings and interviews.',
    part: 'the REST APIs, database and AI features',
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'Redis', 'WebSockets', 'OpenAI API', 'LangGraph'],
    live: 'https://ai.noruvalabs.com/en',
    image: { src: '/projects/noruva-ai.webp', width: 1280, height: 2030 },
  },
  {
    id: 'torii',
    title: 'Torii',
    description:
      'Helps people prepare immigration applications. It processes their documents, gives eligibility guidance and prepares the forms.',
    part: 'the backend and AI, including the Saudi Arabia flow',
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'SQLAlchemy'],
    live: 'https://torii-web-gnmw66rqna-as.a.run.app/',
    image: { src: '/projects/torii.webp', width: 1280, height: 1530 },
  },
  {
    id: 'revforge-os',
    title: 'REVFORGE OS',
    description:
      "Finds B2B leads on companies’ own websites with AI agents, and sends outreach only to verified email addresses.",
    part: 'the lead engine',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'AI agents', 'Email automation APIs'],
    steps: [
      { icon: 'search', label: 'Find leads', text: 'AI agents look for leads on companies’ own websites.' },
      { icon: 'mail', label: 'Verify emails', text: 'The verification gate checks every email address.' },
      { icon: 'send', label: 'Send outreach', text: 'The pipeline writes only to the verified addresses.' },
    ],
  },
  {
    id: 'pbaas',
    title: 'PBaaS',
    description:
      'Personal Branding as a Service. You upload one 2-minute video and get an AI avatar with your cloned voice that makes weekly videos.',
    part: 'I’m building it now',
    stack: ['Next.js', 'Supabase', 'HeyGen API', 'Remotion', 'FFmpeg'],
    steps: [
      { icon: 'video', label: 'One video', text: 'You upload a single video of yourself.' },
      { icon: 'avatar', label: 'AI avatar', text: 'It becomes an avatar that speaks with your cloned voice.' },
      { icon: 'calendar', label: 'Weekly videos', text: 'The avatar makes new videos every week.' },
    ],
  },
];

export const job = {
  role: personalInfo.role,
  company: personalInfo.company,
  logo: '/noruvalabs-logo.png',
  place: 'Remote',
  period: 'June 2026 – Present',
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Next.js', 'Git'],
  /** One point per product. `project` is the id of its card. */
  work: [
    {
      project: 'noruva-ai',
      name: 'Noruva AI',
      text: 'I work on the backend: REST APIs, database integration and the AI features behind a real-time assistant.',
    },
    {
      project: 'torii',
      name: 'Torii',
      text: 'I work on the backend and AI: document processing, eligibility guidance, automated form preparation and the Saudi Arabia application flow.',
    },
    {
      project: 'revforge-os',
      name: 'REVFORGE OS',
      text: 'I built the lead engine: finding published business emails, the email verification gate and the sending pipeline.',
    },
    {
      project: 'pbaas',
      name: 'PBaaS',
      text: "I’m building this now. One short video becomes an AI avatar that makes weekly videos.",
    },
  ],
};

export const leadership = [
  {
    role: 'Joint Organizing Secretary',
    club: 'Science Club, Islamic University',
    icon: 'science',
    period: '2024 – Present',
    text: 'I organized and led events such as the 1st National Science Fest and the Intra-University Programming Contest, and managed their communication, scheduling and reports.',
  },
  {
    role: 'Batch Coordinator',
    club: 'Competitive Programmers Union (CPU)',
    icon: 'programmers',
    period: '2022 – Present',
    text: 'I regularly take part in contests and prepare for them together with other members.',
  },
] as const;

export const skillGroups = [
  {
    name: 'Backend',
    skills: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'SQLAlchemy', 'Prisma', 'Redis', 'WebSockets', 'REST APIs'],
  },
  { name: 'Frontend', skills: ['Next.js', 'React', 'TypeScript'] },
  { name: 'AI', skills: ['OpenAI API', 'LangGraph', 'RAG', 'n8n'] },
  { name: 'Tools', skills: ['Git', 'Docker', 'Linux'] },
] as const;

export const awards = [
  { title: 'Champion team', event: 'Intra-University Programming Contest, IT Club, Islamic University' },
  { title: '1st Runners-Up', event: 'ICT Olympiad, Noakhali Science and Technology University (NSTU)' },
  { title: '2nd Runner-Up', event: 'Programming Contest, Competitive Programmers Union (CPU)' },
];

export const profiles = [
  {
    name: 'Codeforces',
    detail: '600+ problems solved, Div. 2 and Div. 3 contests',
    url: personalInfo.codeforces,
    icon: 'codeforces',
  },
  { name: 'CodeChef', detail: '2-star coder', url: 'https://www.codechef.com/users/hemal_007', icon: 'codechef' },
  { name: 'LeetCode', detail: 'Geek__007', url: 'https://leetcode.com/Geek__007', icon: 'leetcode' },
] as const;

/** Each number appears only once on the page. */
export const stats = [
  { value: projects.length, suffix: '', label: `products I work on at ${personalInfo.company}` },
  { value: 1000, suffix: '+', label: 'programming problems solved' },
  { value: awards.length, suffix: '', label: 'competition awards' },
];

export const education = {
  degree: {
    period: '2021 – Present',
    start: 2021,
    graduation: 2027,
    title: 'BSc in Computer Science & Engineering',
    school: 'Islamic University, Kushtia',
    cgpa: '3.42',
    courses: ['Data structures and algorithms', 'OOP', 'Operating systems', 'Databases', 'Computer networks'],
  },
  college: {
    period: '2018 – 2020',
    title: 'Higher Secondary Certificate (HSC), Science',
    school: 'Noakhali Government College',
  },
};
