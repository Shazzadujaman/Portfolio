import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import ThemeProvider from '@/providers/ThemeProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/effects/ScrollProgress';
import CustomCursor from '@/components/effects/CustomCursor';
import BackToTop from '@/components/effects/BackToTop';
import ParticleBackground from '@/components/effects/ParticleBackground';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Shazzad Hemal | Software Engineer & AI Automation',
  description: 'Personal portfolio of Shazzadujaman Hemal, a Junior Software Engineer, AI Automation Specialist, and Competitive Programmer from Bangladesh.',
  keywords: [
    'Shazzad Hemal',
    'Shazzadujaman Hemal',
    'Software Engineer',
    'AI Automation',
    'Competitive Programming',
    'Django Developer',
    'Python Developer',
    'Bangladesh Developer',
  ],
  authors: [{ name: 'Shazzadujaman Hemal' }],
  creator: 'Shazzadujaman Hemal',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shazzadhemal.com',
    title: 'Shazzad Hemal | Software Engineer & AI Automation',
    description: 'Personal portfolio of Shazzadujaman Hemal, a Junior Software Engineer, AI Automation Specialist, and Competitive Programmer.',
    siteName: 'Shazzad Hemal Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shazzad Hemal | Software Engineer & AI Automation',
    description: 'Personal portfolio of Shazzadujaman Hemal, a Junior Software Engineer, AI Automation Specialist, and Competitive Programmer.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
      style={{ scrollBehavior: 'smooth' }}
    >
      <body className="relative bg-slate-950 text-slate-100 font-sans min-h-screen selection:bg-blue-500/20 selection:text-blue-400">
        <ThemeProvider>
          {/* Canvas Background Effects */}
          <ParticleBackground />

          {/* Scroll Progress Bar at the top */}
          <ScrollProgress />

          {/* Custom Cursor for Desktop */}
          <CustomCursor />

          {/* Header/Navbar */}
          <Navbar />

          {/* Main Content */}
          <main className="flex-grow">{children}</main>

          {/* Footer */}
          <Footer />

          {/* Back to Top Button */}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
