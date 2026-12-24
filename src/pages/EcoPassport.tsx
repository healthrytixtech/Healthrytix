import type { ReactNode } from 'react';
import {
  carbonHierarchy,
  comparatorRules,
  coreRules,
  functionalUnits,
  matrix,
  passportSections,
  regulatoryNotes,
  workflow,
} from '../content/ecoPassport';
import { evidenceLevels, references } from '../content/businix';
import { Breadcrumbs, CheckList, Container, Kicker, Section, SectionHead, TextLink, cx } from '../components/ui';

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="font-semibold text-forest underline decoration-leaf underline-offset-4 hover:text-navy">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const levelBadge: Record<string, string> = {
  A: 'bg-forest text-citrus',
  B: 'bg-leaf-dark text-white',
  C: 'bg-[#FBEFD0] text-[#6B520C] ring-1 ring-inset ring-[#E6CB7E]',
  D: 'bg-white text-muted ring-1 ring-inset ring-[#B9C6C3]',
};

export default function EcoPassport() {
  return (
    <>
      {/* Hero */}
      <header className="border-b border-line bg-ivory">
        <Container className="py-16 sm:py-20">
          <Breadcrumbs
            crumbs={[
              { label: 'ECO World', href: '/eco-world/' },
              { label: 'Eco-Businix', href: '/eco-world/businix/' },
              { label: 'Eco-Passport method', href: '/eco-world/businix/eco-passport/' },
            ]}
          />
          <div className="max-w-3xl">
            <Kicker className="mb-4">Eco-Passport and carbon matrix, version 1.0</Kicker>
            <h1 className="font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tightest text-forest sm:text-[3.8rem]">
              What is known, what is claimed, and what is still unknown.
            </h1>
            <p className="mt-7 max-w-prose text-xl leading-relaxed text-teal">
              The Eco-Passport is the product-level sustainability record behind every Grocify listing. It does not produce a
              single green score that hides trade-offs. It shows the evidence, its scope and its gaps.
            </p>
          </div>
        </Container>
      </header>

      {/* Core rules */}
      <Section labelledBy="rules-title">
        <SectionHead id="rules-title" kicker="Core rules" title="Six rules every Eco-Passport follows." />
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-3">
          {coreRules.map((r, i) => (
            <li key={r} className="flex gap-4 bg-white p-7">
              <span className="font-display text-2xl font-semibold text-leaf-dark">{i + 1}</span>
              <p className="leading-relaxed text-ink">{r}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Structure */}
      <Section tone="paper" labelledBy="structure-title">
        <SectionHead id="structure-title" kicker="Passport structure" title="Five parts, from identity to evidence.">
          Product cards show a compact summary: the evidence status and the carbon field. The full passport opens from the
          card.
        </SectionHead>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {passportSections.map((s) => (
            <li key={s.letter} className="flex flex-col rounded-2xl bg-white p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest font-display font-semibold text-citrus">
                {s.letter}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">{s.title}</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      {/* Evidence levels */}
      <Section labelledBy="levels-title">
        <SectionHead id="levels-title" kicker="Evidence status" title="Set claim by claim, not product by product.">
          A certificate for organic ingredients does not verify low carbon, recyclable packaging, product safety or
          biodegradability. Each matrix dimension carries its own level.
        </SectionHead>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {evidenceLevels.map((e) => (
            <li key={e.level} className="rounded-2xl border border-line p-7">
              <span className={cx('inline-flex h-11 min-w-11 items-center justify-center rounded-xl px-3 font-display font-semibold', levelBadge[e.level])}>
                <span className="sr-only">Level </span>
                {e.level}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">{e.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{e.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-muted">
          Brand-declared and not-assessed claims are never shown with a prominent green badge; they use neutral or amber
          styling.
        </p>
      </Section>

      {/* Carbon */}
      <Section tone="paper" id="carbon" labelledBy="carbon-title">
        <SectionHead id="carbon-title" kicker="Carbon footprint method" title="A number only when it can be defended.">
          Assessments follow the principles of ISO 14040 and 14044 for life-cycle assessment,{' '}
          <ExtLink href={references.iso14067}>ISO 14067</ExtLink> for product carbon footprints and the{' '}
          <ExtLink href={references.ghgProduct}>GHG Protocol Product Standard</ExtLink>. Following a standard does not make two
          studies comparable on its own: scope, boundary, data and assumptions must still be disclosed.
        </SectionHead>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">Functional unit examples</h3>
            <p className="mt-2 max-w-prose leading-relaxed text-muted">
              Compare the service a product delivers, not “per piece” when useful lives differ. Each unit must be adapted and
              justified for the product.
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl bg-white">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Example functional units by product type</caption>
                <thead>
                  <tr className="border-b border-line text-xs text-[#4A5A50]">
                    <th scope="col" className="px-5 py-3 font-semibold">Product type</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Example functional unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {functionalUnits.map((f) => (
                    <tr key={f.type}>
                      <th scope="row" className="whitespace-nowrap px-5 py-3 font-semibold text-ink">
                        {f.type}
                      </th>
                      <td className="px-5 py-3 text-muted">{f.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-10 font-display text-xl font-semibold text-ink">Lifecycle boundary</h3>
            <p className="mt-2 max-w-prose leading-relaxed text-muted">
              The default is cradle-to-grave: raw materials, processing, manufacturing, packaging, transport, use and
              maintenance, and end of life. Where only cradle-to-gate is feasible, it is labelled prominently, exclusions are
              explained, and it is never compared with a cradle-to-grave result as if they were equivalent.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-ink">Where a carbon number can come from</h3>
            <ol className="mt-5 space-y-3">
              {carbonHierarchy.map((h, i) => (
                <li key={h.title} className={cx('flex gap-4 rounded-2xl p-5', i === 3 ? 'border border-dashed border-[#B9C6C3] bg-transparent' : 'bg-white')}>
                  <span className="font-display text-xl font-semibold text-leaf-dark">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-ink">{h.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{h.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              No carbon saving is calculated from a material label alone, and no “carbon neutral” statement appears without a
              defensible boundary, emissions accounting and substantiated reduction or removal claims.
            </p>
          </div>
        </div>

        <div className="mt-14 rounded-3xl bg-forest p-7 text-white sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div>
              <p className="text-sm font-semibold text-citrus">Comparator requirements</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">A fair comparison with the conventional alternative.</h3>
              <p className="mt-3 leading-relaxed text-white/75">
                If these conditions are not met, the passport shows a qualitative comparison only, labelled “Not comparable”.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {comparatorRules.map((r) => (
                <li key={r} className="rounded-xl bg-white/10 px-4 py-3 leading-relaxed">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Matrix */}
      <Section id="matrix" labelledBy="matrix-title">
        <SectionHead id="matrix-title" kicker="Sustainability matrix" title="Nine dimensions, and what not to infer.">
          The dimensions are shown side by side with their trade-offs. They are not combined into one score until a weighting
          method is transparently defined and independently reviewed.
        </SectionHead>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <caption className="sr-only">Evidence requested for each sustainability dimension, and inferences that are not made</caption>
            <thead className="bg-paper">
              <tr className="text-xs text-[#4A5A50]">
                <th scope="col" className="px-5 py-3 font-semibold">Dimension</th>
                <th scope="col" className="px-5 py-3 font-semibold">Evidence we request</th>
                <th scope="col" className="px-5 py-3 font-semibold">We do not infer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {matrix.map((m) => (
                <tr key={m.dimension} className="align-top">
                  <th scope="row" className="px-5 py-4 font-display font-semibold text-ink">
                    {m.dimension}
                  </th>
                  <td className="px-5 py-4 leading-relaxed text-muted">{m.request}</td>
                  <td className="px-5 py-4 leading-relaxed text-ink">{m.dontInfer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Workflow */}
      <Section tone="paper" labelledBy="workflow-title">
        <SectionHead id="workflow-title" kicker="Approval workflow" title="From seller submission to published passport." />
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((w, i) => (
            <li key={w.title} className="border-t-2 border-forest pt-5">
              <span className="font-display text-sm font-semibold text-leaf-dark">Step {i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-ink">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{w.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 rounded-2xl border-l-4 border-forest bg-white p-7 sm:p-8">
          <p className="font-display text-lg font-semibold text-forest">Launch default</p>
          <p className="mt-2 max-w-prose leading-relaxed text-muted">
            No verified eco-credential, no quantified carbon number and no comparative carbon-saving claim is shown until the
            appropriate product-level evidence has been reviewed.
          </p>
        </div>
      </Section>

      {/* Regulation */}
      <Section labelledBy="india-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <SectionHead id="india-title" kicker="Indian claims guardrails" title="Claims that are clear, qualified and supported." className="mb-0">
            Every product and every claim is reviewed against the Indian requirements that apply to it.
          </SectionHead>
          <div>
            <CheckList items={regulatoryNotes} className="text-ink" />
            <p className="mt-6 text-sm text-muted">
              Read the <ExtLink href={references.ccpaGreenwashing}>CCPA Greenwashing Guidelines, 2024</ExtLink>.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section tone="ivory" labelledBy="passport-cta-title">
        <div className="grid gap-8 border-t-4 border-forest pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="max-w-2xl">
            <h2 id="passport-cta-title" className="font-display text-3xl font-semibold tracking-tightest text-ink sm:text-4xl">
              See the passport on real listings.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Every product in the Grocify V1 preview opens its own Eco-Passport, starting from “Not yet assessed”.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 md:flex-col md:items-end">
            <a
              href="/eco-world/businix/grocify/"
              className="inline-flex min-h-12 items-center rounded-lg bg-forest px-5 font-semibold text-white transition-colors hover:bg-ink"
            >
              Open the Grocify preview
            </a>
            <TextLink href="/eco-world/businix/">Back to Eco-Businix</TextLink>
          </div>
        </div>
      </Section>
    </>
  );
}
