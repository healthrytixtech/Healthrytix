import type { ReactElement, ReactNode } from 'react';
import { AlertTriangle, CircleAlert, CircleCheck, CircleMinus, Clock, Info } from 'lucide-react';
import { Container, cx } from '../ui';
import {
  PULSE_DISCLAIMER,
  coverageUpdatedLabel,
  featureStatusLabels,
  layers,
  pulseCities,
  type FeatureStatus,
} from '../../content/pulse';

/**
 * Dark band, in place of `Section tone="navy"`.
 *
 * The `Tone` union lives in the shared design system, which the five-gem reskin owns;
 * this keeps the Pulse pages from depending on a name that may change under them.
 * Body text on this surface is white or white/80. Never jade: jade on neelam-deep is
 * 2.25:1 and fails AA.
 */
export function DarkSection({
  id,
  labelledBy,
  children,
  className,
}: {
  id?: string;
  labelledBy?: string;
  children: ReactNode;
  className?: string;
}): ReactElement {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx('bg-neelam-deep py-20 text-white sm:py-24', className)}>
      <Container>{children}</Container>
    </section>
  );
}

/** The non-negotiable framing. Rendered on every public Pulse route. */
export function MedicalDisclaimer({ className }: { className?: string }): ReactElement {
  return (
    <aside
      className={cx('flex gap-3 rounded-card border border-amber/30 bg-amber-soft p-5 text-sm leading-relaxed text-ink', className)}
    >
      <AlertTriangle aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-amber-hover" />
      <p>
        <strong className="font-semibold">Important:</strong> {PULSE_DISCLAIMER}
      </p>
    </aside>
  );
}

const statusVisual: Record<FeatureStatus, { Icon: typeof CircleCheck; className: string }> = {
  available: { Icon: CircleCheck, className: 'text-jade' },
  limited: { Icon: CircleAlert, className: 'text-amber-hover' },
  'under-verification': { Icon: Clock, className: 'text-neelam' },
  unavailable: { Icon: CircleMinus, className: 'text-mica-earth' },
};

/**
 * A feature status as an icon plus its label in words.
 *
 * Colour is always secondary here: the label is the primary channel, so the status is
 * readable without colour vision and in a screen reader.
 */
export function StatusBadge({ status, className }: { status: FeatureStatus; className?: string }): ReactElement {
  const { Icon, className: tone } = statusVisual[status];
  return (
    <span className={cx('inline-flex items-center gap-2 text-sm font-medium text-ink', className)}>
      <Icon aria-hidden className={cx('h-4 w-4 shrink-0', tone)} strokeWidth={2} />
      {featureStatusLabels[status].label}
    </span>
  );
}

/** Every status value and what it means, so a reader can interpret the matrix. */
export function CoverageLegend({ className }: { className?: string }): ReactElement {
  return (
    <dl className={cx('grid gap-5 sm:grid-cols-2', className)}>
      {(Object.keys(featureStatusLabels) as FeatureStatus[]).map((status) => (
        <div key={status}>
          <dt>
            <StatusBadge status={status} className="font-semibold" />
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-muted">{featureStatusLabels[status].detail}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The city-by-layer availability matrix.
 *
 * A static table rather than a city picker: every combination reads the same until its
 * verification record is signed off, a table makes the staged, independent rollout
 * visible at a glance, and it needs no JavaScript to pre-render or to read aloud.
 */
export function CoverageTable({ className }: { className?: string }): ReactElement {
  return (
    <div className={cx('overflow-x-auto rounded-card border border-line bg-white', className)}>
      <table className="w-full min-w-[42rem] border-collapse text-left">
        <caption className="border-b border-line px-5 py-4 text-left text-sm leading-relaxed text-muted">
          Environmental feature availability for each pilot city. Each of the four layers is configured independently, so a
          feature can be enabled in one city without being enabled in the others.
        </caption>
        <thead>
          <tr className="border-b border-line bg-quartz">
            <th scope="col" className="px-5 py-3 text-sm font-semibold text-ink">
              City
            </th>
            {layers.map((layer) => (
              <th key={layer.id} scope="col" className="px-5 py-3 text-sm font-semibold text-ink">
                <span className="flex items-center gap-2">
                  <span aria-hidden className={cx('h-2.5 w-2.5 shrink-0 rounded-full', layer.dotClass)} />
                  {layer.kicker}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pulseCities.map((city) => (
            <tr key={city.id} className="border-b border-line last:border-0">
              <th scope="row" className="px-5 py-4 font-display text-base font-semibold text-ink">
                {city.name}
              </th>
              {layers.map((layer) => (
                <td key={layer.id} className="px-5 py-4">
                  <StatusBadge status={city.features[layer.id]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="flex items-center justify-between gap-4 border-t border-line px-5 py-3 text-sm text-muted">
        <span>Coverage matrix</span>
        <strong className="font-semibold text-ink">{coverageUpdatedLabel}</strong>
      </p>
    </div>
  );
}

/** A short row of labelled facts. Labels are small and bold; values carry the weight. */
export function FactRow({ items, className }: { items: { label: string; value: string }[]; className?: string }): ReactElement {
  return (
    <dl className={cx('grid gap-6 sm:grid-cols-3', className)}>
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{item.label}</dt>
          <dd className="mt-1 font-display text-xl font-semibold text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Neutral informational panel, matching the shared `Notice` but usable inside forms. */
export function PulseNote({ children, className }: { children: ReactNode; className?: string }): ReactElement {
  return (
    <aside className={cx('flex gap-3 rounded-card border border-line bg-neelam-tint p-5 text-sm leading-relaxed text-muted', className)}>
      <Info aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-neelam" />
      <div>{children}</div>
    </aside>
  );
}
