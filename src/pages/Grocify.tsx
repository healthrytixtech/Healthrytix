import { Check, Plus, X } from 'lucide-react';
import Catalogue from '../components/grocify/Catalogue';
import {
  commerceAssumptions,
  formatRupees,
  grocifyCategories,
  grocifyFaqs,
  inV1,
  nextSteps,
  notYet,
  products,
} from '../content/grocify';
import { company } from '../content/site';
import { Breadcrumbs, Container, Kicker, Section, SectionHead, TextLink } from '../components/ui';

function GlanceCard() {
  const stats = [
    { value: String(products.length), label: 'prototype listings' },
    { value: String(grocifyCategories.length), label: 'everyday categories' },
    { value: '0', label: 'claims verified so far' },
  ];
  return (
    <aside aria-label="Grocify V1 at a glance" className="relative isolate w-full max-w-sm lg:justify-self-end">
      <div aria-hidden className="absolute -inset-3 -z-10 -rotate-2 rounded-[28px] bg-citrus/40" />
      <div className="overflow-hidden rounded-3xl bg-forest text-white shadow-[0_30px_70px_-30px_rgba(23,61,45,0.6)]">
        <div className="flex items-center justify-between px-6 pt-6">
          <p className="font-display text-sm font-semibold text-citrus">Grocify V1</p>
          <p className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">Storefront preview</p>
        </div>
        <dl className="mt-6 space-y-px bg-white/10">
          {stats.map((s) => (
            <div key={s.label} className="flex items-baseline gap-4 bg-forest px-6 py-4">
              <dt className="sr-only">{s.label}</dt>
              <dd className="flex items-baseline gap-3">
                <span className="w-10 font-display text-3xl font-semibold text-citrus">{s.value}</span>
                <span className="text-white/80">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="px-6 py-5 text-sm leading-relaxed text-white/75">
          Every listing starts at “Not yet assessed”. Evidence moves it up, never marketing.
        </p>
      </div>
    </aside>
  );
}

export default function Grocify() {
  const assumptions = [
    {
      value: `Up to ${formatRupees(commerceAssumptions.priceCeiling)}`,
      title: 'Catalogue price ceiling',
      body: 'V1 is curated around accessible everyday goods. This is a merchandising choice under review, not a market-wide price guarantee.',
    },
    {
      value: `${formatRupees(commerceAssumptions.freeDeliveryThreshold)}+`,
      title: 'Indicative free-delivery threshold',
      body: 'Orders at or above this value would have no delivery fee, subject to PIN-code coverage.',
    },
    {
      value: formatRupees(commerceAssumptions.deliveryFee),
      title: 'Indicative delivery fee',
      body: `Below ${formatRupees(commerceAssumptions.freeDeliveryThreshold)}. Final charges and taxes will be shown before payment once checkout exists.`,
    },
  ];

  return (
    <>
      {/* Hero */}
      <header className="overflow-hidden border-b border-line bg-ivory">
        <Container className="py-16 sm:py-20">
          <Breadcrumbs
            crumbs={[
              { label: 'ECO World', href: '/eco-world/' },
              { label: 'Eco-Businix', href: '/eco-world/businix/' },
              { label: 'Grocify', href: '/eco-world/businix/grocify/' },
            ]}
          />
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div>
              <Kicker className="mb-4">Grocify, the Eco-Businix storefront</Kicker>
              <h1 className="font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tightest text-forest sm:text-[3.8rem]">
                Everyday products, with the evidence in view.
              </h1>
              <p className="mt-7 max-w-prose text-xl leading-relaxed text-teal">
                Grocify is the curated Indian storefront being built within Eco-Businix. Each product carries an Eco-Passport
                that separates what a brand claims from what has been checked.
              </p>
              <p className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-forest ring-1 ring-forest/15">
                <span aria-hidden className="h-2 w-2 rounded-full bg-[#C9A227]" />
                Preview only. Purchases are not open yet.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#catalogue"
                  className="inline-flex min-h-12 items-center rounded-lg bg-forest px-5 font-semibold text-white transition-colors hover:bg-ink"
                >
                  Browse the catalogue
                </a>
                <a
                  href="/eco-world/businix/eco-passport/"
                  className="inline-flex min-h-12 items-center rounded-lg border border-forest/25 bg-white px-5 font-semibold text-forest transition-colors hover:border-forest"
                >
                  How evidence is reviewed
                </a>
              </div>
            </div>
            <GlanceCard />
          </div>
        </Container>
      </header>

      {/* Catalogue */}
      <Section id="catalogue" labelledBy="catalogue-title" className="scroll-mt-20">
        <SectionHead id="catalogue-title" kicker="V1 catalogue preview" title="Sixteen everyday products, four categories." className="mb-10">
          These are prototype listings. Names, prices and attributes come from supplier-style seed data and still need seller
          and SKU verification, so every attribute is shown as a brand claim.
        </SectionHead>
        <Catalogue />
      </Section>

      {/* Scope */}
      <Section tone="paper" labelledBy="scope-title">
        <SectionHead id="scope-title" kicker="What this preview is" title="A storefront foundation, not a live shop.">
          V1 proves the discovery experience and the evidence model. The transaction layer comes after the product data is
          trustworthy.
        </SectionHead>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-7 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-ink">In the V1 preview</h3>
            <ul className="mt-5 space-y-3">
              {inV1.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-citrus text-forest">
                    <Check aria-hidden className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-white p-7 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-ink">Not yet in place</h3>
            <ul className="mt-5 space-y-3">
              {notYet.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-muted">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper text-muted ring-1 ring-inset ring-line">
                    <X aria-hidden className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Commercial assumptions */}
      <Section labelledBy="rules-title">
        <SectionHead id="rules-title" kicker="Prototype commercial rules" title="Simple, affordable, and still under review.">
          The V1 storefront is designed around three commercial rules. They are prototype assumptions that need commercial
          approval and server-side enforcement before anyone can rely on them.
        </SectionHead>
        <ul className="grid gap-5 md:grid-cols-3">
          {assumptions.map((a) => (
            <li key={a.title} className="rounded-2xl bg-ivory p-7">
              <p className="font-display text-3xl font-semibold tracking-tight text-forest">{a.value}</p>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{a.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Next */}
      <Section tone="paper" labelledBy="next-title">
        <SectionHead id="next-title" kicker="Before purchases open" title="What comes next for Grocify.">
          The next increment is a small, verified pilot rather than a bigger catalogue.
        </SectionHead>
        <ol className="grid gap-x-10 gap-y-10 md:grid-cols-3">
          {nextSteps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-forest pt-5">
              <span className="font-display text-sm font-semibold text-leaf-dark">Step {i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 rounded-2xl border-l-4 border-navy bg-white p-7 sm:p-8">
          <p className="font-display text-lg font-semibold text-navy">Your health data stays out of the shop</p>
          <p className="mt-2 max-w-prose leading-relaxed text-muted">
            Grocify may curate collections by city and season. It does not pass PriSEHAT profiles, risk classifications,
            activity history or precise locations to sellers, and it never suggests that a product treats a health issue.
            Seller reporting defaults to aggregate, non-identifiable insights.
          </p>
        </div>
      </Section>

      {/* Brands */}
      <Section tone="forest" labelledBy="brands-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-citrus">For Indian brands and makers</p>
            <h2 id="brands-title" className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tightest sm:text-[2.6rem]">
              Bring a product with evidence behind it.
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-white/80">
              We are inviting brands for the verified pilot. Share your products, SKUs and the documents behind each claim,
              and we will take them through the Eco-Passport review.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <a
              href="/contact/"
              className="inline-flex min-h-12 items-center rounded-lg bg-citrus px-6 font-semibold text-forest transition-colors hover:bg-white"
            >
              Apply for the pilot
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
      <Section labelledBy="grocify-faq-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <SectionHead id="grocify-faq-title" kicker="Frequently asked questions" title="About the Grocify preview." className="mb-6" />
            <TextLink href="/eco-world/businix/">Back to Eco-Businix</TextLink>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {grocifyFaqs.map((f) => (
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
