import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/effects/ScrollProgress';
import CustomCursor from '@/components/effects/CustomCursor';
import BackToTop from '@/components/effects/BackToTop';
import ParticleBackground from '@/components/effects/ParticleBackground';
import { personalInfo, siteUrl } from '@/lib/data';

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

const title = `${personalInfo.name} | ${personalInfo.role}`;
const description = `${personalInfo.role} at ${personalInfo.company}. ${personalInfo.shortBio}`;

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'Shazzad Hemal',
    'Shazzadujaman Hemal',
    'Junior Software Engineer',
    'Backend Developer',
    'Python Developer',
    'FastAPI',
    'Next.js',
    'NoruvaLabs',
    'Competitive Programming',
    'Bangladesh Developer',
  ],
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title,
    description,
    siteName: personalInfo.name,
  },
  twitter: {
    card: 'summary',
    title,
    description,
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
      </body>
    </html>
  );
}
