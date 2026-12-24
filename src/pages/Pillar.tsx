import { pillars, type Pillar as PillarData } from '../content/ecoWorld';
import { PillarIcon } from '../components/PillarIcon';
import { ButtonLink, CtaBand, PageHero, Section, SectionHead, TextLink } from '../components/ui';

export default function Pillar({ pillar }: { pillar: PillarData }) {
  const others = pillars.filter((p) => p.slug !== pillar.slug);
  const Features = pillar.sequential ? 'ol' : 'ul';

  return (
    <>
      <PageHero
        crumbs={[
          { label: 'ECO World', href: '/eco-world/' },
          { label: pillar.name, href: `/eco-world/${pillar.slug}/` },
        ]}
        kicker={pillar.kicker}
        title={pillar.hero.title}
        lead={pillar.hero.lead}
        actions={
          <>
            <ButtonLink href="/contact/">Discuss a partnership</ButtonLink>
            <ButtonLink href="/eco-world/" variant="secondary">
              See all four pillars
            </ButtonLink>
          </>
        }
        aside={
          <div className="hidden justify-end lg:flex" aria-hidden>
            <span
              className="inline-flex h-44 w-44 items-center justify-center rounded-full"
              style={{ backgroundColor: `${pillar.accent}12`, color: pillar.accent, boxShadow: `inset 0 0 0 10px ${pillar.accent}10` }}
            >
              <PillarIcon slug={pillar.slug} className="h-20 w-20" strokeWidth={1.25} />
            </span>
          </div>
        }
      />

      <Section labelledBy="features-title">
        <SectionHead id="features-title" title={pillar.sequential ? 'How the pathway works.' : 'What this pillar does.'}>
          {pillar.featuresIntro}
        </SectionHead>
        <Features className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {pillar.features.map((f, i) => (
            <li key={f.title} className="flex gap-5 border-t border-line pt-6">
              {pillar.sequential && (
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-white"
                  style={{ backgroundColor: pillar.accent }}
                >
                  {i + 1}
                </span>
              )}
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{f.title}</h3>
                <p className="mt-2 max-w-prose leading-relaxed text-muted">{f.body}</p>
              </div>
            </li>
          ))}
        </Features>
      </Section>

      <Section tone="paper" labelledBy="connected-title">
        <SectionHead id="connected-title" kicker="Connected to Healthrytix" title="Part of one climate-health ecosystem.">
          PriSEHAT and the other ECO World pillars share the same evidence, community and technology foundations.
        </SectionHead>
        <ul className="grid gap-4 md:grid-cols-4">
          <li className="rounded-xl bg-navy-deep p-6 text-white">
            <p className="font-display text-lg font-semibold">PriSEHAT</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">The intelligence layer behind every pillar.</p>
            <a href="/prisehat/" className="mt-4 inline-block font-semibold text-jade-soft underline underline-offset-4 hover:text-white">
              Explore PriSEHAT
            </a>
          </li>
          {others.map((p) => (
            <li key={p.slug} className="rounded-xl border border-line bg-white p-6">
              <div className="flex items-center gap-2" style={{ color: p.accent }}>
                <PillarIcon slug={p.slug} className="h-5 w-5" />
                <span className="text-sm font-semibold">{p.kicker}</span>
              </div>
              <p className="mt-3 font-display text-lg font-semibold text-ink">{p.name}</p>
              <div className="mt-3 text-sm">
                <TextLink href={`/eco-world/${p.slug}/`}>Explore {p.short}</TextLink>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title={`Work with ${pillar.name}.`}
        body="Tell us about your organisation and what you want to build, and we’ll take it from there."
        href="/contact/"
        label="Start a conversation"
      />
    </>
  );
}
