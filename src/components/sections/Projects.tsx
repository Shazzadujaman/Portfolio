'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { ArrowRight, CheckCircle, ExternalLink, Lock } from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'software' | 'ai' | 'automation'>('all');
  const { ref, isInView } = useScrollAnimation();

  // Filter projects
  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'software') return project.category === 'software';
    return project.category === 'ai' || project.category === 'automation';
  });

  return (
    <section id="projects" className="py-24 bg-slate-950 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Portfolio"
          title="Featured Projects"
          subtitle="Products I work on at NoruvaLabs."
          align="center"
        />

        {/* Filter categories tabs */}
        <div className="flex justify-center mt-12 space-x-2.5 sm:space-x-4">
          {(['all', 'software', 'ai/automation'] as const).map((tab) => {
            const label = tab === 'ai/automation' ? 'AI & Automation' : tab.charAt(0).toUpperCase() + tab.slice(1);
            const active =
              tab === 'all'
                ? filter === 'all'
                : tab === 'software'
                ? filter === 'software'
                : filter === 'ai' || filter === 'automation';

            return (
              <button
                key={tab}
                aria-pressed={active}
                onClick={() =>
                  setFilter(tab === 'ai/automation' ? 'ai' : (tab as 'all' | 'software'))
                }
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-300 ${
                  active
                    ? 'bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <Card className="p-6 h-full hover:border-slate-800" hoverGlow>
                  <div className="h-full flex flex-col">
                    {/* Screenshot, or how the product works when it is private */}
                    <div className="relative aspect-video mb-5 rounded-xl overflow-hidden border border-white/10 bg-gradient-to-r from-blue-500/10 to-purple-500/10">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`Screenshot of ${project.title}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 560px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <div className="h-full flex flex-col justify-center gap-3 sm:gap-5 p-3 sm:p-6">
                          <p className="text-center text-sm font-semibold text-slate-300">How {project.title} works</p>
                          <ol className="flex gap-1.5 sm:gap-2">
                            {project.steps?.map((step, sIdx) => (
                              <li key={step} className="contents">
                                {sIdx > 0 && <ArrowRight className="w-3.5 h-3.5 flex-shrink-0 self-center text-slate-500" aria-hidden />}
                                <span className="flex-1 flex items-center justify-center py-4 sm:py-6 px-1.5 rounded-xl bg-slate-950 border border-blue-500/30 text-center text-xs sm:text-sm font-semibold text-white">
                                  {step}
                                </span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>

                    {/* Category */}
                    <div className="mb-4">
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md ${
                        project.category === 'software'
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          : project.category === 'ai'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {project.category}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* My part */}
                    <h4 className="text-sm font-semibold text-white mb-2">My part</h4>
                    <ul className="flex-1 space-y-1.5 mb-6">
                      {project.work.map((item) => (
                        <li key={item} className="flex items-center text-sm text-slate-400">
                          <CheckCircle className="w-3.5 h-3.5 mr-2 flex-shrink-0 text-blue-500/70" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Tech stack & link */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="neutral">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {project.liveDemo ? (
                      <Button
                        variant="secondary"
                        href={project.liveDemo}
                        icon={<ExternalLink className="w-4 h-4" />}
                        className="w-full"
                      >
                        See {project.title} live
                      </Button>
                    ) : (
                      <p className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl border border-dashed border-white/15 text-sm text-slate-400">
                        <Lock className="w-4 h-4 flex-shrink-0" aria-hidden />
                        Private NoruvaLabs project
                      </p>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
