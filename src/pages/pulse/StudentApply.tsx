import { useState, type FormEvent } from 'react';
import {
  TEXT_MAX,
  TEXT_MIN,
  academicDisciplineOptions,
  consentPayload,
  howHeardOptions,
  recruitment,
  weeklyAvailabilityOptions,
  yearOfStudyOptions,
} from '../../content/pulse';
import {
  newIdempotencyKey,
  submitApplication,
  type CityId,
  type StudentApplication,
} from '../../lib/pulse-api';
import { PageHero, Section } from '../../components/ui';
import { MedicalDisclaimer, PulseNote } from '../../components/pulse/PulseBits';
import {
  CheckboxField,
  CitySelect,
  ClosedPanel,
  Confirmation,
  ConsentBlock,
  EMAIL_RE,
  Honeypot,
  OpeningSoonNotice,
  SelectField,
  SubmissionStatus,
  SubmitPanel,
  TextArea,
  TextInput,
  focusFirstError,
  useFillTimer,
  useFirstTouchAttribution,
  type FieldErrors,
} from '../../components/pulse/PulseForm';

const PHONE_RE = /^(\+91[-\s]?)?[6-9]\d{9}$|^\+\d{8,15}$/;

function validate(form: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const value = (key: string) => String(form.get(key) ?? '').trim();

  if (value('fullName').length < 2) errors.fullName = 'Enter your full name.';
  if (!EMAIL_RE.test(value('email'))) errors.email = 'Enter an email address like name@example.com.';
  if (!PHONE_RE.test(value('phone').replace(/[\s()-]/g, '')))
    errors.phone = 'Enter a 10-digit Indian mobile number, or a number with its country code.';
  if (!value('city')) errors.city = 'Choose the pilot city you would take part in.';
  if (form.get('ageEligible18Plus') !== 'on')
    errors.ageEligible18Plus = `Tick this to confirm you are ${recruitment.minimumAge} or over. The pilot is open to adults only.`;
  if (value('institution').length < 2) errors.institution = 'Tell us where you study, or last studied.';
  if (value('programme').length < 2) errors.programme = 'Tell us which course or programme you are on.';
  if (!value('yearOfStudy')) errors.yearOfStudy = 'Choose your year of study.';
  if (!value('academicDiscipline')) errors.academicDiscipline = 'Choose the field closest to your subject.';
  if (!value('weeklyAvailabilityHours')) errors.weeklyAvailabilityHours = 'Choose how much time you can give each week.';
  if (value('motivation').length < TEXT_MIN)
    errors.motivation = `Tell us a little more: at least ${TEXT_MIN} characters.`;
  if (value('climateHealthInterest').length < TEXT_MIN)
    errors.climateHealthInterest = `Tell us a little more: at least ${TEXT_MIN} characters.`;
  if (form.get('applicationConsent') !== 'on')
    errors.applicationConsent = 'Tick the required consent so we can assess your application.';

  return errors;
}

/** Maps a backend field path onto the input that carries it. */
const FIELD_TO_INPUT: Record<string, string> = {
  consents: 'applicationConsent',
  ageEligible18Plus: 'ageEligible18Plus',
};

export default function StudentApply() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  useFirstTouchAttribution();
  const { tooFast } = useFillTimer();

  const state = recruitment.state;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state !== 'live' || pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    // Bot friction. A filled honeypot or an instant submission is dropped without
    // telling the sender why. Real protection is server-side.
    if (String(data.get('website') ?? '').trim() || tooFast()) return;

    const found = validate(data);
    setErrors(found);
    setMessage(null);
    if (focusFirstError(form, found)) return;

    const payload: StudentApplication = {
      city: String(data.get('city') ?? '') as CityId,
      fullName: String(data.get('fullName') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      phone: String(data.get('phone') ?? '').replace(/[\s()-]/g, ''),
      ageEligible18Plus: true,
      institution: String(data.get('institution') ?? '').trim(),
      programme: String(data.get('programme') ?? '').trim(),
      yearOfStudy: String(data.get('yearOfStudy') ?? ''),
      academicDiscipline: String(data.get('academicDiscipline') ?? ''),
      weeklyAvailabilityHours: String(data.get('weeklyAvailabilityHours') ?? ''),
      motivation: String(data.get('motivation') ?? '').trim(),
      climateHealthInterest: String(data.get('climateHealthInterest') ?? '').trim(),
    };
    const priorExperience = String(data.get('priorExperience') ?? '').trim();
    if (priorExperience) payload.priorExperience = priorExperience;
    const howHeard = String(data.get('howHeard') ?? '');
    if (howHeard) payload.howHeard = howHeard;

    setPending(true);
    const result = await submitApplication(
      'student',
      payload,
      consentPayload(data.get('marketingConsent') === 'on'),
      newIdempotencyKey(),
    );
    setPending(false);

    if (result.ok) {
      setReference(result.reference);
      return;
    }
    if (result.kind === 'field') {
      // The backend names fields by their request-body path; a few map onto a different input.
      const mapped: FieldErrors = {};
      for (const [field, text] of Object.entries(result.errors)) mapped[FIELD_TO_INPUT[field] ?? field] = text;
      setErrors(mapped);
      setMessage(result.message);
      focusFirstError(form, mapped);
      return;
    }
    setMessage(result.message);
  }

  return (
    <>
      <PageHero
        crumbs={[
          { label: 'PriSEHAT', href: '/prisehat/' },
          { label: 'Pulse', href: '/pulse/' },
          { label: 'Pilot', href: '/pulse/pilot/' },
          { label: 'Student application', href: '/pulse/pilot/student/' },
        ]}
        kicker="Student participant"
        title="Apply as a student participant."
        lead={`${recruitment.studentPlaces} places across four cities, ${recruitment.studentPlacesPerCity} per city. ${recruitment.studentHoursPerWeek} a week for ${recruitment.durationWeeks} weeks, unpaid and voluntary. Applications close ${recruitment.applicationsClose}, ${recruitment.applicationsCloseCaveat}.`}
      />

      <Section labelledBy="apply-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="apply-title" className="font-display text-2xl font-semibold tracking-tight text-ink">
              Before you apply
            </h2>
            <ul className="mt-5 space-y-4 leading-relaxed text-muted">
              <li className="flex gap-3">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-amber" />
                <span>
                  You must be <strong className="font-semibold text-ink">{recruitment.minimumAge} or over</strong> and
                  based in one of the four pilot cities.
                </span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-amber" />
                <span>
                  Participation is <strong className="font-semibold text-ink">unpaid and voluntary</strong>. A completion
                  certificate is based on agreed deliverables and participation requirements; it is{' '}
                  <strong className="font-semibold text-ink">not an employment or internship offer</strong>.
                </span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-amber" />
                <span>
                  The commitment is {recruitment.studentHoursPerWeek} each week, across the whole pilot:{' '}
                  {recruitment.pilotDates}.
                </span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-amber" />
                <span>We contact you by email. Your mobile number is used only if email to you fails, never for marketing, and there is no WhatsApp channel.</span>
              </li>
            </ul>
            <MedicalDisclaimer className="mt-8" />
          </aside>

          <div>
            {reference ? (
              <Confirmation reference={reference} kind="student" />
            ) : state === 'closed' ? (
              <ClosedPanel />
            ) : (
              <>
                {state === 'opening-soon' && <OpeningSoonNotice />}
                <form
                  noValidate
                  onSubmit={onSubmit}
                  aria-labelledby="form-heading"
                  className="relative mt-8 rounded-card border border-line bg-paper p-6 sm:p-10"
                >
                  <h2 id="form-heading" className="font-display text-2xl font-semibold tracking-tight text-ink">
                    Student application
                  </h2>
                  <Honeypot />
                  <fieldset disabled={state !== 'live'} className="mt-8 border-0 p-0">
                    <legend className="sr-only">Your application</legend>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <TextInput
                        id="fullName"
                        name="fullName"
                        label="Full name"
                        required
                        autoComplete="name"
                        maxLength={120}
                        error={errors.fullName}
                      />
                      <TextInput
                        id="email"
                        name="email"
                        label="Email address"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={254}
                        hint="How we will contact you about this application."
                        error={errors.email}
                      />
                      <TextInput
                        id="phone"
                        name="phone"
                        label="Mobile number"
                        type="tel"
                        required
                        autoComplete="tel"
                        maxLength={20}
                        hint="Used only if we cannot reach you by email about your application. Never for marketing, and there is no WhatsApp channel for this pilot."
                        error={errors.phone}
                      />
                      <CitySelect error={errors.city} />
                      <TextInput
                        id="institution"
                        name="institution"
                        label="Where you study, or last studied"
                        required
                        maxLength={160}
                        error={errors.institution}
                      />
                      <TextInput
                        id="programme"
                        name="programme"
                        label="Your course or programme"
                        required
                        maxLength={160}
                        error={errors.programme}
                      />
                      <SelectField
                        id="yearOfStudy"
                        name="yearOfStudy"
                        label="Year of study"
                        required
                        options={yearOfStudyOptions}
                        placeholder="Choose one"
                        error={errors.yearOfStudy}
                      />
                      <SelectField
                        id="academicDiscipline"
                        name="academicDiscipline"
                        label="Field of study"
                        required
                        options={academicDisciplineOptions}
                        placeholder="Choose the closest"
                        hint="Asked because academic-background diversity across each city cohort is one of the published selection criteria."
                        error={errors.academicDiscipline}
                      />
                      <SelectField
                        id="weeklyAvailabilityHours"
                        name="weeklyAvailabilityHours"
                        label="Time you can give each week"
                        required
                        options={weeklyAvailabilityOptions}
                        placeholder="Choose one"
                        hint={`The pilot commitment is ${recruitment.studentHoursPerWeek} a week.`}
                        error={errors.weeklyAvailabilityHours}
                      />
                      <SelectField
                        id="howHeard"
                        name="howHeard"
                        label="How did you hear about the pilot?"
                        options={howHeardOptions}
                        placeholder="Choose one"
                        error={errors.howHeard}
                      />
                      <TextArea
                        id="motivation"
                        name="motivation"
                        label="Why do you want to take part?"
                        required
                        className="sm:col-span-2"
                        maxLength={TEXT_MAX}
                        hint={`At least ${TEXT_MIN} characters. Be specific: what would you want to find out about your city?`}
                        error={errors.motivation}
                      />
                      <TextArea
                        id="climateHealthInterest"
                        name="climateHealthInterest"
                        label="What draws you to climate and health?"
                        required
                        rows={4}
                        className="sm:col-span-2"
                        maxLength={TEXT_MAX}
                        hint={`At least ${TEXT_MIN} characters.`}
                        error={errors.climateHealthInterest}
                      />
                      <TextArea
                        id="priorExperience"
                        name="priorExperience"
                        label="Any relevant experience so far"
                        rows={3}
                        className="sm:col-span-2"
                        maxLength={TEXT_MAX}
                        hint="Optional. Volunteering, projects, coursework, anything you think is relevant."
                        error={errors.priorExperience}
                      />
                      <div className="space-y-4 sm:col-span-2">
                        <CheckboxField id="ageEligible18Plus" name="ageEligible18Plus" error={errors.ageEligible18Plus}>
                          I confirm I am {recruitment.minimumAge} or over.
                        </CheckboxField>
                      </div>
                      <div className="sm:col-span-2">
                        <ConsentBlock errors={errors} />
                      </div>
                    </div>
                  </fieldset>

                  <SubmitPanel state={state} pending={pending} label="Submit my application" />
                  <SubmissionStatus message={message} pending={pending} />
                </form>

                <PulseNote className="mt-8">
                  We ask for nothing we do not need. No Aadhaar number, no PAN, no date of birth, no postal address, no
                  health information, no biometrics and no wearable data. See{' '}
                  <a href="/pulse/privacy/" className="font-semibold text-neelam underline underline-offset-4">
                    what we collect and why
                  </a>
                  .
                </PulseNote>
              </>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
