'use client';

import { motion } from 'framer-motion';
import { personalInfo, stats } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import Card from '@/components/ui/Card';
import { Code, Terminal, Brain, Bot, Users } from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function About() {
  const { ref, isInView } = useScrollAnimation();

  const details = [
    {
      title: 'Software Engineering',
      desc: 'Building reliable backends and responsive frontends using Python, Django, Javascript, and modern tools.',
      icon: <Code className="w-5 h-5 text-blue-400" />,
    },
    {
      title: 'AI Automation',
      desc: 'Integrating OpenAI API, custom RAG systems, and designing autonomous agents using n8n and LangGraph.',
      icon: <Bot className="w-5 h-5 text-purple-400" />,
    },
    {
      title: 'Problem Solving',
      desc: 'Active competitive programmer with 1200+ solved algorithmic problems on Codeforces, CodeChef, and LeetCode.',
      icon: <Terminal className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: 'Leadership & Teamwork',
      desc: 'Experienced in community development and leading large scale student events like Science Fest and programming contests.',
      icon: <Users className="w-5 h-5 text-cyan-400" />,
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950/50 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="About Me"
          title="Bridging Logic, Automation & Design"
          subtitle="A summary of my engineering journey, problem-solving passion, and technical focus."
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
            <h3 className="text-2xl font-bold text-white">
              Hi, I&apos;m Shazzad Hemal — a Developer & Algorithmic Thinker.
            </h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              {personalInfo.bio}
            </p>
            <p className="text-slate-400 leading-relaxed">
              My engineering approach combines rigorous algorithmic planning (refined through competitive programming) with practical full-stack deployment. Whether it is configuring secure Django applications or structuring robust workflows with n8n and Python, I focus on performance, scalability, and code cleanliness.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {details.map((detail, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex-shrink-0 p-2.5 rounded-xl bg-slate-900 border border-slate-800 h-10 w-10 flex items-center justify-center">
                    {detail.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{detail.title}</h4>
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
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest">
                  {stat.label}
                </p>
              </Card>
            ))}

            <div className="col-span-2 p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Brain className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <h4 className="font-bold text-white">Seeking Internships & Roles</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                Ready to contribute to professional teams as a Software Engineer or AI Automation Specialist.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
