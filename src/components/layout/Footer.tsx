'use client';

import Link from 'next/link';
import { Mail, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { personalInfo, navLinks } from '@/lib/data';

export default function Footer() {
  const getIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'github':
        return <GithubIcon className="w-5 h-5" />;
      case 'linkedin':
        return <LinkedinIcon className="w-5 h-5" />;
      case 'email':
        return <Mail className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  const socials = [
    { name: 'GitHub', url: personalInfo.github },
    { name: 'LinkedIn', url: personalInfo.linkedin },
    { name: 'Email', url: `mailto:${personalInfo.email}` },
    { name: 'Codeforces', url: personalInfo.codeforces },
  ];

  return (
    <footer className="relative bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-slate-900">
          {/* Logo & Bio */}
          <div className="flex flex-col space-y-3 items-center md:items-start text-center md:text-left">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Shazzad Hemal
            </span>
            <p className="text-sm text-slate-500 max-w-xs">
              {personalInfo.role} at {personalInfo.company}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm hover:text-blue-400 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex justify-center md:justify-end space-x-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                {...(social.url.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                className="p-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-all duration-200"
                aria-label={social.name}
              >
                {getIcon(social.name)}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p suppressHydrationWarning>© {new Date().getFullYear()} Shazzadujaman Hemal. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with Next.js, Tailwind CSS & <span className="text-red-500">❤️</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
