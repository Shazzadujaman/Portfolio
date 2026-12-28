import { person } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <p className="mx-auto max-w-page px-5 py-8 text-base text-muted md:px-8">
        {person.name}, {new Date().getFullYear()}
      </p>
    </footer>
  );
}
