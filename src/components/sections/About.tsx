'use client';

import { motion } from 'framer-motion';
import { personalInfo, stats } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import Card from '@/components/ui/Card';
import { Briefcase, Code, GraduationCap, Languages, MapPin } from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function About() {
  const { ref, isInView } = useScrollAnimation();

  const details = [
    {
      title: 'Location',
      desc: personalInfo.location,
      icon: <MapPin className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: 'Main Stack',
      desc: 'Python, FastAPI, PostgreSQL, SQLAlchemy and Next.js',
      icon: <Code className="w-5 h-5 text-blue-400" />,
    },
    {
      title: 'Education',
      desc: 'BSc in Computer Science & Engineering, Islamic University',
      icon: <GraduationCap className="w-5 h-5 text-purple-400" />,
    },
    {
      title: 'Languages',
      desc: 'Bangla (native), English (professional)',
      icon: <Languages className="w-5 h-5 text-cyan-400" />,
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950/50 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="About Me"
          title="Who I Am and What I Do"
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-start">
          {/* Left Side: Summary & Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, type: 'spring' }}
            className="lg:col-span-7 space-y-6 text-slate-300"
          >
            {personalInfo.bio.map((paragraph) => (
              <p key={paragraph} className="text-slate-300 leading-relaxed text-lg">
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {details.map((detail, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex-shrink-0 p-2.5 rounded-xl bg-slate-900 border border-slate-800 h-10 w-10 flex items-center justify-center">
                    {detail.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm">{detail.title}</h3>
                    <p className="text-xs text-slate-400 mt-1">{detail.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Stats Counters */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, type: 'spring', delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, idx) => (
              <Card key={idx} className="p-6 text-center" hoverGlow>
                <div className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tracking-tight">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                </div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest">
                  {stat.label}
                </p>
              </Card>
            ))}

            <div className="col-span-2 p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Briefcase className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <h3 className="font-bold text-white">At {personalInfo.company} since June 2026</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                {personalInfo.role}, working remotely
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
