import type { City } from '../content/places';

export function CityList({ cities, variant = 'exposures' }: { cities: City[]; variant?: 'exposures' | 'prisehat' }) {
  return (
    <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
      {cities.map((c) => (
        <li key={c.name} className="border-b border-line py-5 sm:pr-6">
          <p className="font-display text-lg font-semibold text-ink">{c.name}</p>
          {variant === 'exposures' ? (
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`Focus areas in ${c.name}`}>
              {c.exposures.map((e) => (
                <li key={e} className="rounded-full bg-jade-soft px-2.5 py-1 text-xs font-medium text-neelam-deep">
                  {e}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-muted">{c.prisehat}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
