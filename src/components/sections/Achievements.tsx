'use client';

import { motion } from 'framer-motion';
import { achievements } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import { Trophy, Medal, Award, Star } from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function Achievements() {
  const { ref, isInView } = useScrollAnimation();

  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'trophy':
        return <Trophy className="w-6 h-6 text-yellow-500 animate-bounce" />;
      case 'medal':
        return <Medal className="w-6 h-6 text-amber-500" />;
      default:
        return <Award className="w-6 h-6 text-blue-400" />;
    }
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
    <section id="achievements" className="py-24 bg-slate-950 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Honors"
          title="Awards & Achievements"
          subtitle="Recognition of my logical thinking and programming contributions in contests and olympiads."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto">
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              transition={{ delay: idx * 0.15 }}
            >
              <Card className="p-6 h-full flex flex-col justify-between hover:border-slate-800" hoverGlow>
                <div>
                  {/* Icon */}
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 w-12 h-12 flex items-center justify-center mb-6 shadow-inner">
                    {getIcon(ach.icon)}
                  </div>

                  {/* Title & Organization */}
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">
                    {ach.event}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3 leading-tight">
                    {ach.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
