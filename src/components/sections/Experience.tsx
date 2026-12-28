'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function Experience() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="experience" className="py-24 bg-slate-950/50 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Career"
          title="Experience & Leadership"
          subtitle="My job at NoruvaLabs and my roles at Islamic University."
          align="center"
        />

        <div className="relative max-w-5xl mx-auto mt-16">
          {/* Vertical timeline center line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-transparent transform -translate-x-1/2 hidden sm:block" />
          <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-transparent transform -translate-x-1/2 sm:hidden" />

          {/* Timeline entries */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline point */}
                  <div className="absolute left-4 sm:left-1/2 top-1.5 transform -translate-x-1/2 z-10 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ type: 'spring', stiffness: 200, delay: idx * 0.2 }}
                      className="w-5 h-5 rounded-full bg-slate-950 border-4 border-blue-500 shadow-md shadow-blue-500/20"
                    />
                  </div>

                  {/* Spacer or Card Container */}
                  <div className="w-full sm:w-1/2 pl-8 sm:px-12">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.6, type: 'spring', delay: idx * 0.2 }}
                    >
                      <Card className="p-6 hover:border-slate-800" hoverGlow>
                        {/* Title & Metadata */}
                        <div className="flex items-start justify-between flex-wrap gap-2 mb-4">
                          <div>
                            <span className="inline-flex items-center text-xs font-semibold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md mb-2">
                              <Briefcase className="w-3 h-3 mr-1.5" />
                              {exp.role}
                            </span>
                            <h3 className="text-xl font-bold text-white leading-tight">
                              {exp.organization}
                            </h3>
                          </div>
                        </div>

                        {/* Location and Date */}
                        <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-4 font-medium">
                          <span className="flex items-center">
                            <MapPin className="w-3.5 h-3.5 mr-1.5" />
                            {exp.location}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="w-3.5 h-3.5 mr-1.5" />
                            {exp.period}
                          </span>
                        </div>

                        {/* Bullet points */}
                        <ul className="space-y-2.5 text-sm text-slate-400 list-disc pl-4">
                          {exp.description.map((bullet, bIdx) => (
                            <li key={bIdx} className="leading-relaxed pl-1 marker:text-blue-500">
                              <span className="align-top">{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech stack badges */}
                        {exp.technologies && (
                          <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/5">
                            {exp.technologies.map((tech) => (
                              <Badge key={tech} variant="neutral">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </Card>
                    </motion.div>
                  </div>

                  {/* Empty spacer for desktop symmetry */}
                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
