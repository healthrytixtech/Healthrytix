import type { ReactNode } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ');
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('mx-auto w-full max-w-site px-5 sm:px-8', className)}>{children}</div>;
}

type Tone = 'white' | 'paper' | 'navy' | 'ivory' | 'forest';

export function Section({
  children,
  tone = 'white',
  className,
  id,
  labelledBy,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  const toneClass = {
    white: 'bg-white',
    paper: 'bg-paper',
    navy: 'bg-navy-deep text-white',
    ivory: 'bg-ivory',
    forest: 'bg-forest text-white',
  }[tone];
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx(toneClass, 'py-20 sm:py-24', className)}>
      <Container>{children}</Container>
    </section>
  );
}

/** Small sentence-case label naming what a section is about. Use only where it adds information. */
export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx('text-sm font-semibold text-jade', className)}>{children}</p>;
}

export function SectionHead({
  id,
  kicker,
  title,
  children,
  className,
}: {
  id: string;
  kicker?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx('mb-12 max-w-2xl', className)}>
      {kicker && <Kicker className="mb-3">{kicker}</Kicker>}
      <h2 id={id} className="font-display text-3xl font-semibold leading-[1.12] tracking-tightest text-ink sm:text-[2.6rem]">
        {title}
      </h2>
      {children && <div className="mt-5 text-lg leading-relaxed text-muted">{children}</div>}
    </div>
  );
}

type ButtonVariant = 'primary' | 'secondary' | 'onDark' | 'ghostDark';

// Amber carries the primary action (brand decision 15: Amber for heat/action signals).
// Rest state is #1B1B1B on amber (5.41:1, as verified in the brand file). The file's
// amber-hover is too dark for #1B1B1B (3.43:1), so hover pairs it with white (5.02:1);
// both states clear WCAG AA. See docs/superpowers/specs/2026-12-25-five-gem-reskin-design.md
/**
 * The primary action style, exported so hand-rolled buttons (the header CTA, the
 * contact submit) stay in step with ButtonLink instead of redefining it.
 */
export const primaryActionClass = 'bg-amber text-[#1B1B1B] transition-colors hover:bg-amber-hover hover:text-white';

const buttonStyles: Record<ButtonVariant, string> = {
  primary: primaryActionClass,
  secondary: 'border border-neelam bg-white text-neelam-deep hover:bg-neelam-tint',
  onDark: 'bg-amber text-[#1B1B1B] hover:bg-white hover:text-neelam-deep',
  ghostDark: 'border border-white/30 text-white hover:border-white hover:bg-white/10',
};

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      className={cx(
        'inline-flex min-h-12 items-center gap-2 rounded-button px-5 text-[0.95rem] font-semibold transition-colors',
        buttonStyles[variant],
      )}
    >
      {children}
      {external && (
        <>
          <ArrowUpRight aria-hidden className="h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </a>
  );
}

export function TextLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      className="inline-flex items-center gap-1 font-semibold text-neelam-deep underline decoration-jade decoration-2 underline-offset-[6px] transition-colors hover:text-neelam hover:decoration-amber"
    >
      {children}
      {external && (
        <>
          <ArrowUpRight aria-hidden className="h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </a>
  );
}

export function Notice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <aside className={cx('flex gap-3 rounded-card border border-line bg-neelam-tint p-5 text-sm leading-relaxed text-muted', className)}>
      <Info aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-neelam" />
      <div>{children}</div>
    </aside>
  );
}

export type Crumb = { label: string; href: string };

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm">
      <ol className="flex flex-wrap items-center gap-2 text-muted">
        <li>
          <a href="/" className="hover:text-neelam hover:underline">
            Home
          </a>
        </li>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-2">
              <span aria-hidden className="text-line">
                /
              </span>
              {last ? (
                <span aria-current="page" className="text-ink">
                  {c.label}
                </span>
              ) : (
                <a href={c.href} className="hover:text-neelam hover:underline">
                  {c.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PageHero({
  crumbs,
  kicker,
  title,
  lead,
  actions,
  aside,
}: {
  crumbs: Crumb[];
  kicker: string;
  title: ReactNode;
  lead: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-paper">
      <Container className="relative py-16 sm:py-20">
        <Breadcrumbs crumbs={crumbs} />
        <div className={cx('grid items-end gap-12', !!aside && 'lg:grid-cols-[minmax(0,1fr)_340px]')}>
          <div className="max-w-3xl">
            <Kicker className="mb-4">{kicker}</Kicker>
            <h1 className="font-display text-[2.5rem] font-semibold leading-[1.06] tracking-tightest text-ink sm:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted sm:text-xl">{lead}</p>
            {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {aside}
        </div>
      </Container>
    </header>
  );
}

export function CtaBand({ title, body, href, label }: { title: string; body: string; href: string; label: string }) {
  return (
    <Section tone="paper" labelledBy="cta-title">
      <div className="grid gap-8 border-t-4 border-amber pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="font-display text-3xl font-semibold tracking-tightest text-ink sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{body}</p>
        </div>
        <div>
          <ButtonLink href={href}>{label}</ButtonLink>
        </div>
      </div>
    </Section>
  );
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cx('space-y-3', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-jade" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
