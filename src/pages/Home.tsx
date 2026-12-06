import { pillars } from '../content/ecoWorld';
import { cities, loopSteps } from '../content/places';
import { external } from '../content/site';
import { IsolineField } from '../components/IsolineField';
import { PillarIcon } from '../components/PillarIcon';
import { ButtonLink, CheckList, Container, CtaBand, Section, SectionHead, TextLink } from '../components/ui';
import { CityList } from '../components/CityList';
import { StepLoop } from '../components/StepLoop';

const signals = [
  { title: 'Environmental signals', body: 'Heat, air, green space and place.' },
  { title: 'Preventive intelligence', body: 'Interpret what conditions mean, then adapt.' },
  { title: 'Community resilience', body: 'People, systems and planet, acting together.' },
];

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-title" className="overflow-hidden border-b border-line bg-gradient-to-b from-paper to-white">
        <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-6">
          <div>
            <p className="mb-5 text-sm font-semibold text-leaf-dark">Health intelligence for a changing climate</p>
            <h1
              id="hero-title"
              className="font-display text-[2.75rem] font-semibold leading-[1.02] tracking-tightest text-ink sm:text-7xl"
            >
              Understand health stress. Build resilience.
            </h1>
            <p className="mt-7 max-w-prose text-xl leading-relaxed text-teal">
              We are defining how eco-lifestyle signals help people detect health stress early due to climate change and
              prevent illness.
            </p>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
              Healthrytix brings environmental telemetry, preventive health intelligence and everyday eco-lifestyle action
              into one connected ecosystem.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/eco-world/">Explore ECO World</ButtonLink>
              <ButtonLink href="/prisehat/" variant="secondary">
                Discover PriSEHAT
              </ButtonLink>
            </div>
          </div>
          <IsolineField />
        </Container>
        <Container>
          <dl className="grid gap-6 border-t border-line py-8 sm:grid-cols-3">
            {signals.map((s) => (
              <div key={s.title}>
                <dt className="font-display font-semibold text-ink">{s.title}</dt>
                <dd className="mt-1 text-muted">{s.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section labelledBy="mission-title">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <SectionHead id="mission-title" kicker="Our mission" title="Infusing environmental intelligence into everyday living." className="mb-6">
              Our mission is to infuse environmental telemetry data into an eco-lifestyle platform that helps humans build
              health resilience towards climate change.
            </SectionHead>
            <p className="max-w-prose leading-relaxed text-muted">
              Climate conditions are not just environmental measurements. They influence movement, recovery, exposure,
              food, work and the health systems people depend on. Healthrytix is building the intelligence and action layer
              that connects these signals with practical adaptation.
            </p>
            <CheckList
              className="mt-8 text-ink"
              items={[
                'Translate environmental conditions into understandable health context.',
                'Support preventive choices without replacing qualified medical care.',
                'Connect citizens, experts, innovators and institutions around local solutions.',
              ]}
            />
            <div className="mt-8">
              <TextLink href="/about/">About Healthrytix</TextLink>
            </div>
          </div>
          <figure className="rounded-2xl bg-paper p-8 sm:p-10">
            <figcaption className="text-sm font-semibold text-leaf-dark">What we connect</figcaption>
            <ul className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tightest text-ink sm:text-5xl">
              <li>Environment</li>
              <li><span aria-hidden className="text-leaf">+ </span>Body</li>
              <li><span aria-hidden className="text-leaf">+ </span>Mind</li>
              <li><span aria-hidden className="text-leaf">+ </span>Lifestyle</li>
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-lg font-medium text-navy">= Health resilience</p>
          </figure>
        </div>
      </Section>

      <Section tone="paper" labelledBy="eco-title">
        <SectionHead id="eco-title" kicker="Our connected ecosystem" title="Healthrytix ECO World">
          An eco-lifestyle adaptation ecosystem built at the intersection of climate, health, conscious commerce,
          innovation and community participation.
        </SectionHead>
        <ul className="grid overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 [&>li]:bg-white" style={{ gap: 1 }}>
          {pillars.map((p) => (
            <li key={p.slug} className="flex flex-col p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg" style={{ backgroundColor: `${p.accent}14`, color: p.accent }}>
                  <PillarIcon slug={p.slug} className="h-6 w-6" />
                </span>
                <span className="text-sm font-semibold" style={{ color: p.accent }}>
                  {p.kicker}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink">{p.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{p.summary}</p>
              <div className="mt-6">
                <TextLink href={`/eco-world/${p.slug}/`}>Explore {p.name}</TextLink>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-labelledby="prisehat-title" className="bg-white py-20 sm:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-navy-deep px-7 py-14 text-white sm:px-14 sm:py-16">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[28px] border-leaf/15" />
            <div aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full border-[14px] border-white/5" />
            <p className="relative text-sm font-semibold text-leaf">Powered by PriSEHAT</p>
            <h2 id="prisehat-title" className="relative mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tightest sm:text-[2.6rem]">
              Climate-aware preventive health intelligence, connected to everyday life.
            </h2>
            <p className="relative mt-5 max-w-prose text-lg leading-relaxed text-white/80">
              PriSEHAT brings environmental telemetry, personal activity and lifestyle signals into a preventive intelligence
              framework, helping people understand health stress and adapt routines in context.
            </p>
            <div className="relative mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/prisehat/" variant="onDark">
                Explore PriSEHAT
              </ButtonLink>
              <ButtonLink href={external.prisehat} variant="ghostDark" external>
                Open the PriSEHAT platform
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="paper" labelledBy="loop-title">
        <SectionHead id="loop-title" kicker="From signals to action" title="One connected preventive loop.">
          Healthrytix connects environmental context to insight, practical adaptation and community action.
        </SectionHead>
        <StepLoop steps={loopSteps} />
      </Section>

      <Section labelledBy="cities-title">
        <SectionHead id="cities-title" kicker="Designed for geographic diversity" title="Built with India’s local contexts in mind.">
          Climate, exposure, infrastructure and health priorities differ by geography. Our initial focus includes eight
          urban contexts, with expansion guided by data quality and local partnerships.
        </SectionHead>
        <CityList cities={cities} />
        <p className="mt-6 text-sm text-muted">
          These are initial focus areas. Services and live data layers are not yet available in every city.
        </p>
      </Section>

      <CtaBand
        title="Build resilience with us."
        body="We work across public health, climate science, technology, community programmes and responsible business to move from environmental signals to practical action."
        href="/contact/"
        label="Start a conversation"
      />
    </>
  );
}
