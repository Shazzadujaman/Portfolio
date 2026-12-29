import { Braces, Cable, FileSearch } from 'lucide-react';

/** The drawings are in public/skills.svg (from Simple Icons). Very dark brand colours are lighter here, to show on the dark cards. */
const logos: Record<string, { id: string; color: string }> = {
  Python: { id: 'python', color: '#5a9fd4' },
  FastAPI: { id: 'fastapi', color: '#13b5a3' },
  Django: { id: 'django', color: '#44b78b' },
  PostgreSQL: { id: 'postgresql', color: '#7396ff' },
  SQLAlchemy: { id: 'sqlalchemy', color: '#f0503a' },
  Prisma: { id: 'prisma', color: '#ffffff' },
  Redis: { id: 'redis', color: '#ff5a4a' },
  'Next.js': { id: 'nextdotjs', color: '#ffffff' },
  React: { id: 'react', color: '#61dafb' },
  TypeScript: { id: 'typescript', color: '#4d9be6' },
  'OpenAI API': { id: 'openai', color: '#ffffff' },
  LangGraph: { id: 'langgraph', color: '#7fc8b8' },
  n8n: { id: 'n8n', color: '#ea4b71' },
  Git: { id: 'git', color: '#f05032' },
  Docker: { id: 'docker', color: '#3aa0f3' },
  Linux: { id: 'linux', color: '#fcc624' },
};

/** These are techniques without a logo of their own */
const signs = { WebSockets: Cable, 'REST APIs': Braces, RAG: FileSearch };

export default function SkillLogo({ name }: { name: string }) {
  const logo = logos[name];
  if (logo) {
    return (
      <svg className="skill-logo" style={{ color: logo.color }} aria-hidden="true">
        <use href={`/skills.svg#${logo.id}`} />
      </svg>
    );
  }
  const Sign = signs[name as keyof typeof signs];
  return Sign ? <Sign className="skill-logo text-blue-300" aria-hidden="true" /> : null;
}
