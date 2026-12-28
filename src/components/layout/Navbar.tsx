'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import Link from 'next/link';
import { navLinks, personalInfo } from '@/lib/data';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-40 transition-all duration-300',
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/10 py-3 shadow-lg shadow-black/5'
          : 'bg-transparent py-5 border-b border-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" className="flex items-center space-x-2 group">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 4v16" stroke="url(#h-grad-1)" strokeWidth="3" strokeLinecap="round" />
            <path d="M18 4v16" stroke="url(#h-grad-2)" strokeWidth="3" strokeLinecap="round" />
            <path d="M6 12h12" stroke="url(#h-grad-3)" strokeWidth="3" strokeLinecap="round" />
            <defs>
              <linearGradient id="h-grad-1" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="20">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              <linearGradient id="h-grad-2" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="20">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              <linearGradient id="h-grad-3" gradientUnits="userSpaceOnUse" x1="6" y1="0" x2="18" y2="0">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
          <span className="text-xl font-bold text-white tracking-wide group-hover:text-blue-400 transition-colors">
            Shazzad Hemal
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-5 xl:space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative py-1 text-sm font-medium text-slate-300 hover:text-white transition-colors group/nav"
            >
              {link.name}
              {link.name === 'Home' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
              )}
            </Link>
          ))}

          {/* Download Resume Button */}
          <Button
            variant="primary"
            size="sm"
            href={personalInfo.resumeUrl}
            download
            icon={<Download className="w-4 h-4" />}
          >
            Download Resume
          </Button>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-slate-950 border-b border-white/10 shadow-xl lg:hidden z-30"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-white/5 hover:text-blue-400 transition-all"
                >
                  {link.name}
                </Link>
              ))}

              {/* Mobile Resume Options */}
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <Button
                  variant="primary"
                  size="md"
                  href={personalInfo.resumeUrl}
                  download
                  className="w-full"
                >
                  Download Resume
                </Button>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-sm font-medium text-slate-200 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
                >
                  View Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
