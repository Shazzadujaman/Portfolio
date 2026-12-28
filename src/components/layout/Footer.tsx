import { person } from '@/lib/data';

export default function Footer() {
  return (
    <footer>
      <p className="mx-auto max-w-page px-5 py-6 text-base text-muted md:px-8">
        {person.name}, {new Date().getFullYear()}
      </p>
    </footer>
  );
}
