'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Home, Compass } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-center px-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-md space-y-6"
      >
        {/* Animated Icon */}
        <div className="flex justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="p-5 rounded-full bg-white/5 border border-white/10 text-blue-400"
          >
            <Compass className="w-16 h-16" />
          </motion.div>
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <h1 className="text-8xl font-black bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="text-2xl font-bold text-white">Lost in Cyberspace</h2>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">
          The page you are looking for does not exist, or has been moved to another quadrant of the web.
        </p>

        {/* Action button */}
        <div className="pt-4">
          <Button variant="primary" size="md" href="/" icon={<Home className="w-4 h-4" />}>
            Back to Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
