'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, Project } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { ExternalLink, X, CheckCircle, Code, Layers } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'software' | 'ai' | 'automation'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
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
          subtitle="Explore some of the recent systems, platforms, and automation engines I have engineered."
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
                <Card className="p-6 h-full flex flex-col justify-between hover:border-slate-800" hoverGlow>
                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md ${
                        project.category === 'software'
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          : project.category === 'ai'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {project.category}
                      </span>
                      <div className="flex space-x-2">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                            aria-label="GitHub Repository"
                          >
                            <GithubIcon className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveDemo && (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                            aria-label="Live Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Features list snapshot */}
                    <ul className="space-y-1.5 mb-6">
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center text-xs text-slate-500">
                          <CheckCircle className="w-3.5 h-3.5 mr-2 text-blue-500/70" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack & Action */}
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="neutral">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      variant="secondary"
                      className="w-full text-xs"
                      onClick={() => setSelectedProject(project)}
                    >
                      Case Study & Details
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative max-w-3xl w-full max-h-[85vh] bg-slate-900 border border-white/10 rounded-2xl p-6 sm:p-8 overflow-y-auto shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-all"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title & Info */}
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-md">
                  {selectedProject.category}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 pr-10">
                {selectedProject.title}
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-blue-400" /> Project Description
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-sm">
                    {selectedProject.longDescription}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-blue-400" /> Key Features & Capabilities
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProject.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start text-slate-300 text-sm">
                        <CheckCircle className="w-4 h-4 mr-2.5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <Code className="w-3.5 h-3.5 text-blue-400" /> Engineered Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedProject.techStack.map((tech) => (
                      <Badge key={tech} variant="neutral">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* External Actions */}
                <div className="flex flex-wrap gap-3.5 pt-4 border-t border-white/5">
                  {selectedProject.github && (
                    <Button
                      variant="primary"
                      size="md"
                      href={selectedProject.github}
                      icon={<GithubIcon className="w-4 h-4" />}
                    >
                      GitHub Repository
                    </Button>
                  )}
                  {selectedProject.liveDemo && (
                    <Button
                      variant="secondary"
                      size="md"
                      href={selectedProject.liveDemo}
                      icon={<ExternalLink className="w-4 h-4" />}
                    >
                      Live Deployment
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
