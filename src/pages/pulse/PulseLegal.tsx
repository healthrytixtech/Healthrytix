import type { ReactElement } from 'react';
import { addressLine, company } from '../../content/site';
import { consents, legalVersion, recruitment } from '../../content/pulse';
import { PageHero, Section, TextLink, type Crumb } from '../../components/ui';
import { MedicalDisclaimer, PulseNote } from '../../components/pulse/PulseBits';

// TODO(legal): this is the minimum compliant launch pack (register decision 18 / section 5) and
// must be reviewed by a qualified privacy or legal specialist, against the actual forms, hosting
// and email provider, before `recruitment.state` is moved to 'live' and any application is taken.
// Still outstanding before participant onboarding (register section 5, "required before onboarding"):
//   - data retention and deletion schedule, with concrete periods
//   - data-rights request handling procedure and response times
//   - a named Grievance Officer under the DPDP Act, with their contact details
//   - hosting and vendor data-processing review, and the named sub-processors
//   - internal incident and breach response procedure
//   - final data access and export rules
// The notice below says plainly where a number or a name is still to be confirmed rather than
// inventing one.

type Block = { heading: string; paragraphs?: string[]; list?: string[] };

const MAILTO_PRIVACY = `mailto:${company.email}?subject=Pulse%20pilot%20privacy`;
const MAILTO_WITHDRAW = `mailto:${company.email}?subject=Withdraw%20PriSEHAT%20Pulse%20application`;

const privacyBlocks: Block[] = [
  {
    heading: 'Who this notice is from',
    paragraphs: [
      `This notice covers the PriSEHAT Pulse pilot recruitment forms on healthrytix.com/pulse/, operated by ${company.legalName} (“Healthrytix”, “we”), ${addressLine}.`,
      'It covers the student application and the family household expression of interest only. The PriSEHAT Pulse product itself runs as a separate application and has its own notice; read that before you connect any personal data to it.',
    ],
  },
  {
    heading: 'What we collect',
    list: [
      'Your name and email address.',
      'A mobile number. Students must give one; for households it is optional. It is used only if we cannot reach you by email about your application, never for marketing, and never over WhatsApp \u2014 there is no WhatsApp channel for this pilot.',
      'Which of the four pilot cities you would take part in: Mumbai, Bengaluru, Pune or Delhi NCR.',
      'Your confirmation that you are 18 or over.',
      'Students only: where you study or last studied, your course, your year of study and your field of study.',
      'Students only: your confirmation of the weekly time commitment, your motivation and your interest in climate and health.',
      'Households only: your neighbourhood or ward, a count of how many adults might take part, when your household is usually available, and what it would like to understand about its local environment. We do not accept a full postal address, and we do not accept anything at all about other adults.',
      'How you heard about the pilot.',
      'Campaign attribution from the link you arrived through: utm_source, utm_medium, utm_campaign, utm_content, utm_term and ref, plus the path you landed on and the host name of the site that referred you. These are campaign codes only. We never put personal information in a URL; we keep only the host name of a referring site, dropping its path and query string; and a value that looks like an email address or a phone number is discarded rather than stored.',
      'Your consent choices: the exact wording and version you were shown, its purpose, and the time you gave it.',
      'Technical information our hosting keeps for a short time to keep the service secure and working, such as an IP address and the pages requested.',
    ],
  },
  {
    heading: 'What we never collect',
    paragraphs: [
      'The pilot applies data minimisation as an approved management decision. We do not ask for, and you should not send us:',
    ],
    list: [
      'Aadhaar number, PAN or any other government identifier.',
      'Any diagnosis, symptom, medical record or other health information.',
      'Biometrics, or data from a wearable or fitness device.',
      'A phone number. The pilot communicates by authenticated transactional email only, and there is no WhatsApp channel, so we do not collect a number or a WhatsApp consent we would not use.',
      'Your date of birth, or a full postal address. A confirmation that you are 18 or over, your city, and for households a neighbourhood, are enough.',
      'Names, ages or contact details of anyone other than you. If your household is selected, each adult is contacted separately and gives their own information themselves.',
    ],
  },
  {
    heading: 'Why we collect it, and on what basis',
    paragraphs: [
      'We use the information in your application to check your eligibility, to assess it against the published selection criteria, to manage city capacity, and to contact you about it by email. That is the purpose you consent to when you tick the required application consent.',
      'Optional marketing consent is separate and is never bundled with it. If you tick it, we use your email address to send occasional updates about Healthrytix programmes. If you do not, nothing about your application changes.',
      'We keep a record of the consent text, its version, its purpose and the time you gave it, so that what you agreed to can be shown later.',
    ],
  },
  {
    heading: 'The exact consent wording',
    paragraphs: [
      `Required application consent (${consents.application.key}, version ${consents.application.version}): “${consents.application.text}”`,
      `On the household form the required consent also includes: “${consents.householdAcknowledgement}”`,
      `Optional marketing consent (${consents.marketing.key}, version ${consents.marketing.version}): “${consents.marketing.text}”`,
    ],
  },
  {
    heading: 'A household coordinator cannot consent for anyone else',
    paragraphs: [
      'A household expression of interest records your household’s interest and your own consent. It is not consent on behalf of any other adult, and we treat it as nothing more than interest.',
      'If your household is selected, we confirm the adult numbers and the commitment with you, and then every adult who takes part receives the relevant information and gives their own consent before any of their personal information is collected. Student and household records are kept logically separate for this reason.',
    ],
  },
  {
    heading: 'Who sees your information',
    list: [
      'Authorised Healthrytix personnel reviewing applications. Until pilot personnel are appointed, access is restricted to the Founder and the technical administrator.',
      'Reviewers see only what they need for their assigned review; contact details are masked for anyone who does not need them.',
      'Our hosting and authenticated email providers, as processors acting on our instructions. The vendor data-processing review is being completed before participant onboarding, and this notice will name the providers once it is.',
      'We do not sell your information, share it with advertisers, or use advertising pixels or non-essential analytics anywhere on these pages.',
    ],
  },
  {
    heading: 'How long we keep it',
    paragraphs: [
      'We keep an application for as long as it takes to run this recruitment round and the eight-week pilot, and for a short period afterwards to answer questions about a decision.',
      'The full retention and deletion schedule, with concrete periods for selected, waitlisted and unsuccessful applications, is being finalised and will be published here before participant onboarding begins. Until then, you can ask us to delete your application at any time and we will.',
    ],
  },
  {
    heading: 'Your rights',
    paragraphs: [
      'Under applicable Indian data-protection law you can ask us to give you a copy of the personal data you have shared with us, correct it, or delete it, and you can withdraw a consent you have given.',
      `Email ${company.email} with “Pulse pilot privacy” in the subject line and your application reference, if you have one. We will confirm receipt and tell you what we have done.`,
    ],
  },
  {
    heading: 'Withdraw your application or your consent',
    paragraphs: [
      `To withdraw, email ${company.email} with “Withdraw PriSEHAT Pulse application” in the subject line and your application reference. We will delete your application and confirm.`,
      'To stop the optional updates, reply to any of them asking to stop, or use the same address. Withdrawing marketing consent has no effect on your application.',
      'Withdrawing the required application consent means we can no longer assess your application, so we will withdraw it and delete it.',
    ],
  },
  {
    heading: 'Grievance and escalation',
    paragraphs: [
      `If you are unhappy with how we have handled your information, write to us at ${company.email} with “Pulse pilot grievance” in the subject line, or to ${company.legalName}, ${addressLine}.`,
      'A named Grievance Officer and a formal escalation procedure are being appointed before participant onboarding, as the approved privacy baseline requires. Until that appointment is made, grievances are handled by the Founder at the address above. This notice will be updated with the named contact.',
    ],
  },
  {
    heading: 'Security',
    list: [
      'Your application is submitted over an encrypted connection to a dedicated backend and stored encrypted.',
      'Access is enforced server-side, limited by role, and multi-factor authentication is required for privileged accounts.',
      'Administrator actions, record changes, configuration changes and exports are recorded in an audit log.',
      'Testing uses synthetic applicant data, never real participant information.',
    ],
  },
  {
    heading: 'Changes to this notice',
    paragraphs: [
      `This is version ${legalVersion.version}, effective ${legalVersion.effective}. If we change what we collect or why, we will publish a new version here and, where it affects an application already submitted, contact you about it.`,
    ],
  },
];

const termsBlocks: Block[] = [
  {
    heading: 'About these terms',
    paragraphs: [
      `These terms cover participation in the PriSEHAT Pulse four-city pilot run by ${company.legalName}, ${addressLine}. By submitting an application you agree to them. They sit alongside the Healthrytix website terms of use.`,
    ],
  },
  {
    heading: 'What Pulse is, and what it is not',
    list: [
      'PriSEHAT Pulse is an environmental-awareness and civic-participation experience.',
      'It does not diagnose, treat, prevent or predict illness, for you or for anyone else.',
      'It is not a substitute for official emergency alerts, government advisories, or professional medical care. Follow those first, always.',
      'A civic report’s status describes where that report sits in the platform’s own workflow. It is not proof of municipal acceptance, action or resolution.',
      'Environmental values may be observed, calculated or modelled, and each is shown with its source, method, coverage, timestamp and limitations. A value is not a guarantee of safe exposure.',
    ],
  },
  {
    heading: 'Who can take part',
    list: [
      `You must be ${recruitment.minimumAge} or over.`,
      'You must be based in one of the four pilot cities: Mumbai, Bengaluru, Pune or Delhi NCR.',
      'Every adult taking part in a family household must be 18 or over and must give their own consent. A household coordinator cannot consent on behalf of other adults.',
      'You must be able to take part across the pilot period.',
    ],
  },
  {
    heading: 'Applying and selection',
    paragraphs: [
      `Applications close ${recruitment.applicationsClose}, ${recruitment.applicationsCloseCaveat}. The pilot runs ${recruitment.pilotDates}, a period of ${recruitment.durationWeeks} weeks.`,
      `There are ${recruitment.studentPlaces} student places, ${recruitment.studentPlacesPerCity} in each city, and ${recruitment.householdPlaces} family household places, ${recruitment.householdPlacesPerCity} in each city.`,
      'Submitting an application does not guarantee selection and does not create a place. Every application is reviewed, and a place depends on eligibility, assessment against the published criteria and remaining city capacity.',
    ],
    list: [
      'Student applications are assessed on eligibility, motivation, availability, climate-health interest and academic-background diversity.',
      'Household expressions of interest are assessed on adult participation, city representation, availability and willingness to give product feedback.',
      'We may email you to ask for more information before a decision.',
      'Outcomes are: selected, waitlisted, not selected, or a request for information. You will be told either way, by email.',
    ],
  },
  {
    heading: 'Your commitment',
    list: [
      `Students: ${recruitment.studentHoursPerWeek} per week for ${recruitment.durationWeeks} weeks.`,
      'Households: the commitment is confirmed with your household after selection, before onboarding.',
      'Taking part means exploring the experience, giving honest feedback, and completing the deliverables agreed with you.',
      'Treat anything shared with you that is not yet public as confidential during the pilot.',
    ],
  },
  {
    heading: 'Voluntary and unpaid',
    paragraphs: [
      'Participation is unpaid and voluntary. There is no stipend, salary, fee or reimbursement.',
      'This is not an offer of employment, an internship, a traineeship or any other work arrangement, and it creates no employment relationship of any kind.',
      'A completion certificate is based on agreed deliverables and participation requirements. It records that you took part; it is not an employment or internship offer, a qualification, or an endorsement.',
    ],
  },
  {
    heading: 'Leaving the pilot',
    paragraphs: [
      `You can withdraw at any time, for any reason, with no consequence. Email ${company.email} with your application reference.`,
      'We may end a participant’s involvement if the eligibility conditions stop being met, if the commitment is not being kept, or if the pilot itself is changed or stopped. We will tell you by email.',
      'Healthrytix may change the pilot dates, capacity or scope. The approved dates above are current at the version date below.',
    ],
  },
  {
    heading: 'Your feedback and content',
    paragraphs: [
      'Feedback, reports and deliverables you produce during the pilot may be used by Healthrytix to improve the product and to report on the pilot. Where a report or observation of yours is published, it is published in the way described in the product.',
      'Do not submit anyone else’s personal information, anything confidential to a third party, or anything unlawful.',
    ],
  },
  {
    heading: 'Communications',
    paragraphs: [
      'During the pilot we use authenticated transactional email only: acknowledgements, requests for information, decisions and onboarding instructions. There is no WhatsApp channel for this pilot and we do not ask for a phone number.',
      'Optional programme updates are a separate consent you can withdraw at any time.',
    ],
  },
  {
    heading: 'Questions and changes',
    paragraphs: [
      `These are version ${legalVersion.version}, effective ${legalVersion.effective}. Questions go to ${company.email}.`,
    ],
  },
];

function PulseLegalPage({
  crumbs,
  kicker,
  title,
  lead,
  blocks,
  footer,
}: {
  crumbs: Crumb[];
  kicker: string;
  title: string;
  lead: string;
  blocks: Block[];
  footer: ReactElement;
}) {
  return (
    <>
      <PageHero crumbs={crumbs} kicker={kicker} title={title} lead={lead} />
      <Section>
        <div className="max-w-prose">
          <MedicalDisclaimer className="mb-12" />
          {blocks.map((block) => (
            <section key={block.heading} className="mb-12">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">{block.heading}</h2>
              {block.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              {block.list && (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-amber">
                  {block.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {footer}
          <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
            Version {legalVersion.version}. Effective {legalVersion.effective}.
          </p>
        </div>
      </Section>
    </>
  );
}

const pulseCrumbs: Crumb[] = [
  { label: 'PriSEHAT', href: '/prisehat/' },
  { label: 'Pulse', href: '/pulse/' },
];

export function PulsePrivacy() {
  return (
    <PulseLegalPage
      crumbs={[...pulseCrumbs, { label: 'Pilot privacy notice', href: '/pulse/privacy/' }]}
      kicker="Pulse pilot privacy notice"
      title="What the pilot collects, and why."
      lead="The privacy notice for the PriSEHAT Pulse pilot recruitment forms: what we collect, why, who sees it, how long we keep it, and how to withdraw."
      blocks={privacyBlocks}
      footer={
        <PulseNote>
          Questions about this notice go to{' '}
          <a href={MAILTO_PRIVACY} className="font-semibold text-neelam underline underline-offset-4">
            {company.email}
          </a>
          . To withdraw an application,{' '}
          <a href={MAILTO_WITHDRAW} className="font-semibold text-neelam underline underline-offset-4">
            email us with your reference
          </a>
          . See also the <TextLink href="/pulse/terms/">Pulse pilot terms</TextLink> and the{' '}
          <TextLink href="/privacy/">Healthrytix website privacy notice</TextLink>.
        </PulseNote>
      }
    />
  );
}

export function PulseTerms() {
  return (
    <PulseLegalPage
      crumbs={[...pulseCrumbs, { label: 'Pilot terms', href: '/pulse/terms/' }]}
      kicker="Pulse pilot terms"
      title="Taking part in the pilot."
      lead="Eligibility, selection, your time commitment, and the voluntary and unpaid status of the PriSEHAT Pulse four-city pilot."
      blocks={termsBlocks}
      footer={
        <PulseNote>
          Read these alongside the <TextLink href="/pulse/privacy/">Pulse pilot privacy notice</TextLink> and the{' '}
          <TextLink href="/terms/">Healthrytix website terms of use</TextLink>. Questions go to{' '}
          <a href={MAILTO_PRIVACY} className="font-semibold text-neelam underline underline-offset-4">
            {company.email}
          </a>
          .
        </PulseNote>
      }
    />
  );
}
