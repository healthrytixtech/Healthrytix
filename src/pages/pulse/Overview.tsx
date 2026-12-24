import { Compass, Eye, Flag, MapPin, Megaphone, Plus, Thermometer, Trees, Wind } from 'lucide-react';
import { external } from '../../content/site';
import {
  faqs,
  journey,
  layers,
  recruitment,
  totalPlaces,
  trustPoints,
  verificationRecord,
} from '../../content/pulse';
import { ButtonLink, CtaBand, PageHero, Section, SectionHead, TextLink, cx } from '../../components/ui';
import { CoverageLegend, CoverageTable, DarkSection, FactRow, MedicalDisclaimer } from '../../components/pulse/PulseBits';

const layerIcons = { heat: Thermometer, air: Wind, green: Trees, civic: Megaphone } as const;
const journeyIcons = [Compass, Eye, Flag, Plus, MapPin];

const crumbs = [
  { label: 'PriSEHAT', href: '/prisehat/' },
  { label: 'Pulse', href: '/pulse/' },
];

export default function PulseOverview() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        kicker="Environmental action and civic intelligence"
        title={
          <>
            Understand your city.
            <br />
            Explore your environment.
          </>
        }
        lead="PriSEHAT Pulse brings local environmental context, green-space discovery and citizen reporting into one place, so people can make sense of the places where they live, learn and work."
        actions={
          <>
            <ButtonLink href="/pulse/pilot/">Join the four-city pilot</ButtonLink>
            <ButtonLink href={external.prisehat} variant="secondary" external>
              Open PriSEHAT Pulse
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-card border border-line bg-white p-6">
            <FactRow
              className="!grid-cols-1 gap-5"
              items={[
                { label: 'Pilot cities', value: '4' },
                { label: 'Planned places', value: String(totalPlaces) },
                { label: 'Pilot duration', value: `${recruitment.durationWeeks} weeks` },
              ]}
            />
          </div>
        }
      />

      <Section className="!py-10">
        <MedicalDisclaimer />
      </Section>

      <Section labelledBy="layers-title">
        <SectionHead
          id="layers-title"
          kicker="Four environmental layers"
          title="See your surroundings from different angles."
        >
          Pulse brings together distinct kinds of environmental context. Each layer explains what it represents, and what
          you can and cannot infer from it.
        </SectionHead>
        <ul className="grid gap-6 md:grid-cols-2">
          {layers.map((layer) => {
            const Icon = layerIcons[layer.id];
            return (
              <li key={layer.id} className="flex flex-col rounded-card border border-line bg-white p-8 shadow-card">
                <span className={cx('inline-flex h-12 w-12 items-center justify-center rounded-button', layer.tintClass)}>
                  <Icon aria-hidden className={cx('h-6 w-6', layer.signalClass)} strokeWidth={1.75} />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted">{layer.kicker}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{layer.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{layer.body}</p>
                <div className="mt-6 rounded-button border-l-4 border-neelam bg-quartz p-4">
                  <p className="text-sm font-semibold text-ink">How to read it</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{layer.readIt}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="paper" labelledBy="coverage-title">
        <SectionHead id="coverage-title" kicker="Four-city pilot" title="Local context, city by city.">
          Pulse is being prepared for Mumbai, Bengaluru, Pune and Delhi NCR. Each layer is activated for a city only once
          its data source, coverage and limitations have been verified and signed off, so every combination starts under
          verification.
        </SectionHead>
        <CoverageTable />
        <h3 className="mt-12 font-display text-xl font-semibold text-ink">What each status means</h3>
        <CoverageLegend className="mt-5 max-w-4xl" />
      </Section>

      <Section labelledBy="journey-title">
        <SectionHead
          id="journey-title"
          kicker="From context to participation"
          title="Explore. Understand. Take informed action."
        >
          Pulse makes environmental context easier to explore, and gives people a structured way to take part where the
          relevant feature is enabled.
        </SectionHead>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {journey.map((item, i) => {
            const Icon = journeyIcons[i];
            return (
              <li key={item.step} className="rounded-card border border-line bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className="font-display text-sm font-semibold text-neelam">{String(i + 1).padStart(2, '0')}</span>
                  <Icon aria-hidden className="h-5 w-5 text-neelam" strokeWidth={1.75} />
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      <DarkSection labelledBy="trust-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="text-sm font-semibold text-amber-soft">Trust through transparency</p>
            <h2
              id="trust-title"
              className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tightest sm:text-[2.6rem]"
            >
              Know what a signal actually tells you.
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-white/80">
              Environmental data differs in source, method, location and update frequency. Pulse is designed to make
              those distinctions visible rather than to smooth them over.
            </p>
            <ol className="mt-10 space-y-7">
              {trustPoints.map((point, i) => (
                <li key={point.title} className="flex gap-5">
                  <span aria-hidden className="font-display text-sm font-semibold text-amber-soft">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{point.title}</h3>
                    <p className="mt-1 max-w-prose leading-relaxed text-white/80">{point.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-card border border-white/15 bg-white/5 p-8">
            <h3 className="font-display text-xl font-semibold">What every public feature must record</h3>
            <p className="mt-2 leading-relaxed text-white/80">
              A layer stays under verification until all of this is on file for that city and that feature. No
              unverified layer is presented as operational.
            </p>
            <ul className="mt-6 space-y-3">
              {verificationRecord.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-white/90">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-amber" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DarkSection>

      <Section labelledBy="faq-title">
        <SectionHead id="faq-title" kicker="Good to know" title="Frequently asked questions.">
          Clear answers about the product, the data and the pilot.
        </SectionHead>
        <div className="max-w-3xl divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex cursor-pointer items-start justify-between gap-6 font-display text-lg font-semibold text-ink marker:content-none">
                {faq.q}
                <span aria-hidden className="mt-1 shrink-0 text-neelam transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-prose leading-relaxed text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8">
          <TextLink href="/pulse/privacy/">Read the Pulse pilot privacy notice</TextLink>
        </p>
      </Section>

      <CtaBand
        title="Help shape a more environment-aware city."
        body={`${recruitment.studentPlaces} student places and ${recruitment.householdPlaces} family households across four cities. Applications close ${recruitment.applicationsClose}, ${recruitment.applicationsCloseCaveat}.`}
        href="/pulse/pilot/"
        label="See the pilot and how to apply"
      />
    </>
  );
}
