'use client';

import { useState } from 'react';
import { ArrowUpRight, BrainCircuit, PanelsTopLeft, Server, Wrench } from 'lucide-react';
import SkillLogo from '@/components/ui/SkillLogo';

export interface Skill {
  name: string;
  /** Where it is used on this page. Empty: the skill is only listed. */
  usedIn: { id: string; title: string }[];
  /** The same in two words, for the tile */
  note: string;
}

const icons = { Backend: Server, Frontend: PanelsTopLeft, AI: BrainCircuit, Tools: Wrench };

export interface SkillGroup {
  name: keyof typeof icons;
  skills: Skill[];
}

/** A card for each group of skills. Choosing a skill shows the projects it is used in. */
export default function SkillPicker({ groups }: { groups: SkillGroup[] }) {
  const [chosen, setChosen] = useState<Skill | null>(null);

  return (
    <div className="skills">
      {groups.map((group) => {
        const Icon = icons[group.name];
        return (
          <article key={group.name} className="panel reveal skill-card">
            <h3 className="flex items-center gap-2.5 text-lg">
              <Icon className="size-5 text-blue-300" aria-hidden="true" />
              {group.name}
            </h3>
            <ul className="skill-tiles">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  {skill.usedIn.length > 0 ? (
                    <button
                      type="button"
                      aria-pressed={chosen?.name === skill.name}
                      className="skill skill-button"
                      onClick={() => setChosen(chosen?.name === skill.name ? null : skill)}
                    >
                      <SkillLogo name={skill.name} />
                      <span>
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-note">{skill.note}</span>
                      </span>
                    </button>
                  ) : (
                    <span className="skill">
                      <SkillLogo name={skill.name} />
                      <span className="skill-name">{skill.name}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </article>
        );
      })}
      <div aria-live="polite" data-chosen={chosen !== null} className="skill-answer">
        {chosen ? (
          <>
            <p>
              <span className="font-semibold text-white">{chosen.name}</span> is used in
            </p>
            {chosen.usedIn.map((place) => (
              <a key={place.id} href={`#${place.id}`} className="skill-place">
                {place.title}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ))}
          </>
        ) : (
          <p>Choose a blue skill to see where I use it.</p>
        )}
      </div>
    </div>
  );
}
