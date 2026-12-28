import type { Metadata } from 'next';
import { Hind_Siliguri } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { resumeUrl } from '@/lib/assets';
import { hero, person, siteUrl } from '@/lib/data';

const hind = Hind_Siliguri({
  variable: '--font-hind',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const title = `${person.name}, ${person.role}`;
const description = hero.intro;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: person.name }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title,
    description,
    siteName: person.name,
  },
  twitter: { card: 'summary', title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={hind.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <Navbar resumeUrl={resumeUrl} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
