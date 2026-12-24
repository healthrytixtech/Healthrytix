import type { ReactNode } from 'react';
import { BadgeCheck, Check, CircleDashed, FileSearch, House, Megaphone, Plus, Recycle, ShieldCheck, Wheat } from 'lucide-react';
import {
  categories,
  cityContexts,
  comparison,
  evidenceLevels,
  faqs,
  journey,
  partnerTracks,
  passportDimensions,
  passportFacts,
  passportShows,
  proofPoints,
  references,
  restrictedClaims,
  methodSteps,
  type CategoryIcon,
} from '../content/businix';
import { company, external } from '../content/site';
import { ButtonLink, Breadcrumbs, CheckList, Container, Kicker, Section, SectionHead, TextLink, cx } from '../components/ui';

const categoryIcons: Record<CategoryIcon, typeof House> = {
  safety: ShieldCheck,
  nutrition: Wheat,
  circular: Recycle,
  home: House,
};

const levelStyle: Record<string, { badge: string; icon: typeof House }> = {
  A: { badge: 'bg-forest text-citrus', icon: BadgeCheck },
  B: { badge: 'bg-leaf-dark text-white', icon: FileSearch },
  C: { badge: 'bg-[#8A6A12] text-white', icon: Megaphone },
  D: { badge: 'bg-white text-muted ring-1 ring-inset ring-[#B9C6C3]', icon: CircleDashed },
};

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="font-semibold text-forest underline decoration-leaf underline-offset-4 hover:text-navy">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function HeroCard() {
  return (
    <figure className="relative isolate mx-auto w-full max-w-md" aria-label="Example of the Grocify purchase journey">
      <div className="relative">
      <div aria-hidden className="absolute -inset-3 -z-10 rotate-2 rounded-[28px] bg-citrus/40" />
      <div className="overflow-hidden rounded-3xl bg-forest text-white shadow-[0_30px_70px_-30px_rgba(23,61,45,0.6)]">
        <div className="flex items-center justify-between px-7 pt-7">
          <p className="font-display text-sm font-semibold text-citrus">Grocify</p>
          <p className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">Eco-Businix marketplace V1</p>
        </div>
        <div className="px-7 pb-8 pt-10">
          <p className="font-display text-4xl font-semibold leading-[1.05] tracking-tightest">Choose with evidence.</p>
          <p className="mt-3 text-white/70">A smarter purchase journey, for product, people and planet.</p>
        </div>
        <ol className="space-y-px bg-white/10">
          {journey.map((step, i) => (
            <li key={step} className="flex items-center gap-4 bg-forest px-7 py-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-citrus font-display text-sm font-semibold text-forest">
                {i + 1}
              </span>
              <span className="font-medium">{step}</span>
            </li>
          ))}
        </ol>
      </div>
      </div>
      <figcaption className="mt-7 text-center text-sm text-muted">India-first product discovery</figcaption>
    </figure>
  );
}

function PassportCard() {
  return (
    <figure className="overflow-hidden rounded-3xl border border-forest/15 bg-white shadow-[0_24px_60px_-30px_rgba(23,61,45,0.45)]">
      <div className="bg-forest px-6 py-5 text-white sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-citrus">Grocify Eco-Passport</p>
          <p className="rounded-full border border-citrus/50 px-3 py-1 text-xs font-medium text-citrus">Assessment pending</p>
        </div>
        <p className="mt-4 font-display text-2xl font-semibold tracking-tight">Reusable household product</p>
        <p className="mt-1 text-sm text-white/70">Example template, not a scored product</p>
      </div>

      <div className="px-6 py-6 sm:px-8">
        <div className="rounded-2xl bg-ivory p-5">
          <p className="text-sm font-semibold text-forest">Product carbon footprint</p>
          <p className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-2xl font-semibold text-ink">Not yet quantified</span>
            <span className="text-sm text-muted">kg CO₂e</span>
          </p>
          <p className="mt-1 text-sm text-[#4A5A50]">An unreported footprint is not zero.</p>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
          {passportFacts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-semibold text-[#4A5A50]">{f.label}</dt>
              <dd className="mt-0.5 text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 border-t border-line pt-5 text-xs font-semibold text-[#4A5A50]">Assessment dimensions</p>
        <ul className="mt-3 divide-y divide-line">
          {passportDimensions.map((d) => (
            <li key={d} className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <span className="text-ink">{d}</span>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#55696E]">
                <CircleDashed aria-hidden className="h-3.5 w-3.5" />
                Not assessed
              </span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="border-t border-line bg-paper px-6 py-4 text-xs leading-relaxed text-[#4A5A50] sm:px-8">
        Illustrative interface only. No product-specific carbon saving or sustainability score is claimed.
      </figcaption>
    </figure>
  );
}

export default function Businix() {
  return (
    <>
      {/* Hero */}
      <header className="overflow-hidden border-b border-line bg-ivory">
        <Container className="py-16 sm:py-20">
          <Breadcrumbs
            crumbs={[
              { label: 'ECO World', href: '/eco-world/' },
              { label: 'Eco-Businix', href: '/eco-world/businix/' },
            ]}
          />
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div>
              <Kicker className="mb-4">Eco-Businix, conscious commerce</Kicker>
              <h1 className="font-display text-[2.6rem] font-semibold leading-[1.03] tracking-tightest text-forest sm:text-[4.1rem]">
                Better choices. Clearer evidence. Lighter footprints.
              </h1>
              <p className="mt-7 max-w-prose text-xl leading-relaxed text-teal">
                An Indian eco-marketplace that helps people discover responsible everyday products, understand what each
                product replaces, and see the evidence behind its environmental claims.
              </p>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
                From eco-safety and regional nutrition to reusable goods and circular living, Eco-Businix makes conscious
                purchasing more transparent, practical and relevant to everyday Indian life.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#marketplace"
                  className="inline-flex min-h-12 items-center rounded-lg bg-forest px-5 font-semibold text-white transition-colors hover:bg-ink"
                >
                  Explore the marketplace
                </a>
                <a
                  href="#eco-passport"
                  className="inline-flex min-h-12 items-center rounded-lg border border-forest/25 bg-white px-5 font-semibold text-forest transition-colors hover:border-forest"
                >
                  See the Eco-Passport
                </a>
              </div>
            </div>
            <HeroCard />
          </div>
        </Container>
        <div className="border-t border-forest/10 bg-white/60">
          <Container>
            <ul className="grid gap-x-8 gap-y-3 py-6 sm:grid-cols-2 lg:grid-cols-4">
              {proofPoints.map((p) => (
                <li key={p} className="flex items-center gap-2.5 font-medium text-forest">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-citrus">
                    <Check aria-hidden className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </header>

      {/* Marketplace */}
      <Section id="marketplace" labelledBy="marketplace-title">
        <SectionHead id="marketplace-title" kicker="The Eco-Businix marketplace" title="One discovery space. Four everyday choice categories.">
          Grocify is the V1 marketplace being developed within Eco-Businix. It starts curated and partner-led: sellers and
          products are reviewed before they are approved for the live catalogue.
        </SectionHead>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const Icon = categoryIcons[c.icon];
            return (
              <li key={c.title} className="flex flex-col rounded-2xl border border-line p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-soft text-forest">
                  <Icon aria-hidden className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <p className="mt-6 text-sm font-semibold text-leaf-dark">{c.group}</p>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-ink">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{c.body}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex flex-col gap-5 rounded-2xl bg-forest p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-xl font-semibold">
              <span className="text-citrus">Grocify V1</span> is ready to preview
            </p>
            <p className="mt-1 text-white/75">
              Browse the V1 storefront preview: 16 prototype listings, each with its own Eco-Passport. Purchases are not open yet.
            </p>
          </div>
          <a
            href="/eco-world/businix/grocify/"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-lg bg-citrus px-5 font-semibold text-forest transition-colors hover:bg-white"
          >
            Preview Grocify V1
          </a>
        </div>
      </Section>

      {/* Eco-Passport */}
      <Section id="eco-passport" tone="paper" labelledBy="passport-title">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHead id="passport-title" kicker="The evidence layer" title="Every product deserves an Eco-Passport." className="mb-8">
              Eco-Businix makes the evidence behind each environmental claim visible. A material label or a brand promise is
              not the same as an independently verified carbon footprint.
            </SectionHead>
            <h3 className="font-display text-xl font-semibold text-ink">What you’ll see for each product</h3>
            <p className="mt-2 max-w-prose leading-relaxed text-muted">
              Every Grocify product card carries a compact sustainability summary, with the full Eco-Passport one tap away.
            </p>
            <CheckList items={passportShows} className="mt-6 text-ink" />
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <TextLink href="/eco-world/businix/eco-passport/">Read the full Eco-Passport method</TextLink>
              <TextLink href="#carbon-method">How carbon comparisons work</TextLink>
            </div>
          </div>
          <PassportCard />
        </div>
      </Section>

      {/* Carbon method */}
      <Section id="carbon-method" labelledBy="method-title">
        <SectionHead id="method-title" kicker="Carbon footprint review" title="Compare the function, not just the material.">
          A fair comparison asks how much climate impact comes with delivering the same service. “Bamboo”, “natural”,
          “reusable” or “compostable” doesn’t automatically mean lower carbon.
        </SectionHead>
        <ol className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {methodSteps.map((m, i) => (
            <li key={m.title} className="border-t-2 border-forest pt-5">
              <span className="font-display text-sm font-semibold text-leaf-dark">Step {i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink">{m.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{m.body}</p>
            </li>
          ))}
        </ol>

        <figure className="mt-16 rounded-3xl bg-ivory p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-leaf-dark">Example comparison framework</p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-forest">{comparison.title}</h3>
            </div>
            <p className="text-sm text-[#4A5A50]">No footprint figures supplied</p>
          </div>
          <div className="mt-8 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            {[comparison.a, comparison.b].map((opt, i) => (
              <div key={opt.name} className={cx('rounded-2xl bg-white p-6', i === 1 && 'md:order-3')}>
                <p className="text-xs font-semibold text-[#4A5A50]">Option {i === 0 ? 'A' : 'B'}</p>
                <p className="mt-1 font-display text-xl font-semibold text-ink">{opt.name}</p>
                <ul className="mt-4 space-y-2 text-[0.95rem] text-muted">
                  {opt.factors.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Plus aria-hidden className="mt-1 h-3.5 w-3.5 shrink-0 text-leaf-dark" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex items-center justify-center md:order-2" aria-hidden>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest font-display text-sm font-semibold text-citrus">
                vs
              </span>
            </div>
          </div>
          <figcaption className="mt-6 rounded-2xl border border-forest/15 bg-white p-6">
            <p className="font-display font-semibold text-forest">What makes the comparison valid?</p>
            <p className="mt-2 leading-relaxed text-muted">{comparison.validity}</p>
          </figcaption>
        </figure>

        <p className="mt-8 max-w-4xl text-sm leading-relaxed text-muted">
          Method references: ISO 14040/14044 life-cycle assessment principles;{' '}
          <ExtLink href={references.iso14067}>ISO 14067 product carbon-footprint quantification</ExtLink>; and the{' '}
          <ExtLink href={references.ghgProduct}>GHG Protocol Product Life Cycle Accounting and Reporting Standard</ExtLink>. A
          product carbon footprint measures climate-change impact only; it is not a complete measure of every environmental
          or social impact. See the{' '}
          <a href="/eco-world/businix/eco-passport/#carbon" className="font-semibold text-forest underline decoration-leaf underline-offset-4 hover:text-navy">
            functional units, evidence hierarchy and comparator rules
          </a>
          .
        </p>
      </Section>

      {/* Evidence levels */}
      <Section tone="paper" labelledBy="evidence-title">
        <SectionHead id="evidence-title" kicker="Trust and claim governance" title="Evidence status you can see.">
          Every product claim is scoped to the product, material, manufacturing process, packaging, use or disposal stage it
          actually describes.
        </SectionHead>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {evidenceLevels.map((e) => {
            const s = levelStyle[e.level];
            const Icon = s.icon;
            return (
              <li key={e.level} className="flex flex-col rounded-2xl bg-white p-7 shadow-[0_1px_0_#DDE7E5]">
                <div className="flex items-center justify-between">
                  <span className={cx('inline-flex h-11 min-w-11 items-center justify-center rounded-xl px-3 font-display font-semibold', s.badge)}>
                    <span className="sr-only">Level </span>
                    {e.level}
                  </span>
                  <Icon aria-hidden className="h-6 w-6 text-forest/60" strokeWidth={1.75} />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">{e.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{e.body}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-10 rounded-2xl border-l-4 border-forest bg-white p-7 sm:p-8">
          <p className="font-display text-lg font-semibold text-forest">Our rule</p>
          <p className="mt-2 max-w-prose leading-relaxed text-muted">
            None of these claims is promoted as verified unless its exact scope and supporting evidence have been reviewed:
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {restrictedClaims.map((c) => (
              <li key={c} className="rounded-full bg-forest-soft px-3 py-1.5 text-sm font-medium text-forest">
                “{c}”
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted">
            See the <ExtLink href={references.ccpaGreenwashing}>CCPA Guidelines for Prevention and Regulation of Greenwashing, 2024</ExtLink>.
          </p>
        </div>
      </Section>

      {/* Cities */}
      <Section labelledBy="cities-title">
        <SectionHead id="cities-title" kicker="Designed for Indian consumers" title="Relevant products. Local context. Clear guidance.">
          Eco-Businix curates by everyday need and geography, without making assumptions about anyone’s health.
        </SectionHead>
        <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {cityContexts.map((c) => (
            <li key={c.name} className="border-b border-line py-5 sm:pr-6">
              <p className="font-display text-lg font-semibold text-ink">{c.name}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`Curation focus in ${c.name}`}>
                {c.needs.map((n) => (
                  <li key={n} className="rounded-full bg-ivory px-2.5 py-1 text-xs font-medium text-forest ring-1 ring-inset ring-forest/10">
                    {n}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          These are initial curation contexts. Not every product or delivery service is available in every city yet.
        </p>
      </Section>

      {/* Connected */}
      <Section tone="paper" labelledBy="connected-title">
        <SectionHead id="connected-title" kicker="Connected to Healthrytix" title="Commerce is one part of a wider eco-lifestyle system.">
          Eco-Businix connects responsible purchasing with environmental intelligence, innovation and preventive lifestyle
          engagement, without exposing personal health data to sellers.
        </SectionHead>
        <ul className="grid gap-5 md:grid-cols-3">
          <li className="flex flex-col rounded-2xl bg-navy-deep p-7 text-white">
            <p className="text-sm font-semibold text-leaf">Environmental context</p>
            <h3 className="mt-2 font-display text-xl font-semibold">PriSEHAT</h3>
            <p className="mt-2 flex-1 leading-relaxed text-white/75">
              Climate-aware preventive health intelligence can inform educational collections and seasonal guidance. Personal
              health profiles are not shared with merchants by default.
            </p>
            <a href={external.prisehat} target="_blank" rel="noopener" className="mt-5 font-semibold text-leaf underline underline-offset-4 hover:text-white">
              Explore PriSEHAT<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li className="flex flex-col rounded-2xl border border-line bg-white p-7">
            <p className="text-sm font-semibold text-leaf-dark">Citizen participation</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-ink">PriSEHAT Pulse</h3>
            <p className="mt-2 flex-1 leading-relaxed text-muted">
              Environmental and civic information helps communities understand local conditions and act responsibly.
            </p>
            <div className="mt-5">
              <TextLink href="/pulse/">Explore Pulse</TextLink>
            </div>
          </li>
          <li className="flex flex-col rounded-2xl border border-line bg-white p-7">
            <p className="text-sm font-semibold text-leaf-dark">Connected ECO World pillars</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-ink">Wellnix and Innovix</h3>
            <p className="mt-2 flex-1 leading-relaxed text-muted">
              Eco-Wellnix encourages responsible use and reuse; Eco-Innovix connects promising Indian product makers with a
              structured validation pathway.
            </p>
            <div className="mt-5">
              <TextLink href="/eco-world/">Explore ECO World</TextLink>
            </div>
          </li>
        </ul>
      </Section>

      {/* Partners */}
      <Section tone="forest" labelledBy="partners-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-citrus">For Indian brands, makers and partners</p>
            <h2 id="partners-title" className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tightest sm:text-[2.6rem]">
              Build a better product journey with us.
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-white/80">
              We are developing a curated marketplace and product-evidence process for Indian brands working across
              eco-safety, nutrition, circular materials and responsible everyday living.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {partnerTracks.map((t) => (
                <li key={t} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <a
              href="/contact/"
              className="inline-flex min-h-12 items-center rounded-lg bg-citrus px-6 font-semibold text-forest transition-colors hover:bg-white"
            >
              Partner with Eco-Businix
            </a>
            <p className="text-white/75">
              Or email{' '}
              <a href={`mailto:${company.email}`} className="font-semibold text-white underline underline-offset-4">
                {company.email}
              </a>
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <SectionHead id="faq-title" kicker="Frequently asked questions" title="How Eco-Businix judges a better choice." className="mb-0" />
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus aria-hidden className="mt-1 h-5 w-5 shrink-0 text-leaf-dark transition-transform group-open:rotate-45" />
                </summary>
                <p className="max-w-prose pb-6 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
