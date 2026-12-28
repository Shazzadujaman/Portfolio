'use client';

import { motion } from 'framer-motion';
import { personalInfo } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { Mail, MapPin, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function Contact() {
  const { ref, isInView } = useScrollAnimation();

  const contactDetails = [
    {
      title: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: <Mail className="w-5 h-5 text-blue-400" />,
    },
    {
      title: 'LinkedIn',
      value: personalInfo.name,
      href: personalInfo.linkedin,
      icon: <LinkedinIcon className="w-5 h-5 text-purple-400" />,
    },
    {
      title: 'GitHub',
      value: 'Shazzadujaman',
      href: personalInfo.github,
      icon: <GithubIcon className="w-5 h-5 text-yellow-400" />,
    },
    {
      title: 'Current Location',
      value: personalInfo.location,
      href: `https://www.google.com/maps/place/${encodeURIComponent(personalInfo.location)}`,
      icon: <MapPin className="w-5 h-5 text-emerald-400" />,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Get in Touch"
          title="Contact Me"
          subtitle="Send me an email or a message on LinkedIn."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, type: 'spring' }}
          className="max-w-4xl mx-auto mt-16 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactDetails.map((detail) => (
              <a
                key={detail.title}
                href={detail.href}
                {...(detail.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all group"
              >
                <div className="flex-shrink-0 p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {detail.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-xs text-slate-500 uppercase tracking-widest">
                    {detail.title}
                  </h3>
                  <p className="text-sm text-white mt-1 break-all">{detail.value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Resume Card download */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h3 className="font-bold text-white text-base">Looking for my resume?</h3>
              <p className="text-xs text-slate-400 mt-1">Download the PDF or open it in your browser.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Button
                variant="primary"
                size="md"
                href={personalInfo.resumeUrl}
                download
                icon={<FileText className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Download Resume
              </Button>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-medium text-slate-300 hover:text-white px-5 py-2.5 text-sm gap-2 transition-colors hover:bg-white/5 rounded-xl border border-white/10 w-full sm:w-auto"
              >
                <FileText className="w-4 h-4" />
                View Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
