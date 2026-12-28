import { education, experience, person, projects, skills } from '@/lib/data';

// What /api/<name> returns. The hero console calls these same endpoints.
export const resources = {
  experience: experience.map(({ title, organization, place, period, points = [] }) => ({
    role: title,
    company: organization,
    place,
    period,
    products: points.map((point) => point.name),
  })),
  projects: projects.map(({ name, stack, live, repo }) => ({ name, stack, live, repo })),
  skills: Object.fromEntries(skills.map(({ group, items }) => [group.toLowerCase(), items])),
  me: {
    name: person.name,
    role: person.role,
    company: person.company,
    since: 'June 2026',
    location: person.location,
    works_on: ['backend APIs', 'databases', 'AI features'],
    degree: `${education[0].title}, ${education[0].organization}`,
  },
  contact: { email: person.email, linkedin: person.linkedin, github: person.github },
};

export type ResourceName = keyof typeof resources;

export const resourceNames = Object.keys(resources) as ResourceName[];
