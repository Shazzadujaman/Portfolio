import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
      <h1 className="text-4xl font-semibold leading-tight">Page not found</h1>
      <p className="mt-4">There is nothing at this address. Everything is on the home page.</p>
      <Link href="/" className="button button-primary mt-8">
        Go to the home page
      </Link>
    </div>
  );
}
