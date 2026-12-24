import { Megaphone, Thermometer, Trees, Wind } from 'lucide-react';
import { external } from '../content/site';
import { ButtonLink, Notice, PageHero, Section, SectionHead, TextLink } from '../components/ui';

const areas = [
  {
    icon: Thermometer,
    title: 'Heat stress map',
    body: 'Explore local weather and calculated thermal stress. Heat stress is shown as an index calculated from weather data, not a direct sensor reading.',
    href: external.heat,
    link: 'Explore heat stress',
  },
  {
    icon: Wind,
    title: 'Air-quality context',
    body: 'Explore air pollution and weather context. Modelled estimates differ from official ground-station readings, so check the source shown with each value.',
    href: external.air,
    link: 'Explore air quality',
  },
  {
    icon: Trees,
    title: 'Green density and nature',
    body: 'Discover green spaces and nature nearby. Check local access, shade and safety before you set out.',
    href: external.green,
    link: 'Explore green density',
  },
  {
    icon: Megaphone,
    title: 'Civic reporting',
    body: 'Report local environmental issues and follow them through. A report’s status shows where it stands; it is not the same as confirmed resolution by the municipality.',
    href: external.pulse,
    link: 'Explore the civic map',
  },
];

const stages = ['Spot', 'Report', 'Locate', 'Publish', 'Track', 'Verify'];

export default function Pulse() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'PriSEHAT', href: '/prisehat/' },
          { label: 'Pulse', href: '/pulse/' },
        ]}
        kicker="Environmental action and civic intelligence"
        title="PriSEHAT Pulse"
        lead="Explore environmental context, discover green spaces and report local issues. Pulse starts with a Mumbai-focused civic mapping journey alongside heat, air and green layers."
        actions={
          <>
            <ButtonLink href={external.pulse} external>
              Open PriSEHAT Pulse
            </ButtonLink>
            <ButtonLink href="/prisehat/" variant="secondary">
              Back to PriSEHAT
            </ButtonLink>
          </>
        }
      />

      <Section labelledBy="areas-title">
        <SectionHead id="areas-title" kicker="Four public experience areas" title="Make local environmental conditions visible and actionable." />
        <ul className="grid gap-6 md:grid-cols-2">
          {areas.map(({ icon: Icon, title, body, href, link }) => (
            <li key={title} className="flex flex-col rounded-2xl border border-line p-8">
              <Icon aria-hidden className="h-7 w-7 text-jade" strokeWidth={1.75} />
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-2 flex-1 max-w-prose leading-relaxed text-muted">{body}</p>
              <div className="mt-5">
                <TextLink href={href} external>
                  {link}
                </TextLink>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="navy" labelledBy="mumbai-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-jade-soft">Where Pulse starts</p>
            <h2 id="mumbai-title" className="mt-3 font-display leading-[1.12] text-3xl font-semibold tracking-tightest sm:text-[2.6rem]">
              A civic mapping pilot in Mumbai.
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-white/80">
              Pulse brings public reporting across Mumbai’s BMC wards together with green-density exploration and
              environmental layers, and follows each report through a public accountability journey.
            </p>
            <div className="mt-8">
              <ButtonLink href={external.pulse} variant="onDark" external>
                Visit PriSEHAT Pulse
              </ButtonLink>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-white/70">The reporting journey</p>
            <ol className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {stages.map((s, i) => (
                <li key={s} className="rounded-xl border border-white/15 bg-white/5 p-4">
                  <span className="font-display text-sm text-jade-soft">{i + 1}</span>
                  <span className="mt-1 block font-display text-lg font-semibold">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section labelledBy="note-title" className="!py-14">
        <h2 id="note-title" className="sr-only">
          About the Pulse application
        </h2>
        <Notice>
          PriSEHAT Pulse runs as its own application at prisehat.healthrytix.com. Live maps, environmental data, civic
          reports and accounts are available there.
        </Notice>
      </Section>
    </>
  );
}
