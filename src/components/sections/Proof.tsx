import { proof } from '@/lib/data';

export default function Proof() {
  return (
    <div className="border-t border-line">
      <ul
        aria-label="At a glance"
        className="mx-auto flex max-w-page flex-col divide-y divide-line px-5 py-2 md:flex-row md:divide-x md:divide-y-0 md:px-8 md:py-5"
      >
        {proof.map((item) => (
          <li key={item} className="py-2.5 md:px-3 md:py-0 md:first:pl-0 md:last:pr-0 lg:px-7">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
