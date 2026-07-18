'use client';

import { motion } from 'framer-motion';
import { skillCategories } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Code2, Layers, Bot, Wrench, Cloud, Users } from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function Skills() {
  const { ref, isInView } = useScrollAnimation();

  const getIcon = (name: string) => {
    switch (name) {
      case 'Code2':
        return <Code2 className="w-6 h-6 text-blue-400" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-purple-400" />;
      case 'Bot':
        return <Bot className="w-6 h-6 text-emerald-400" />;
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-amber-400" />;
      case 'Cloud':
        return <Cloud className="w-6 h-6 text-cyan-400" />;
      case 'Users':
        return <Users className="w-6 h-6 text-pink-400" />;
      default:
        return <Code2 className="w-6 h-6" />;
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 18,
      },
    },
  };

  return (
    <section id="skills" className="py-24 bg-slate-950 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Expertise"
          title="Technical & Professional Skills"
          subtitle="A comprehensive overview of languages, frameworks, AI tools, and soft skills I use."
          align="center"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
        >
          {skillCategories.map((cat, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <Card className="p-6 h-full flex flex-col hover:border-slate-800" hoverGlow>
                {/* Header */}
                <div className="flex items-center space-x-3.5 mb-5 pb-4 border-b border-white/5">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                    {getIcon(cat.icon)}
                  </div>
                  <h3 className="font-bold text-white text-lg">{cat.name}</h3>
                </div>

                {/* Badges list */}
                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {cat.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant={
                        cat.name === 'Languages'
                          ? 'blue'
                          : cat.name === 'Frameworks'
                          ? 'purple'
                          : cat.name === 'AI & Automation'
                          ? 'green'
                          : 'neutral'
                      }
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
