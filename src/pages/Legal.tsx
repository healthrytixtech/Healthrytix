import { addressLine, company } from '../content/site';
import { PageHero, Section } from '../components/ui';

const LAST_UPDATED = '6 December 2026';

// TODO(legal): both pages need legal review before they are treated as final. Still to add once confirmed:
// CIN, registered office (if different from the address below), a named Grievance Officer under the DPDP Act,
// limitation of liability and governing law.

type Block = { heading: string; paragraphs?: string[]; list?: string[] };

const privacy: Block[] = [
  {
    heading: 'Who we are',
    paragraphs: [
      `This website is operated by ${company.legalName} (“Healthrytix”, “we”), ${addressLine}. We apply privacy-by-design principles across this website, Healthrytix ECO World and PriSEHAT-related services.`,
    ],
  },
  {
    heading: 'What this website collects',
    paragraphs: [
      'This website does not use advertising or analytics cookies and does not ask you to create an account.',
      'If you contact us, through the enquiry form or by email, we receive the details you choose to share: usually your name, organisation, email address and message. We use them only to respond to your enquiry and to keep a record of our correspondence.',
      'Like most websites, our hosting infrastructure may keep short-lived technical logs (such as IP address and pages requested) to keep the service secure and working.',
    ],
  },
  {
    heading: 'Our principles',
    list: [
      'Collect only information needed for a clearly described purpose.',
      'Keep marketing preferences separate from health or wellness service consent.',
      'Never disclose identifiable health or physiological information to marketplace brands or employers by default.',
      'Provide access, correction, withdrawal and deletion processes under applicable law.',
      'Apply appropriate security, retention and vendor controls.',
      'Use aggregated reporting for institutional programme insights wherever possible.',
    ],
  },
  {
    heading: 'PriSEHAT and other services',
    paragraphs: [
      'PriSEHAT, PriSEHAT Pulse and other Healthrytix services that run as separate applications have their own notices explaining what they collect and why. Read them before you connect personal data.',
    ],
  },
  {
    heading: 'Your rights and how to reach us',
    paragraphs: [
      `You can ask to access, correct or delete the personal data you have shared with us, or withdraw your consent, under applicable Indian data-protection law. Email ${company.email} with “Privacy” in the subject line and we will respond.`,
    ],
  },
];

const terms: Block[] = [
  {
    heading: 'About these terms',
    paragraphs: [
      `These terms cover your use of healthrytix.com, operated by ${company.legalName}, ${addressLine}. By using this website you agree to them.`,
    ],
  },
  {
    heading: 'Information, not medical advice',
    list: [
      'Content on this website is informational and educational. It is not a medical diagnosis or a treatment recommendation.',
      'Environmental readings and estimates can vary by source, time, resolution and method.',
      'Consult a qualified healthcare professional about symptoms, diagnosis and treatment decisions.',
    ],
  },
  {
    heading: 'Other services and links',
    list: [
      'Live features such as PriSEHAT and PriSEHAT Pulse may need separate accounts, permissions, data providers or integrations, and may have their own terms.',
      'Third-party products, services and links remain subject to their own terms and availability.',
    ],
  },
  {
    heading: 'Our brand and content',
    paragraphs: [
      'The Healthrytix name and logo, the names Healthrytix ECO World, PriSEHAT, PriSEHAT Pulse, Eco-Governix, Eco-Businix, Eco-Innovix and Eco-Wellnix, and the content of this website belong to Healthrytix. Do not reuse them without our written permission.',
    ],
  },
  {
    heading: 'Changes and contact',
    paragraphs: [
      `We may update these terms; the date below shows the latest version. Questions about them can be sent to ${company.email}.`,
    ],
  },
];

function LegalPage({ slug, label, kicker, title, lead, blocks }: { slug: string; label: string; kicker: string; title: string; lead: string; blocks: Block[] }) {
  return (
    <>
      <PageHero crumbs={[{ label, href: `/${slug}/` }]} kicker={kicker} title={title} lead={lead} />
      <Section>
        <div className="max-w-prose">
          {blocks.map((b) => (
            <section key={b.heading} className="mb-12">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">{b.heading}</h2>
              {b.paragraphs?.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              {b.list && (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-leaf">
                  {b.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p className="border-t border-line pt-6 text-sm text-muted">Last updated {LAST_UPDATED}.</p>
        </div>
      </Section>
    </>
  );
}

export function Privacy() {
  return (
    <LegalPage
      slug="privacy"
      label="Privacy"
      kicker="Trust and responsible data use"
      title="Privacy is part of health resilience."
      lead="How this website handles personal information, and the principles we apply across Healthrytix services."
      blocks={privacy}
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      slug="terms"
      label="Terms of use"
      kicker="Responsible use"
      title="Use information with context."
      lead="The terms for using the Healthrytix website and its climate-health information."
      blocks={terms}
    />
  );
}
