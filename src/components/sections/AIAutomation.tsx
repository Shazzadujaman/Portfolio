'use client';

import { motion } from 'framer-motion';
import { aiCapabilities } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Bot, Workflow, Database, Brain, Zap, GitBranch, ArrowRight } from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function AIAutomation() {
  const { ref, isInView } = useScrollAnimation();

  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'bot':
        return <Bot className="w-5 h-5 text-purple-400" />;
      case 'workflow':
        return <Workflow className="w-5 h-5 text-blue-400" />;
      case 'database':
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 'brain':
        return <Brain className="w-5 h-5 text-cyan-400" />;
      case 'zap':
        return <Zap className="w-5 h-5 text-yellow-400" />;
      case 'gitbranch':
        return <GitBranch className="w-5 h-5 text-pink-400" />;
      default:
        return <Bot className="w-5 h-5" />;
    }
  };

  const steps = [
    { label: 'Event Trigger', desc: 'Webhook, Email, or API call', color: 'border-blue-500/30 text-blue-400' },
    { label: 'AI Agent Node', desc: 'Reasoning & routing via LLM', color: 'border-purple-500/30 text-purple-400' },
    { label: 'RAG Retrieval', desc: 'Semantic search on Knowledge Base', color: 'border-emerald-500/30 text-emerald-400' },
    { label: 'Action Node', desc: 'API Integration or Database write', color: 'border-yellow-500/30 text-yellow-400' },
  ];

  return (
    <section id="ai-automation" className="py-24 bg-slate-950/50 relative overflow-hidden" ref={ref}>
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="AI & Automation"
          title="Intelligent Workflows & Agentic Systems"
          subtitle="Architecting custom workflows and agent systems using LLMs, LangGraph, n8n, and Vector Databases."
          align="center"
        />

        {/* CSS Workflow Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mt-16 p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl max-w-4xl mx-auto"
        >
          <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-slate-500 mb-8">
            Anatomy of an AI-Agent Automation Pipeline
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 relative">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center">
                <div className={`p-4 rounded-2xl bg-slate-950 border ${step.color} w-full aspect-video flex flex-col justify-center items-center shadow-lg relative group overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="font-bold text-sm text-white">{step.label}</span>
                  <span className="text-[10px] text-slate-500 mt-1 max-w-[120px]">{step.desc}</span>
                </div>
                {idx < 3 && (
                  <div className="absolute top-1/2 left-full w-6 h-[2px] bg-slate-800 -translate-y-1/2 hidden sm:block">
                    <ArrowRight className="absolute -top-[7px] right-0 w-3.5 h-3.5 text-slate-700" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {aiCapabilities.map((capability, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="p-6 h-full flex flex-col justify-between hover:border-slate-800" hoverGlow>
                <div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 w-10 h-10 flex items-center justify-center mb-5">
                    {getIcon(capability.icon)}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                    {capability.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {capability.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-white/5">
                  {capability.technologies.map((tech) => (
                    <Badge key={tech} variant="purple">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
