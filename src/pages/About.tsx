import { CloudSun, HeartPulse, Network } from 'lucide-react';
import { company } from '../content/site';
import { CtaBand, Notice, PageHero, Section, SectionHead } from '../components/ui';

const disciplines = [
  {
    icon: HeartPulse,
    title: 'Public health',
    body: 'Population health, preventive practice, health communication and climate-resilient systems.',
  },
  {
    icon: CloudSun,
    title: 'Environmental intelligence',
    body: 'Weather, heat, air quality, green environments and other relevant environmental context.',
  },
  {
    icon: Network,
    title: 'Digital action systems',
    body: 'AI-assisted interpretation, citizen participation, partner networks and measurable implementation.',
  },
];

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'About', href: '/about/' }]}
        kicker="Company and purpose"
        title="Building intelligence for a climate-resilient future."
        lead={`${company.legalName} is developing connected systems at the intersection of environmental intelligence, preventive health and eco-lifestyle adaptation.`}
      />

      <Section labelledBy="vm-title">
        <h2 id="vm-title" className="sr-only">
          Vision and mission
        </h2>
        <div className="grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-2">
          <div className="bg-white p-8 sm:p-12">
            <p className="text-sm font-semibold text-leaf-dark">Our vision</p>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
              Defining how eco-lifestyle signals help people detect health stress early due to climate change and prevent
              illness.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              We see environmental context as an important part of everyday health awareness and preventive adaptation.
            </p>
          </div>
          <div className="bg-white p-8 sm:p-12">
            <p className="text-sm font-semibold text-navy">Our mission</p>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
              Infusing environmental telemetry data into an eco-lifestyle platform that helps humans build health
              resilience towards climate change.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              We aim to translate relevant signals into understandable insight, practical guidance and connected action.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="paper" labelledBy="approach-title">
        <SectionHead id="approach-title" kicker="Our approach" title="Build at the intersection." />
        <ul className="grid gap-10 md:grid-cols-3">
          {disciplines.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <Icon aria-hidden className="h-8 w-8 text-navy" strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ul>
        <Notice className="mt-14 bg-white">
          Healthrytix is developing technology and service pathways. Availability, validation status and geographic
          coverage differ by feature. Nothing on this website is a claim of clinical efficacy or regulatory clearance.
        </Notice>
      </Section>

      <CtaBand
        title="Let’s build climate-health resilience together."
        body="We partner with public-health bodies, research institutions, innovators and responsible businesses."
        href="/contact/"
        label="Partner with us"
      />
    </>
  );
}
