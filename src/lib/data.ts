// =============================================================================
// Portfolio Data — Single source of truth for all content
//
// To change the photo, the resume or a project picture, replace the file in
// public/ and keep its name.
// =============================================================================

export interface Project {
  title: string;
  description: string;
  /** My own part in the project. */
  work: string[];
  techStack: string[];
  category: "software" | "ai" | "automation";
  /** A public address only. Never a private repository, never my GitHub profile. */
  liveDemo?: string;
  /** Screenshot in public/projects, 16:9. */
  image?: string;
  /** How the product works. Shown in place of a screenshot. */
  steps?: string[];
}

export interface Experience {
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string[];
  technologies?: string[];
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  period: string;
  details: string[];
}

export interface Achievement {
  title: string;
  event: string;
  description: string;
  icon: "trophy" | "medal" | "award" | "star";
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

export interface OnlineProfile {
  platform: string;
  handle: string;
  url: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
}

// =============================================================================
// Personal Info
// =============================================================================

export const siteUrl = "https://shazzadujaman-portfolio.netlify.app";

export const personalInfo = {
  name: "Shazzadujaman Hemal",
  role: "Junior Software Engineer",
  company: "NoruvaLabs",
  email: "shazzadjaman@gmail.com",
  location: "Kushtia, Bangladesh",
  github: "https://github.com/Shazzadujaman",
  linkedin: "https://www.linkedin.com/in/shazzadujaman-hemal-b75266230",
  codeforces: "https://codeforces.com/profile/Hemal__404",
  resumeUrl: "/shazzadujaman-resume.pdf",
  profileImage: "/shazzadujaman-photo.jpg",
  shortBio:
    "I build backend APIs and AI features with Python, FastAPI and Next.js, working remotely from Kushtia, Bangladesh.",
  bio: [
    "I'm from Sonapur, Noakhali, and I live in Kushtia, where I study computer science at Islamic University. I work remotely for NoruvaLabs, mostly on the backend: APIs, databases and AI features, with some Next.js on the frontend. I've worked on Noruva AI, a real-time assistant you can talk to, and Torii, a platform that helps people prepare immigration applications.",
    "Outside work I do competitive programming, mostly on Codeforces, and I was on the champion team at the Intra-University Programming Contest. I expect to graduate in 2027, and what I want next is to keep growing as an engineer.",
  ],
};

// =============================================================================
// Roles for typing animation
// =============================================================================

export const typingRoles = [
  "Backend Developer",
  "Python & FastAPI Developer",
  "Competitive Programmer",
];

// =============================================================================
// Navigation Links
// =============================================================================

export const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

// =============================================================================
// Skills
// =============================================================================

export const skillCategories: SkillCategory[] = [
  {
    name: "Backend",
    icon: "Code2",
    skills: ["Python", "FastAPI", "Django", "PostgreSQL", "SQLAlchemy", "Prisma", "Redis", "WebSockets", "REST APIs"],
  },
  {
    name: "Frontend",
    icon: "Layers",
    skills: ["Next.js", "React", "TypeScript"],
  },
  {
    name: "AI",
    icon: "Bot",
    skills: ["OpenAI API", "LangGraph", "RAG", "n8n"],
  },
  {
    name: "Tools",
    icon: "Wrench",
    skills: ["Git", "Docker", "Linux"],
  },
];

// =============================================================================
// Experience
// =============================================================================

export const experiences: Experience[] = [
  {
    role: "Junior Software Engineer",
    organization: "NoruvaLabs",
    location: "Remote",
    period: "June 2026 — Present",
    description: [
      "Noruva AI: I work on the backend, including REST APIs, database integration and the AI features behind a real-time assistant you can talk to.",
      "Torii: I work on the backend and AI parts, including document processing, eligibility guidance, automated form preparation and the Saudi Arabia application flow.",
      "REVFORGE OS: I built the lead engine, including finding published business emails, the email verification gate and the sending pipeline.",
      "PBaaS: I'm building this now. One short video becomes an AI avatar that makes weekly videos.",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "REST APIs", "Next.js", "Git"],
  },
  {
    role: "Joint Organizing Secretary",
    organization: "Science Club, Islamic University",
    location: "Kushtia, Bangladesh",
    period: "2024 — Present",
    description: [
      "Organized and led major events, including the 1st National Science Fest and the Intra-University Programming Contest.",
      "Managed event communication, scheduling and post-event reporting to the club executive committee.",
    ],
  },
  {
    role: "Batch Coordinator",
    organization: "Competitive Programmers Union (CPU)",
    location: "Islamic University",
    period: "2022 — Present",
    description: [
      "Regularly take part in competitive programming contests and work with other members in contest preparation sessions.",
    ],
  },
];

// =============================================================================
// Projects
// =============================================================================

export const projects: Project[] = [
  {
    title: "Noruva AI",
    description:
      "A real-time AI assistant you can talk to. It helps people during meetings and interviews.",
    work: ["REST APIs", "Database integration", "AI features behind the assistant"],
    techStack: ["FastAPI", "Next.js", "PostgreSQL", "Redis", "WebSockets", "OpenAI API", "LangGraph"],
    category: "ai",
    liveDemo: "https://ai.noruvalabs.com/en",
    image: "/projects/noruva-ai.png",
  },
  {
    title: "Torii",
    description:
      "Helps people prepare immigration applications. It processes their documents, gives eligibility guidance and prepares the forms.",
    work: ["Document processing", "Eligibility guidance and form preparation", "Saudi Arabia application flow"],
    techStack: ["FastAPI", "Next.js", "PostgreSQL", "SQLAlchemy"],
    category: "software",
    liveDemo: "https://torii-web-gnmw66rqna-as.a.run.app/",
    image: "/projects/torii.png",
  },
  {
    title: "REVFORGE OS",
    description:
      "Autonomous B2B lead generation and outbound email automation with AI agents. It finds real leads on companies' own websites, verifies their emails and sends outreach only to verified addresses.",
    work: ["Finding published business emails", "Email verification gate", "Sending pipeline"],
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "AI agents", "Email automation APIs"],
    category: "automation",
    steps: ["Find leads", "Verify emails", "Send outreach"],
  },
  {
    title: "PBaaS",
    description:
      "Personal Branding as a Service. You upload one 2\u2011minute video and get an AI avatar with your cloned voice that makes weekly videos.",
    work: ["Building this product now"],
    techStack: ["Next.js", "Supabase", "HeyGen API", "Remotion", "FFmpeg"],
    category: "ai",
    steps: ["Upload one video", "Get an AI avatar", "Weekly videos"],
  },
];

// =============================================================================
// Education
// =============================================================================

export const education: Education[] = [
  {
    institution: "Islamic University",
    location: "Kushtia, Bangladesh",
    degree: "BSc in Computer Science & Engineering",
    period: "2021 — Present",
    details: [
      "Expected graduation: 2027",
      "CGPA: 3.42",
      "Coursework: Data Structures & Algorithms, OOP, Operating Systems, Database Management, Computer Networks",
    ],
  },
  {
    institution: "Noakhali Government College",
    location: "Noakhali, Bangladesh",
    degree: "Higher Secondary Certificate (H.S.C) — Science",
    period: "2018 — 2020",
    details: [],
  },
];

// =============================================================================
// Achievements
// =============================================================================

export const achievements: Achievement[] = [
  {
    title: "1st Runners-Up",
    event: "ICT Olympiad, NSTU",
    description: "Secured 1st Runners-Up position at the ICT Olympiad organized by Noakhali Science and Technology University.",
    icon: "trophy",
  },
  {
    title: "Champion Team Member",
    event: "Intra-University Programming Contest",
    description: "Won the championship at the Intra-University Programming Contest organized by IT Club, Islamic University.",
    icon: "trophy",
  },
  {
    title: "2nd Runner-Up",
    event: "CPU Programming Contest",
    description: "Achieved 2nd Runner-Up in the Programming Contest organized by Competitive Programmers Union (CPU).",
    icon: "medal",
  },
];

// =============================================================================
// Online Profiles (Competitive Programming)
// =============================================================================

/** Problems solved, rounded down. Shown once, in the Competitive Programming section. */
export const solved = { total: 1000, codeforces: 600 };

export const onlineProfiles: OnlineProfile[] = [
  {
    platform: "Codeforces",
    handle: "Hemal__404",
    url: personalInfo.codeforces,
    icon: "Code",
  },
  {
    platform: "CodeChef",
    handle: "hemal_007",
    url: "https://www.codechef.com/users/hemal_007",
    icon: "ChefHat",
  },
  {
    platform: "LeetCode",
    handle: "Geek__007",
    url: "https://leetcode.com/Geek__007",
    icon: "Terminal",
  },
];

// =============================================================================
// Stats
// =============================================================================

export const stats: Stat[] = [
  { label: "Work Projects", value: projects.length },
  { label: "Awards", value: achievements.length },
  { label: "CGPA", value: 3.42, decimals: 2 },
  { label: "Graduation", value: 2027 },
];
