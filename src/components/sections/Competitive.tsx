'use client';

import { motion } from 'framer-motion';
import { onlineProfiles } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { Trophy, Star, ShieldAlert, Award, Code, Compass, HelpCircle } from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function Competitive() {
  const { ref, isInView } = useScrollAnimation();

  const getPlatformIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'code':
        return <Code className="w-5 h-5 text-blue-400" />;
      case 'chefhat':
        return <Award className="w-5 h-5 text-amber-500" />;
      default:
        return <HelpCircle className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="competitive" className="py-24 bg-slate-950 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Problem Solving"
          title="Competitive Programming"
          subtitle="Tackling complex data structures, algorithms, and logical challenges across multiple platforms."
          align="center"
        />

        {/* Counter cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          <Card className="p-6 text-center" hoverGlow>
            <div className="text-4xl font-extrabold text-white mb-2 tracking-tight">
              <AnimatedCounter value={1200} suffix="+" />
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Total Solved Problems
            </p>
          </Card>
          <Card className="p-6 text-center" hoverGlow>
            <div className="text-4xl font-extrabold text-white mb-2 tracking-tight">
              <AnimatedCounter value={700} suffix="+" />
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Codeforces Solved
            </p>
          </Card>
          <Card className="p-6 text-center animate-pulse" hoverGlow>
            <div className="text-4xl font-extrabold text-amber-500 mb-2 tracking-tight">
              2★ Coder
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              CodeChef Rank
            </p>
          </Card>
        </div>

        {/* Platform handles & stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {onlineProfiles.map((profile, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="p-6 hover:border-slate-800" hoverGlow>
                <div className="flex items-center space-x-3.5 mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    {getPlatformIcon(profile.icon)}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base leading-tight">
                      {profile.platform}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{profile.handle}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 font-medium">
                  {profile.stats}
                </p>
                <div className="mt-5">
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1.5"
                  >
                    View profile <Compass className="w-3.5 h-3.5" />
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
