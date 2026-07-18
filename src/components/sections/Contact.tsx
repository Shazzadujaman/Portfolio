'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Mail, Phone, MapPin, Send, FileText } from 'lucide-react';
import { LinkedinIcon } from '@/components/ui/Icons';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function Contact() {
  const { ref, isInView } = useScrollAnimation();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSending(false);
    setSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSuccess(false), 5000);
  };

  const contactDetails = [
    {
      title: 'Email Me Directly',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: <Mail className="w-5 h-5 text-blue-400" />,
    },
    {
      title: 'Connect on LinkedIn',
      value: 'Shazzadujaman Hemal',
      href: personalInfo.linkedin,
      icon: <LinkedinIcon className="w-5 h-5 text-purple-400" />,
    },
    {
      title: 'Call My Number',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      icon: <Phone className="w-5 h-5 text-yellow-400" />,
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
          title="Let&apos;s Build Something Together"
          subtitle="Feel free to drop a message, request my resume, or get in touch for potential collaborations."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-stretch">
          {/* Left Column: Info & Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, type: 'spring' }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Let&apos;s connect!</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Whether you want to discuss software engineering, request AI-driven workflow automation, or chat about competitive programming algorithms — my inbox is always open.
              </p>

              <div className="space-y-4">
                {contactDetails.map((detail, idx) => (
                  <a
                    key={idx}
                    href={detail.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all group"
                  >
                    <div className="flex-shrink-0 p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                      {detail.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-slate-500 uppercase tracking-widest">
                        {detail.title}
                      </h4>
                      <p className="text-sm text-white mt-1 break-all">{detail.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Resume Card download */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <h4 className="font-bold text-white text-base">Looking for my CV?</h4>
                <p className="text-xs text-slate-400 mt-1">Download my resume to view all technical details.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <Button
                  variant="primary"
                  size="md"
                  href="/resume.pdf"
                  download
                  icon={<FileText className="w-4 h-4" />}
                  className="w-full sm:w-auto"
                >
                  Download Resume
                </Button>
                <a
                  href="/resume.pdf"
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

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, type: 'spring', delay: 0.2 }}
            className="lg:col-span-7"
          >
            <Card className="p-6 sm:p-8 h-full" hoverGlow>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="e.g. Shazzad Hemal"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="name@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="How can I help you?"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="Describe your project, timeline, or query..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  isLoading={isSending}
                  icon={<Send className="w-4 h-4" />}
                  className="w-full py-3.5"
                >
                  Send Message
                </Button>

                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center text-emerald-400 text-xs font-medium"
                  >
                    Thank you! Your message was simulated successfully. I will get back to you soon.
                  </motion.div>
                )}
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
