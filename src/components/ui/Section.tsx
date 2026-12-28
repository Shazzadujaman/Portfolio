export default function Section({
  id,
  title,
  intro,
  stacked = false,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  /** Puts the heading above the content, so the content gets the full width. */
  stacked?: boolean;
  children: React.ReactNode;
}) {
  const columns = stacked ? '' : 'md:grid-cols-[13rem_1fr] md:gap-10';

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-10 first-of-type:border-0 md:py-14">
      <div className={`mx-auto grid max-w-page gap-6 px-5 md:px-8 ${columns}`}>
        <div>
          <h2 id={`${id}-title`} className="text-title font-semibold leading-tight">
            {title}
          </h2>
          {intro && <p className="mt-2 max-w-prose text-muted">{intro}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
