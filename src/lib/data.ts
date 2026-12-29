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
  location: 'Kushtia, Bangladesh',
  github: 'https://github.com/Shazzadujaman',
  linkedin: 'https://www.linkedin.com/in/shazzadujaman-hemal-b75266230',
  codeforces: 'https://codeforces.com/profile/Hemal__404',
  resumeUrl: '/shazzadujaman-resume.pdf',
  /** The office photo (shazzadujaman-photo.jpg) cut out, on a transparent background */
  portrait: '/shazzadujaman-portrait.webp',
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

export interface Project {
  id: string;
  title: string;
  description: string;
  /** My own part in the product */
  part: string;
  stack: string[];
  /** A public address only. Leave it out when the product is private. */
  live?: string;
  /** Screenshot, 16:9 */
  image?: string;
  /** How the product works, shown when there is no public screenshot */
  steps?: { icon: 'search' | 'mail' | 'send' | 'video' | 'avatar' | 'calendar'; label: string }[];
}

export const projects: Project[] = [
  {
    id: 'noruva-ai',
    title: 'Noruva AI',
    description: 'A real-time AI assistant you can talk to. It helps people during meetings and interviews.',
    part: 'the REST APIs, database and AI features',
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'Redis', 'WebSockets', 'OpenAI API', 'LangGraph'],
    live: 'https://ai.noruvalabs.com/en',
    image: '/projects/noruva-ai.png',
  },
  {
    id: 'torii',
    title: 'Torii',
    description:
      'Helps people prepare immigration applications. It processes their documents, gives eligibility guidance and prepares the forms.',
    part: 'the backend and AI, including the Saudi Arabia flow',
    stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'SQLAlchemy'],
    live: 'https://torii-web-gnmw66rqna-as.a.run.app/',
    image: '/projects/torii.png',
  },
  {
    id: 'revforge-os',
    title: 'REVFORGE OS',
    description:
      "Finds B2B leads on companies’ own websites with AI agents, and sends outreach only to verified email addresses.",
    part: 'the lead engine',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'AI agents', 'Email automation APIs'],
    steps: [
      { icon: 'search', label: 'Find leads' },
      { icon: 'mail', label: 'Verify emails' },
      { icon: 'send', label: 'Send outreach' },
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
      { icon: 'video', label: 'One video' },
      { icon: 'avatar', label: 'AI avatar' },
      { icon: 'calendar', label: 'Weekly videos' },
    ],
  },
];

export const job = {
  role: personalInfo.role,
  company: personalInfo.company,
  logo: '/noruvalabs-logo.png',
  place: 'Remote',
  period: 'June 2026 – Present',
  stack: 'Python, FastAPI, PostgreSQL, SQLAlchemy, Next.js and Git',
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
    period: '2024 – Present',
    text: 'I organized and led events such as the 1st National Science Fest and the Intra-University Programming Contest, and managed their communication, scheduling and reports.',
  },
  {
    role: 'Batch Coordinator',
    club: 'Competitive Programmers Union (CPU)',
    period: '2022 – Present',
    text: 'I regularly take part in contests and prepare for them together with other members.',
  },
];

export const skillGroups = [
  {
    name: 'Backend',
    skills: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'SQLAlchemy', 'Prisma', 'Redis', 'WebSockets', 'REST APIs'],
  },
  { name: 'Frontend', skills: ['Next.js', 'React', 'TypeScript'] },
  { name: 'AI', skills: ['OpenAI API', 'LangGraph', 'RAG', 'n8n'] },
  { name: 'Tools', skills: ['Git', 'Docker', 'Linux'] },
];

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

export const education = [
  {
    period: '2021 – Present',
    degree: 'BSc in Computer Science & Engineering',
    school: 'Islamic University, Kushtia',
    text: 'CGPA 3.42, expected graduation in 2027. Courses include data structures and algorithms, OOP, operating systems, databases and computer networks.',
  },
  {
    period: '2018 – 2020',
    degree: 'Higher Secondary Certificate (HSC), Science',
    school: 'Noakhali Government College',
  },
];
