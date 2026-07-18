'use client';

import { motion } from 'framer-motion';
import { FileText, ArrowRight, Mail, Code, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { personalInfo, typingRoles } from '@/lib/data';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import TypeWriter from '@/components/ui/TypeWriter';
import AnimatedBackground from '@/components/effects/AnimatedBackground';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 20,
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8 bg-slate-950"
    >
      {/* Dynamic Background Mesh Blobs */}
      <AnimatedBackground className="absolute inset-0 z-0 opacity-40 dark:opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Copywriting */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
        >
          {/* Greeting Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse mr-2.5" />
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
              Available for Opportunities
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants} className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Hi, I&apos;m{' '}
              <span className="block mt-1 bg-gradient-to-r from-blue-500 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </h1>
          </motion.div>

          {/* Typewriter subtitle */}
          <motion.div
            variants={itemVariants}
            className="text-lg sm:text-xl font-medium text-slate-400"
          >
            I am a <TypeWriter words={typingRoles} className="font-semibold" />
          </motion.div>

          {/* Bio paragraph */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed"
          >
            {personalInfo.shortBio}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <Button
              variant="primary"
              size="lg"
              href="#contact"
              icon={<Mail className="w-4 h-4" />}
            >
              Contact Me
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href="#projects"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              View Projects
            </Button>
            <Button
              variant="ghost"
              size="lg"
              href="/resume.pdf"
              download
              icon={<Download className="w-4 h-4" />}
            >
              Download Resume
            </Button>
          </motion.div>

          {/* Socials */}
          <motion.div variants={itemVariants} className="flex space-x-4 pt-6">
            {[
              { name: 'GitHub', url: personalInfo.github, icon: <GithubIcon className="w-5 h-5" /> },
              { name: 'LinkedIn', url: personalInfo.linkedin, icon: <LinkedinIcon className="w-5 h-5" /> },
              { name: 'Codeforces', url: personalInfo.codeforces, icon: <Code className="w-5 h-5" /> },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side: Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Subtle radial glows behind the person */}
          <div className="absolute -z-10 w-[350px] h-[350px] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute -z-10 w-[250px] h-[250px] bg-blue-500/5 blur-[90px] rounded-full pointer-events-none" />

          <div className="relative w-[280px] h-[280px] lg:w-[320px] lg:h-[320px] select-none pointer-events-none">
            {/* Animated glowing ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full p-[3px] bg-[conic-gradient(from_0deg,theme(colors.blue.500),theme(colors.purple.500),theme(colors.blue.500))]"
            >
              <div className="w-full h-full rounded-full bg-slate-950 p-[3px]" />
            </motion.div>

            {/* Pulsing glow behind */}
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/30 to-purple-500/30 blur-xl"
            />

            {/* Profile image */}
            <div className="relative w-full h-full rounded-full overflow-hidden p-[3px]">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-950 p-[3px]">
                <Image
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  fill
                  sizes="(max-width: 768px) 280px, 320px"
                  className="object-cover object-top rounded-full"
                  priority
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bouncing scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer z-10"
      >
        <a href="#about" aria-label="Scroll Down">
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-2 block">
            Scroll Down
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-slate-700 flex justify-center p-1.5">
            <span className="w-1.5 h-2 bg-slate-500 rounded-full animate-bounce" />
          </div>
        </a>
      </motion.div>
    </section>
  );
}
