import { Activity, Brain, Footprints, Leaf, Thermometer, Trees, Wind } from 'lucide-react';
import { cities } from '../content/places';
import { external } from '../content/site';
import { CityList } from '../components/CityList';
import { ButtonLink, CheckList, Notice, PageHero, Section, SectionHead, TextLink } from '../components/ui';

const dimensions = [
  {
    icon: Activity,
    title: 'Personalised resilience',
    body: 'Contextualise relevant individual baselines and available signals for a more informed view of recovery and resilience. Metrics are shown with their source and limitations.',
  },
  {
    icon: Footprints,
    title: 'Dynamic fitness adaptation',
    body: 'Support heat-aware activity timing, exposure-aware pacing, movement alternatives and recovery-conscious routines.',
  },
  {
    icon: Brain,
    title: 'Mental wellbeing adaptation',
    body: 'Support awareness of sleep disruption, cognitive fatigue and climate-amplified stress, with clear boundaries and referral pathways.',
  },
  {
    icon: Leaf,
    title: 'Eco-lifestyle guidance',
    body: 'Connect urban heat-island avoidance, air-quality awareness, shade routing and recovery-aware habits to practical daily decisions.',
  },
];

const pulseLayers = [
  {
    icon: Thermometer,
    title: 'Heat stress',
    body: 'Explore thermal context and calculated heat-stress estimates. Check how each estimate is calculated before acting on guidance.',
    href: external.heat,
    link: 'Open the heat map',
  },
  {
    icon: Wind,
    title: 'Air quality',
    body: 'Explore air-quality and atmospheric context, with the source of each observation and relevant exposure guidance.',
    href: external.air,
    link: 'Open the air-quality layer',
  },
  {
    icon: Trees,
    title: 'Green density',
    body: 'Discover green spaces, nature and walkable routes where location information has been verified.',
    href: external.green,
    link: 'Open the green explorer',
  },
];

export default function Prisehat() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'PriSEHAT', href: '/prisehat/' }]}
        kicker="Climate-aware preventive health intelligence"
        title="Understand health stress before it becomes illness."
        lead="PriSEHAT combines environmental conditions with relevant physiological, psychological and lifestyle signals to help people understand health stress and make more context-aware preventive choices."
        actions={
          <>
            <ButtonLink href={external.prisehat} external>
              Open the PriSEHAT platform
            </ButtonLink>
            <ButtonLink href="/pulse/" variant="secondary">
              Explore PriSEHAT Pulse
            </ButtonLink>
          </>
        }
      />

      <Section labelledBy="framework-title">
        <SectionHead id="framework-title" kicker="The preventive intelligence framework" title="Four connected dimensions.">
          PriSEHAT frames prevention through physiology, psychology, environmental conditions and lifestyle signals.
        </SectionHead>
        <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {dimensions.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/10 text-navy">
                <Icon aria-hidden className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{title}</h3>
                <p className="mt-2 max-w-prose leading-relaxed text-muted">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="paper" labelledBy="context-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
          <div>
            <SectionHead id="context-title" kicker="Environmental context" title="Make the environment part of the daily health conversation." className="mb-8">
              Environmental telemetry can help explain the context in which people move, work, rest and recover. PriSEHAT
              is designed to make that context understandable and actionable.
            </SectionHead>
            <CheckList
              className="text-ink"
              items={[
                'Heat and humidity context, with calculated estimates clearly distinguished from direct sensor measurements.',
                'Air-quality and pollutant context, labelled with source and time.',
                'Green-space and shade-aware route discovery where location data is verified.',
                'Personal activity and lifestyle signals, only where you choose to connect compatible services.',
              ]}
            />
            <div className="mt-8">
              <TextLink href={external.prisehat} external>
                Explore the live PriSEHAT experience
              </TextLink>
            </div>
          </div>
          <figure className="rounded-2xl bg-white p-8 shadow-[0_1px_0_#DDE7E5]">
            <figcaption className="text-sm font-semibold text-leaf-dark">Signals PriSEHAT brings together</figcaption>
            <dl className="mt-5 divide-y divide-line">
              {[
                ['Environment', 'Heat, humidity, air quality, green space'],
                ['Body', 'Activity, recovery, available physiological signals'],
                ['Mind', 'Sleep, fatigue, stress'],
                ['Lifestyle', 'Routines, movement, daily choices'],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-4 py-4">
                  <dt className="font-display font-semibold text-navy">{k}</dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
      </Section>

      <Section labelledBy="pulse-title">
        <SectionHead id="pulse-title" kicker="PriSEHAT Pulse" title="From environmental signals to local action.">
          Pulse extends PriSEHAT into an eco-lifestyle and civic participation experience, with environmental maps and
          reporting tools.
        </SectionHead>
        <ul className="grid gap-6 md:grid-cols-3">
          {pulseLayers.map(({ icon: Icon, title, body, href, link }) => (
            <li key={title} className="flex flex-col rounded-2xl border border-line p-7">
              <Icon aria-hidden className="h-7 w-7 text-leaf-dark" strokeWidth={1.75} />
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{body}</p>
              <div className="mt-5">
                <TextLink href={href} external>
                  {link}
                </TextLink>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ButtonLink href="/pulse/" variant="secondary">
            More about PriSEHAT Pulse
          </ButtonLink>
        </div>
      </Section>

      <Section tone="paper" labelledBy="focus-title">
        <SectionHead id="focus-title" kicker="Initial geographic focus" title="Designed for India’s diverse urban contexts.">
          Coverage and data availability vary by feature and location.
        </SectionHead>
        <CityList cities={cities} variant="prisehat" />
        <Notice className="mt-12 bg-white">
          PriSEHAT is a preventive health intelligence and environmental-awareness platform. It is not a diagnostic device
          and does not replace medical assessment. Environmental readings, estimates and recommendations should be read
          with their source, time, method and limitations. If you have symptoms or an urgent concern, seek qualified
          medical care.
        </Notice>
      </Section>
    </>
  );
}
