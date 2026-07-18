'use client';

import { motion } from 'framer-motion';
import { education } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { GraduationCap, Calendar, MapPin, CheckCircle } from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function Education() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="education" className="py-24 bg-slate-950/50 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Academics"
          title="Education History"
          subtitle="My academic foundation, coursework, and milestones."
          align="center"
        />

        <div className="max-w-3xl mx-auto mt-16 space-y-8">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, type: 'spring', delay: idx * 0.15 }}
            >
              <Card className="p-6 sm:p-8 hover:border-slate-800" hoverGlow>
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-blue-400 mt-1 flex-shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white leading-tight">
                        {edu.institution}
                      </h3>
                      <p className="text-sm font-semibold text-blue-400 mt-1.5">
                        {edu.degree}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-row sm:flex-col gap-4 sm:gap-1.5 text-xs text-slate-500 font-medium sm:text-right">
                    <span className="flex items-center sm:justify-end">
                      <Calendar className="w-3.5 h-3.5 mr-1.5 sm:mr-0 sm:ml-1.5 order-first sm:order-last text-slate-600" />
                      {edu.period}
                    </span>
                    <span className="flex items-center sm:justify-end">
                      <MapPin className="w-3.5 h-3.5 mr-1.5 sm:mr-0 sm:ml-1.5 order-first sm:order-last text-slate-600" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                {/* Details List */}
                <ul className="space-y-3 pl-1">
                  {edu.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start text-sm text-slate-400 leading-relaxed">
                      <CheckCircle className="w-4 h-4 mr-3 text-blue-500 flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
