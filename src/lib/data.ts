// =============================================================================
// Portfolio Data — Single source of truth for all content
// Extracted from Shazzadujaman Hemal's resume
// =============================================================================

export interface Project {
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  github?: string;
  liveDemo?: string;
  features: string[];
  category: "software" | "ai" | "automation";
  featured: boolean;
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

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  isPlaceholder: boolean;
}

export interface OnlineProfile {
  platform: string;
  handle: string;
  url: string;
  stats: string;
  icon: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

// =============================================================================
// Personal Info
// =============================================================================

export const personalInfo = {
  name: "Shazzadujaman Hemal",
  firstName: "Shazzad",
  lastName: "Hemal",
  title: "Software Engineer",
  subtitle: "AI Automation Engineer & Problem Solver",
  email: "shazzadujaman@gmail.com",
  phone: "+8801824774705",
  location: "Noakhali, Bangladesh",
  github: "https://github.com/Shazzadujaman",
  linkedin: "https://www.linkedin.com/in/shazzadujamn-hemal-b75266230/",
  codeforces: "https://codeforces.com/profile/Hemal_404",
  codechef: "https://www.codechef.com/users/hemal_007",
  leetcode: "https://leetcode.com/Geek_007",
  resumeUrl: "/resume.pdf",
  profileImage: "/images/WhatsApp Image 2026-07-18 at 1.12.05 PM.jpeg",
  bio: `I'm a passionate Software Engineer and AI Automation enthusiast from Bangladesh, currently pursuing a BSc in Computer Science & Engineering at Islamic University. I specialize in building modern web applications with Django & Python, crafting intelligent automation workflows, and solving complex algorithmic challenges.`,
  shortBio: `Building modern software systems and AI-powered automation solutions. 1200+ competitive programming problems solved across multiple platforms.`,
};

// =============================================================================
// Roles for typing animation
// =============================================================================

export const typingRoles = [
  "Software Engineer",
  "AI Automation Engineer",
  "Django & Python Developer",
  "Competitive Programmer",
  "Problem Solver",
  "Full Stack Developer",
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
// Stats
// =============================================================================

export const stats = [
  { label: "Problems Solved", value: 1200, suffix: "+" },
  { label: "CF Problems", value: 700, suffix: "+" },
  { label: "Projects Built", value: 10, suffix: "+" },
  { label: "Years Coding", value: 4, suffix: "+" },
];

// =============================================================================
// Skills
// =============================================================================

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    icon: "Code2",
    skills: ["Python", "C", "C++", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    name: "Frameworks",
    icon: "Layers",
    skills: ["Django", "FastAPI", "Next.js", "React", "Node.js", "Tailwind CSS"],
  },
  {
    name: "AI & Automation",
    icon: "Bot",
    skills: ["OpenAI API", "LangGraph", "RAG", "n8n", "LLM Integration", "Prompt Engineering"],
  },
  {
    name: "Tools & DevOps",
    icon: "Wrench",
    skills: ["Git", "Docker", "Linux", "PostgreSQL", "SQLite", "VS Code"],
  },
  {
    name: "Cloud & Data",
    icon: "Cloud",
    skills: ["REST API", "Redis", "OpenSearch", "Email SMTP", "Deployment", "CI/CD"],
  },
  {
    name: "Soft Skills",
    icon: "Users",
    skills: ["Leadership", "Event Management", "Teamwork", "Critical Thinking", "Collaboration", "Communication"],
  },
];

// =============================================================================
// Experience
// =============================================================================

export const experiences: Experience[] = [
  {
    role: "Joint Organizing Secretary",
    organization: "Science Club, Islamic University",
    location: "Kushtia, Bangladesh",
    period: "2024 — Present",
    description: [
      "Organized and led major events including the 1st National Science Fest and the Intra-University Programming Contest, coordinating logistics for hundreds of participants.",
      "Collaborated with faculty and student teams to plan, promote, and execute workshops and seminars across disciplines.",
      "Managed all event communication, scheduling, and post-event reporting to club executive committee.",
    ],
    technologies: ["Event Management", "Leadership", "Communication"],
  },
  {
    role: "General Member",
    organization: "Competitive Programmers Union (CPU)",
    location: "Islamic University",
    period: "2022 — Present",
    description: [
      "Regularly participate in competitive programming contests at university and national level.",
      "Collaborate with fellow members on algorithmic problem-solving and contest preparation sessions.",
    ],
    technologies: ["C++", "Python", "Algorithms", "Data Structures"],
  },
];

// =============================================================================
// Projects
// =============================================================================

export const projects: Project[] = [
  {
    title: "Bank Management System",
    description:
      "A full-featured web-based banking platform supporting deposits, withdrawals, money transfers, loan requests, and live currency conversion.",
    longDescription:
      "Built Shakpara Bank PLC — a comprehensive banking platform with email OTP verification, secure authentication, admin dashboard for managing users, approving/rejecting loans, and freezing accounts. Integrated live exchange rate API for currency conversion with Django ORM and PostgreSQL for reliable transaction management.",
    techStack: ["Python", "Django", "PostgreSQL", "Tailwind CSS", "JavaScript", "HTML5", "REST API", "Email SMTP"],
    github: "https://github.com/Shazzadujaman/Bank_management_system",
    features: [
      "Deposit, withdrawal & money transfer",
      "Loan request & approval system",
      "Email OTP verification",
      "Admin dashboard",
      "Live currency conversion",
      "Secure authentication",
    ],
    category: "software",
    featured: true,
  },
  {
    title: "Blog Website",
    description:
      "A full-stack blog platform with complete CRUD functionality — users can create, read, update, and delete posts, organized by authors and categories.",
    longDescription:
      "Developed a Django-based blog with role-based access control, ensuring only authenticated authors can manage their own content. Structured into dedicated Django apps (posts, author, categories) with SQLite database and HTML-templated frontend.",
    techStack: ["Python", "Django", "SQLite", "HTML", "CSS"],
    github: "https://github.com/Shazzadujaman/Blog-project-CURD-authentication",
    features: [
      "Full CRUD operations",
      "User authentication (register, login, logout)",
      "Role-based access control",
      "Category-based organization",
      "Author profiles",
      "Responsive design",
    ],
    category: "software",
    featured: true,
  },
  {
    // {PLACEHOLDER} - Replace with real AI project
    title: "Interview AI Assistant",
    description:
      "An AI-powered interview preparation assistant that generates personalized questions, provides feedback, and tracks progress using LLMs and RAG.",
    longDescription:
      "Built an intelligent interview preparation tool leveraging OpenAI API and RAG architecture to generate context-aware interview questions based on job descriptions and resumes. Features real-time feedback, progress tracking, and personalized learning paths.",
    techStack: ["Python", "FastAPI", "OpenAI API", "LangGraph", "RAG", "Next.js", "PostgreSQL"],
    github: "https://github.com/Shazzadujaman",
    features: [
      "AI-generated interview questions",
      "Real-time answer feedback",
      "RAG-based knowledge retrieval",
      "Progress tracking dashboard",
      "Multi-domain support",
      "Personalized learning paths",
    ],
    category: "ai",
    featured: true,
  },
  {
    // {PLACEHOLDER} - Replace with real automation project
    title: "AI Workflow Automation Engine",
    description:
      "An intelligent workflow automation system using n8n and LangGraph to orchestrate complex business processes with AI agents.",
    longDescription:
      "Designed and built an automation engine that combines n8n workflows with LangGraph-powered AI agents to automate repetitive business processes. Features include email processing, data extraction, report generation, and intelligent routing.",
    techStack: ["Python", "n8n", "LangGraph", "FastAPI", "OpenAI API", "Docker", "Redis"],
    github: "https://github.com/Shazzadujaman",
    features: [
      "Multi-agent orchestration",
      "Email automation & processing",
      "Intelligent data extraction",
      "Automated report generation",
      "Custom workflow builder",
      "Real-time monitoring dashboard",
    ],
    category: "automation",
    featured: true,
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
      "Major: Computer Science and Engineering",
      "Coursework: Data Structures & Algorithms, OOP, Operating Systems, Database Management, Computer Networks",
      "Active participant in national and university-level programming contests",
    ],
  },
  {
    institution: "Noakhali Government College",
    location: "Noakhali, Bangladesh",
    degree: "Higher Secondary Certificate (H.S.C) — Science",
    period: "2018 — 2020",
    details: ["Science Group", "Strong foundation in Mathematics and Physics"],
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

export const onlineProfiles: OnlineProfile[] = [
  {
    platform: "Codeforces",
    handle: "Hemal_404",
    url: "https://codeforces.com/profile/Hemal_404",
    stats: "700+ problems solved • Div. 2 & 3 active",
    icon: "Code",
  },
  {
    platform: "CodeChef",
    handle: "hemal_007",
    url: "https://www.codechef.com/users/hemal_007",
    stats: "2★ rated coder",
    icon: "ChefHat",
  },
  {
    platform: "LeetCode",
    handle: "Geek_007",
    url: "https://leetcode.com/Geek_007",
    stats: "Consistent solver across difficulties",
    icon: "Terminal",
  },
];

// =============================================================================
// Certifications {PLACEHOLDER}
// =============================================================================

export const certifications = [
  {
    title: "Python for Data Science",
    issuer: "Coursera",
    date: "2024",
    url: "#",
    isPlaceholder: true,
  },
  {
    title: "Django Web Framework",
    issuer: "Meta",
    date: "2024",
    url: "#",
    isPlaceholder: true,
  },
  {
    title: "Machine Learning Specialization",
    issuer: "Stanford Online",
    date: "2024",
    url: "#",
    isPlaceholder: true,
  },
];

// =============================================================================
// Testimonials {PLACEHOLDER}
// =============================================================================

export const testimonials: Testimonial[] = [
  {
    name: "Professor Ahmed",
    role: "Faculty Advisor",
    company: "Islamic University",
    quote:
      "Shazzad is one of the most dedicated students I've worked with. His passion for competitive programming and software engineering is truly remarkable.",
    avatar: "PA",
    isPlaceholder: true,
  },
  {
    name: "Team Lead",
    role: "Senior Developer",
    company: "Tech Company",
    quote:
      "Working with Shazzad was a great experience. His problem-solving skills and attention to detail make him an exceptional engineer.",
    avatar: "TL",
    isPlaceholder: true,
  },
  {
    name: "Contest Partner",
    role: "Fellow Programmer",
    company: "CPU",
    quote:
      "Shazzad's algorithmic thinking and ability to break down complex problems is outstanding. A great teammate in programming contests.",
    avatar: "CP",
    isPlaceholder: true,
  },
];

// =============================================================================
// Social Links
// =============================================================================

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/Shazzadujaman", icon: "Github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/shazzadujamn-hemal-b75266230/", icon: "Linkedin" },
  { name: "Email", url: "mailto:shazzadujaman@gmail.com", icon: "Mail" },
  { name: "Codeforces", url: "https://codeforces.com/profile/Hemal_404", icon: "Code" },
];

// =============================================================================
// AI Automation Section Data
// =============================================================================

export const aiCapabilities = [
  {
    title: "AI Agents",
    description: "Building intelligent autonomous agents that can reason, plan, and execute complex tasks using LLMs and tool-calling architectures.",
    icon: "Bot",
    technologies: ["LangGraph", "OpenAI API", "Tool Calling"],
  },
  {
    title: "Workflow Automation",
    description: "Designing end-to-end automation pipelines that eliminate manual processes and boost productivity using visual workflow tools.",
    icon: "Workflow",
    technologies: ["n8n", "Zapier", "Custom Pipelines"],
  },
  {
    title: "RAG Systems",
    description: "Implementing Retrieval-Augmented Generation systems for context-aware AI applications with custom knowledge bases.",
    icon: "Database",
    technologies: ["Vector DBs", "Embeddings", "LangChain"],
  },
  {
    title: "LLM Integration",
    description: "Integrating large language models into production applications with prompt engineering and fine-tuning strategies.",
    icon: "Brain",
    technologies: ["GPT-4", "Claude", "Gemini"],
  },
  {
    title: "API Development",
    description: "Building robust RESTful and real-time APIs with FastAPI for AI-powered backend services.",
    icon: "Zap",
    technologies: ["FastAPI", "REST", "WebSockets"],
  },
  {
    title: "Data Pipelines",
    description: "Creating automated data processing pipelines for AI training, analysis, and reporting workflows.",
    icon: "GitBranch",
    technologies: ["Python", "PostgreSQL", "Redis"],
  },
];
