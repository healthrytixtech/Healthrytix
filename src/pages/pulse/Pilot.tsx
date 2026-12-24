import { CalendarDays, GraduationCap, Home } from 'lucide-react';
import {
  dataWeAsk,
  dataWeNeverAsk,
  householdCriteria,
  lifecycle,
  pulseCities,
  recruitment,
  studentRubric,
  totalPlaces,
} from '../../content/pulse';
import { ButtonLink, PageHero, Section, SectionHead, TextLink } from '../../components/ui';
import { DarkSection, MedicalDisclaimer, PulseNote } from '../../components/pulse/PulseBits';

const state = recruitment.state;

/** Entry-point label and behaviour follow the recruitment state. */
function applyLabel(kind: 'student' | 'household') {
  const noun = kind === 'student' ? 'Apply as a student' : 'Register household interest';
  if (state === 'live') return noun;
  if (state === 'closed') return 'Applications have closed';
  return `${noun} — see the form`;
}

function RoleCard({
  icon: Icon,
  type,
  title,
  body,
  facts,
  note,
  href,
  kind,
}: {
  icon: typeof GraduationCap;
  type: string;
  title: string;
  body: string;
  facts: { label: string; value: string }[];
  note: { title: string; body: string };
  href: string;
  kind: 'student' | 'household';
}) {
  return (
    <article className="flex flex-col rounded-card border border-line bg-white p-8 shadow-card">
      <div className="flex items-center gap-3">
        <Icon aria-hidden className="h-6 w-6 text-neelam" strokeWidth={1.75} />
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{type}</p>
      </div>
      <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-ink">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{body}</p>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
            <dt className="text-sm text-muted">{fact.label}</dt>
            <dd className="font-semibold text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex-1 rounded-button bg-quartz p-4">
        <p className="text-sm font-semibold text-ink">{note.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{note.body}</p>
      </div>
      <div className="mt-6">
        {state === 'closed' ? (
          <p className="font-semibold text-muted">Applications closed on {recruitment.applicationsClose}.</p>
        ) : (
          <ButtonLink href={href}>{applyLabel(kind)}</ButtonLink>
        )}
      </div>
    </article>
  );
}

export default function PulsePilot() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'PriSEHAT', href: '/prisehat/' },
          { label: 'Pulse', href: '/pulse/' },
          { label: 'Pilot', href: '/pulse/pilot/' },
        ]}
        kicker="Participate in the pilot"
        title="Help shape a more environment-aware city."
        lead={`An ${recruitment.durationWeeks}-week pilot across Mumbai, Bengaluru, Pune and Delhi NCR, with ${recruitment.studentPlaces} student places and ${recruitment.householdPlaces} family households. Participation is unpaid and voluntary.`}
        actions={
          state === 'closed' ? (
            <ButtonLink href="/pulse/">Explore PriSEHAT Pulse</ButtonLink>
          ) : (
            <>
              <ButtonLink href="/pulse/pilot/student/">{applyLabel('student')}</ButtonLink>
              <ButtonLink href="/pulse/pilot/household/" variant="secondary">
                {applyLabel('household')}
              </ButtonLink>
            </>
          )
        }
      />

      <Section className="!py-10">
        <div className="grid gap-5 rounded-card border border-line bg-white p-6 sm:grid-cols-3 sm:p-8">
          {[
            { label: 'Applications close', value: recruitment.applicationsClose, note: recruitment.applicationsCloseCaveat },
            { label: 'Pilot period', value: recruitment.pilotDates, note: 'All four cities' },
            { label: 'Duration', value: `${recruitment.durationWeeks} weeks`, note: `${recruitment.studentHoursPerWeek} a week for students` },
          ].map((item) => (
            <div key={item.label}>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
                <CalendarDays aria-hidden className="h-4 w-4 text-amber" />
                {item.label}
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-ink">{item.value}</p>
              <p className="mt-1 text-sm text-muted">{item.note}</p>
            </div>
          ))}
        </div>
        <MedicalDisclaimer className="mt-6" />
      </Section>

      <Section tone="paper" labelledBy="capacity-title">
        <SectionHead id="capacity-title" kicker="Approved capacity" title={`${totalPlaces} planned places, counted per city.`}>
          Places are allocated per city, not across the pilot as a whole. These are the approved targets, not a live count
          of remaining places.
        </SectionHead>
        <div className="overflow-x-auto rounded-card border border-line bg-white">
          <table className="w-full min-w-[34rem] border-collapse text-left">
            <caption className="border-b border-line px-5 py-4 text-left text-sm leading-relaxed text-muted">
              Approved pilot capacity by city: {recruitment.studentPlacesPerCity} student places and{' '}
              {recruitment.householdPlacesPerCity} household places in each of the four cities.
            </caption>
            <thead>
              <tr className="border-b border-line bg-quartz">
                <th scope="col" className="px-5 py-3 text-sm font-semibold text-ink">
                  City
                </th>
                <th scope="col" className="px-5 py-3 text-sm font-semibold text-ink">
                  Student places
                </th>
                <th scope="col" className="px-5 py-3 text-sm font-semibold text-ink">
                  Household places
                </th>
              </tr>
            </thead>
            <tbody>
              {pulseCities.map((city) => (
                <tr key={city.id} className="border-b border-line">
                  <th scope="row" className="px-5 py-4 font-display text-base font-semibold text-ink">
                    {city.name}
                  </th>
                  <td className="px-5 py-4 text-muted">{city.studentPlaces}</td>
                  <td className="px-5 py-4 text-muted">{city.householdPlaces}</td>
                </tr>
              ))}
              <tr className="bg-quartz">
                <th scope="row" className="px-5 py-4 font-display text-base font-semibold text-ink">
                  Total
                </th>
                <td className="px-5 py-4 font-semibold text-ink">{recruitment.studentPlaces}</td>
                <td className="px-5 py-4 font-semibold text-ink">{recruitment.householdPlaces}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">
          {recruitment.studentPlacesPerCity} per city for students and {recruitment.householdPlacesPerCity} per city for
          households, giving {recruitment.studentPlaces} student places and {recruitment.householdPlaces} family
          households in total.
        </p>
      </Section>

      <Section labelledBy="roles-title">
        <SectionHead id="roles-title" kicker="Two ways to take part" title="Students and family households.">
          The two routes are kept separate throughout, because a household coordinator registers interest for a household
          while a student applies for themselves.
        </SectionHead>
        <div className="grid gap-6 lg:grid-cols-2">
          <RoleCard
            icon={GraduationCap}
            kind="student"
            type="Student participant"
            title="Explore your city. Contribute your perspective."
            body="Take part in a structured, voluntary pilot: explore local environmental context, test the experience and contribute feedback and agreed deliverables."
            facts={[
              { label: 'Places', value: `${recruitment.studentPlaces} students, ${recruitment.studentPlacesPerCity} per city` },
              { label: 'Eligibility', value: `Adults aged ${recruitment.minimumAge} or over` },
              { label: 'Time', value: `${recruitment.studentHoursPerWeek} per week` },
              { label: 'Participation', value: 'Unpaid and voluntary' },
            ]}
            note={{
              title: 'Selection and completion',
              body: 'Selection uses the published criteria below. A completion certificate is based on agreed deliverables and participation requirements; it is not an employment or internship offer.',
            }}
            href="/pulse/pilot/student/"
          />
          <RoleCard
            icon={Home}
            kind="household"
            type="Family household"
            title="Explore your surroundings as a household."
            body="Help test how families understand local environmental information, and share practical feedback on what reads clearly and what does not."
            facts={[
              { label: 'Places', value: `${recruitment.householdPlaces} households, ${recruitment.householdPlacesPerCity} per city` },
              { label: 'Eligibility', value: `Every participant aged ${recruitment.minimumAge} or over` },
              { label: 'Commitment', value: 'Confirmed with selected households' },
              { label: 'Consent', value: 'Each adult opts in independently' },
            ]}
            note={{
              title: 'Interest first, consent later',
              body: 'A coordinator registers the household’s interest. A coordinator cannot consent on behalf of other adults: household size and adult participation are confirmed after selection, and each adult gives their own consent before any of their personal information is collected.',
            }}
            href="/pulse/pilot/household/"
          />
        </div>
      </Section>

      <Section tone="paper" labelledBy="rubric-title">
        <SectionHead id="rubric-title" kicker="Published selection criteria" title="How student applications are assessed.">
          Reviewers assess every student application against these five criteria. The numerical weightings are
          recommendations and have not yet been formally adopted, so they are not published here.
        </SectionHead>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {studentRubric.map((item, i) => (
            <li key={item.criterion} className="rounded-card border border-line bg-white p-6">
              <span aria-hidden className="font-display text-sm font-semibold text-amber">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink">{item.criterion}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
            </li>
          ))}
        </ol>

        <h3 className="mt-14 font-display text-2xl font-semibold tracking-tight text-ink">
          How family households are selected
        </h3>
        <ul className="mt-5 grid max-w-4xl gap-5 sm:grid-cols-2">
          {householdCriteria.map((item) => (
            <li key={item.criterion}>
              <p className="font-semibold text-ink">{item.criterion}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <DarkSection labelledBy="lifecycle-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="text-sm font-semibold text-amber-soft">What happens to your application</p>
            <h2
              id="lifecycle-title"
              className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tightest sm:text-[2.6rem]"
            >
              Applying is not the same as being selected.
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-white/80">
              Submitting an application never automatically creates a place. Every application moves through review, and
              applying does not guarantee selection: places depend on eligibility, assessment against the published
              criteria and city capacity.
            </p>
            <p className="mt-5 max-w-prose leading-relaxed text-white/80">
              You will hear the outcome by email, whichever way it goes. You can withdraw at any point.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {lifecycle.map((stage, i) => (
              <li key={stage} className="rounded-button border border-white/15 bg-white/5 p-4">
                <span aria-hidden className="font-display text-sm text-amber-soft">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="mt-1 block font-display text-base font-semibold">{stage}</span>
              </li>
            ))}
          </ol>
        </div>
      </DarkSection>

      <Section labelledBy="data-title">
        <SectionHead id="data-title" kicker="Data minimisation" title="What we ask for, and what we never ask for.">
          The pilot collects the minimum it needs to assess an application and contact you about it. Communication is by
          authenticated transactional email only; there is no WhatsApp channel for this pilot.
        </SectionHead>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">What we ask for</h3>
            <ul className="mt-5 space-y-3">
              {dataWeAsk.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-muted">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-jade" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">What we never ask for</h3>
            <ul className="mt-5 space-y-3">
              {dataWeNeverAsk.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-muted">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-amber" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <PulseNote className="mt-10">
          Required application consent is separate from optional marketing consent, and neither is ticked for you. Read
          the <TextLink href="/pulse/privacy/">Pulse pilot privacy notice</TextLink> and the{' '}
          <TextLink href="/pulse/terms/">pilot terms</TextLink> before you apply. You can withdraw at any time.
        </PulseNote>
      </Section>

      <Section tone="paper" labelledBy="apply-cta-title">
        <h2 id="apply-cta-title" className="font-display text-3xl font-semibold tracking-tightest text-ink sm:text-4xl">
          Ready to take part?
        </h2>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
          Applications close {recruitment.applicationsClose}, {recruitment.applicationsCloseCaveat}. The pilot runs{' '}
          {recruitment.pilotDates}.
        </p>
        {state === 'closed' ? (
          <p className="mt-8 font-semibold text-ink">Applications for this round have closed.</p>
        ) : (
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/pulse/pilot/student/">{applyLabel('student')}</ButtonLink>
            <ButtonLink href="/pulse/pilot/household/" variant="secondary">
              {applyLabel('household')}
            </ButtonLink>
          </div>
        )}
      </Section>
    </>
  );
}
