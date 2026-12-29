import Section from '@/components/ui/Section';
import { education } from '@/lib/data';

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="panel reveal divide-y divide-white/10 px-6 md:px-8">
        {education.map((item) => (
          <li key={item.degree} className="grid gap-x-3 gap-y-1 py-6 sm:grid-cols-[9rem_1fr]">
            <p className="text-slate-400">{item.period}</p>
            <div>
              <h3 className="text-lg">{item.degree}</h3>
              <p className="font-medium text-blue-300">{item.school}</p>
              {item.text && <p className="mt-2 max-w-2xl text-base leading-relaxed">{item.text}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
