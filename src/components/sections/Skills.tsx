import Section from '@/components/ui/Section';
import SkillsExplorer from './SkillsExplorer';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Pick an underlined skill to see which projects use it." stacked>
      <SkillsExplorer />
    </Section>
  );
}
