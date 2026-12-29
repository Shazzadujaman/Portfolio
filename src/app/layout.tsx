import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import PointerLight from '@/components/effects/PointerLight';
import SmoothWheel from '@/components/effects/SmoothWheel';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import { personalInfo, siteUrl } from '@/lib/data';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  display: 'swap',
});

const title = `${personalInfo.name} | ${personalInfo.role}`;
const description = `${personalInfo.role} at ${personalInfo.company}. ${personalInfo.summary}`;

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

export const viewport: Viewport = {
  themeColor: '#020617',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <PointerLight />
        <SmoothWheel />
        <Navbar />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
