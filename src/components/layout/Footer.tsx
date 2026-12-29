import { ArrowUp } from 'lucide-react';
import { personalInfo } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-4 text-[0.9375rem] text-slate-400">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}
        </p>
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-white">
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
