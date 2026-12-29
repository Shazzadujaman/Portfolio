import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="hero hero-lost">
      <div className="wrap">
        <h1 className="section-title">Page not found</h1>
        <p className="mt-3">This page doesn’t exist, or the link has changed.</p>
        <Link href="/" className="button button-primary mt-7">
          Go to the homepage
        </Link>
      </div>
    </section>
  );
}
