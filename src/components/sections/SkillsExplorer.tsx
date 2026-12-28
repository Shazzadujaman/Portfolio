'use client';

import { useState } from 'react';
import { projects, skills } from '@/lib/data';

const usedIn = (skill: string) =>
  projects.filter(({ stack, alsoUses = [] }) => stack.includes(skill) || alsoUses.includes(skill)).map(({ slug }) => slug);

export default function SkillsExplorer() {
  const [active, setActive] = useState('PostgreSQL');
  const matches = usedIn(active);

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_19rem] md:gap-14">
      <dl className="space-y-5">
        {skills.map(({ group, items }) => (
          <div key={group} className="sm:grid sm:grid-cols-[7rem_1fr]">
            <dt className="text-muted sm:pt-2">{group}</dt>
            <dd className="flex flex-wrap gap-x-5">
              {items.map((skill) =>
                usedIn(skill).length ? (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={skill === active}
                    onClick={() => setActive(skill)}
                    className={`min-h-11 scroll-mb-60 text-lg underline decoration-1 underline-offset-[6px] transition-colors md:text-xl ${
                      skill === active ? 'font-semibold text-accent decoration-2' : 'decoration-line hover:text-accent hover:decoration-accent'
                    }`}
                  >
                    {skill}
                  </button>
                ) : (
                  <span key={skill} className="flex min-h-11 items-center text-lg md:text-xl">
                    {skill}
                  </span>
                ),
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="sticky bottom-3 self-start rounded-xl border border-line bg-tint p-4 md:static md:p-6">
        <p role="status" className="font-medium">
          {active} is in {matches.length} of {projects.length} projects
        </p>
        <ul className="mt-1 flex flex-wrap gap-x-5 md:mt-2 md:block">
          {projects.map(({ slug, name }) => {
            const match = matches.includes(slug);
            return (
              <li key={slug} className={`border-line md:border-t md:first:border-0 ${match ? '' : 'max-md:hidden'}`}>
                <a
                  href={`#${slug}`}
                  className={`flex min-h-11 items-center gap-2 md:gap-3 transition-colors ${match ? 'font-medium text-accent hover:underline' : 'text-muted'}`}
                >
                  <span aria-hidden="true" className={`size-2.5 rounded-full transition-colors ${match ? 'bg-accent' : 'border border-muted'}`} />
                  {name}
                  {match && <span className="sr-only">, uses {active}</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
