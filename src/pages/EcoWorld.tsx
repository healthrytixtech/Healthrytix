import { pillars, principles } from '../content/ecoWorld';
import { PillarIcon } from '../components/PillarIcon';
import { ButtonLink, CheckList, CtaBand, PageHero, Section, SectionHead, TextLink } from '../components/ui';

export default function EcoWorld() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'ECO World', href: '/eco-world/' }]}
        kicker="An eco-lifestyle adaptation ecosystem"
        title="Healthrytix ECO World"
        lead="Connecting climate-health intelligence with governance, conscious commerce, innovation and holistic wellbeing, so environmental awareness can become everyday adaptation."
        actions={
          <>
            <ButtonLink href="/prisehat/">Explore PriSEHAT</ButtonLink>
            <ButtonLink href="/contact/" variant="secondary">
              Partner with ECO World
            </ButtonLink>
          </>
        }
      />

      <Section labelledBy="pillars-title">
        <SectionHead id="pillars-title" kicker="Four connected pillars" title="One ecosystem. Four pathways to action.">
          Each pillar has a distinct audience and service proposition while sharing the evidence, community and technology
          foundations of Healthrytix.
        </SectionHead>
        <div className="space-y-6">
          {pillars.map((p) => (
            <article
              key={p.slug}
              aria-labelledby={`pillar-${p.slug}`}
              className="grid gap-8 rounded-2xl border border-line p-8 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
              style={{ borderLeftWidth: 4, borderLeftColor: p.accent }}
            >
              <div>
                <div className="flex items-center gap-3" style={{ color: p.accent }}>
                  <PillarIcon slug={p.slug} className="h-6 w-6" />
                  <span className="text-sm font-semibold">{p.kicker}</span>
                </div>
                <h3 id={`pillar-${p.slug}`} className="mt-4 font-display text-3xl font-semibold tracking-tightest text-ink">
                  {p.name}
                </h3>
                <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">{p.overview}</p>
                <div className="mt-6">
                  <TextLink href={`/eco-world/${p.slug}/`}>Explore {p.name}</TextLink>
                </div>
              </div>
              <div className="lg:border-l lg:border-line lg:pl-10">
                <p className="text-sm font-semibold text-muted">What it includes</p>
                <CheckList items={p.offerings} className="mt-4 text-ink" />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="paper" labelledBy="layer-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
          <SectionHead id="layer-title" kicker="The intelligence layer" title="PriSEHAT connects the ecosystem to personal adaptation." className="mb-0">
            <p>
              PriSEHAT is Healthrytix’s climate-aware preventive health intelligence system. It brings environmental
              telemetry and relevant personal activity and lifestyle signals into a framework for understanding health
              stress and supporting preventive action.
            </p>
            <div className="mt-8">
              <ButtonLink href="/prisehat/">Explore PriSEHAT</ButtonLink>
            </div>
          </SectionHead>
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-line text-center font-display font-semibold text-ink sm:grid-cols-3">
            {['Environment', 'Body and mind', 'Lifestyle action'].map((t) => (
              <li key={t} className="bg-white px-4 py-8">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="philosophy-title">
        <SectionHead id="philosophy-title" kicker="Our operating philosophy" title="Evidence before claims. Action before noise.">
          Healthrytix ECO World aims to make climate-health knowledge usable, products more transparent, innovation more
          implementable and wellbeing more connected to the environments people inhabit.
        </SectionHead>
        <dl className="grid gap-10 md:grid-cols-3">
          {principles.map((pr) => (
            <div key={pr.title} className="border-t-2 border-leaf pt-5">
              <dt className="font-display text-xl font-semibold text-ink">{pr.title}</dt>
              <dd className="mt-3 leading-relaxed text-muted">{pr.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand
        title="Bring your programme into ECO World."
        body="Institutions, innovators, wellness providers and responsible brands can partner with any of the four pillars."
        href="/contact/"
        label="Discuss a partnership"
      />
    </>
  );
}
