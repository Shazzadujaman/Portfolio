import { education, experience, person, projects, skills } from '@/lib/data';

// What /api/<name> returns. The hero console calls these same endpoints.
export const resources = {
  me: {
    name: person.name,
    role: person.role,
    company: person.company,
    since: 'June 2026',
    location: person.location,
    works_on: ['backend APIs', 'databases', 'AI features'],
    degree: `${education.degree}, ${education.school}`,
  },
  experience: experience.map(({ role, organization, place, period, points }) => ({
    role,
    company: organization,
    place,
    period,
    products: points.map((point) => point.name),
  })),
  projects: projects.map(({ name, stack, repo }) => ({ name, stack, ...(repo && { repo }) })),
  skills: Object.fromEntries(skills.map(({ group, items }) => [group.toLowerCase(), items])),
  contact: { email: person.email, linkedin: person.linkedin, github: person.github },
};

export type ResourceName = keyof typeof resources;

export const resourceNames = Object.keys(resources) as ResourceName[];
