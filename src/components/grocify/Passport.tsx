import { BadgeCheck, CircleDashed, FileSearch, Megaphone } from 'lucide-react';
import {
  carbonValue,
  comparatorValue,
  defaultDimensions,
  evidenceLabel,
  evidenceLevel,
  type EvidenceStatus,
  type SustainabilityProfile,
} from '../../content/grocify';
import { cx } from '../ui';

/** Neutral or amber for unverified states; green is reserved for reviewed evidence (spec §8). */
const statusStyle: Record<EvidenceStatus, { chip: string; icon: typeof BadgeCheck }> = {
  'independently-verified': { chip: 'bg-forest text-citrus', icon: BadgeCheck },
  documented: { chip: 'bg-leaf-dark text-white', icon: FileSearch },
  'brand-declared': { chip: 'bg-[#FBEFD0] text-[#6B520C] ring-1 ring-inset ring-[#E6CB7E]', icon: Megaphone },
  'not-assessed': { chip: 'bg-white text-muted ring-1 ring-inset ring-[#B9C6C3]', icon: CircleDashed },
};

export function EvidenceChip({ status, className }: { status: EvidenceStatus; className?: string }) {
  const s = statusStyle[status];
  const Icon = s.icon;
  return (
    <span className={cx('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold', s.chip, className)}>
      <Icon aria-hidden className="h-3.5 w-3.5" />
      <span>
        <span className="sr-only">Evidence level {evidenceLevel[status]}: </span>
        {evidenceLabel[status]}
      </span>
    </span>
  );
}

/** Compact Eco-Passport strip for a product card. */
export function PassportStrip({ profile }: { profile?: SustainabilityProfile }) {
  const status = profile?.evidenceStatus ?? 'not-assessed';
  const carbon = carbonValue(profile);
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line text-xs">
      <div className="bg-paper px-3 py-2.5">
        <dt className="text-[#4A5A50]">Eco-Passport</dt>
        <dd className="mt-0.5 font-semibold text-ink">{evidenceLabel[status]}</dd>
      </div>
      <div className="bg-paper px-3 py-2.5">
        <dt className="text-[#4A5A50]">Carbon footprint</dt>
        <dd className="mt-0.5 font-semibold text-ink">{carbon ?? 'Not yet quantified'}</dd>
      </div>
    </dl>
  );
}

/** The full product Eco-Passport: carbon panel, comparator, assessment facts and the nine-dimension matrix. */
export function PassportPanel({ profile, productTitle }: { profile?: SustainabilityProfile; productTitle: string }) {
  const status = profile?.evidenceStatus ?? 'not-assessed';
  const carbon = carbonValue(profile);
  const comparator = comparatorValue(profile);
  const dimensions = profile?.dimensions ?? defaultDimensions;
  const facts = [
    { label: 'Lifecycle boundary', value: profile?.lifecycleBoundary ?? 'Not reported' },
    { label: 'Method or source', value: profile?.method ?? profile?.sourceName ?? 'Not supplied' },
    {
      label: 'Geography and year',
      value: [profile?.geography, profile?.assessmentYear].filter(Boolean).join(', ') || 'Not supplied',
    },
    { label: 'Assessment date', value: profile?.assessedOn ?? 'Not supplied' },
  ];

  return (
    <section aria-label={`Eco-Passport for ${productTitle}`} className="rounded-2xl border border-forest/15 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <div>
          <p className="text-xs font-semibold text-leaf-dark">Grocify Eco-Passport</p>
          <h3 className="font-display text-lg font-semibold text-ink">Product sustainability matrix</h3>
        </div>
        <EvidenceChip status={status} />
      </div>

      <div className="grid gap-3 px-5 pt-5 sm:grid-cols-2 sm:px-6">
        <div className="rounded-xl bg-forest-soft p-4">
          <p className="text-xs font-semibold text-[#4A5A50]">Product carbon footprint</p>
          <p className="mt-1 font-display text-lg font-semibold text-forest">{carbon ?? 'Not yet quantified'}</p>
          <p className="mt-1 text-xs leading-relaxed text-[#4A5A50]">
            {carbon
              ? `Per ${profile!.functionalUnit}. ${profile!.carbonStatus === 'estimated' ? 'Estimated, assumptions disclosed.' : 'Measured, evidence supplied.'}`
              : 'No product-level LCA or verified footprint has been supplied.'}
          </p>
        </div>
        <div className="rounded-xl bg-ivory p-4">
          <p className="text-xs font-semibold text-[#4A5A50]">Like-for-like alternative</p>
          <p className="mt-1 font-display text-lg font-semibold text-ink">{profile?.comparatorName ?? 'Not yet defined'}</p>
          <p className="mt-1 text-xs leading-relaxed text-[#4A5A50]">
            {comparator
              ? `${comparator} per ${profile!.functionalUnit}`
              : 'Needs a matching functional unit and a comparable lifecycle boundary.'}
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 px-5 pt-5 text-sm sm:px-6">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-xs text-[#4A5A50]">{f.label}</dt>
            <dd className="mt-0.5 font-medium text-ink">{f.value}</dd>
          </div>
        ))}
        {profile?.dataQualityNote && (
          <div className="col-span-2">
            <dt className="text-xs text-[#4A5A50]">Data quality and assumptions</dt>
            <dd className="mt-0.5 font-medium text-ink">{profile.dataQualityNote}</dd>
          </div>
        )}
      </dl>

      <div className="px-5 pb-5 pt-6 sm:px-6">
        <p className="text-xs font-semibold text-[#4A5A50]">Sustainability dimensions</p>
        <ul className="mt-2 divide-y divide-line">
          {dimensions.map((d) => (
            <li key={d.key} className="flex items-start justify-between gap-4 py-2 text-sm">
              <span className="min-w-0">
                <span className="text-ink">{d.label}</span>
                {d.note && <span className="mt-0.5 block text-xs text-muted">{d.note}</span>}
              </span>
              <span className="shrink-0 text-xs font-medium text-muted">{evidenceLabel[d.status]}</span>
            </li>
          ))}
        </ul>
        {profile?.sourceUrl && (
          <a
            href={profile.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex text-sm font-semibold text-forest underline underline-offset-4"
          >
            View supporting evidence<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        <p className="mt-4 rounded-lg border-l-4 border-pop bg-[#FDF1EF] px-4 py-3 text-xs leading-relaxed text-ink">
          An unreported footprint is not zero. Carbon comparisons need the same functional unit and comparable lifecycle
          boundaries, with geography, year, assumptions and data quality disclosed. A carbon footprint is not a complete
          measure of every environmental or social impact.
        </p>
      </div>
    </section>
  );
}
