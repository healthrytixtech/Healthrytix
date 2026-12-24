import { useState, type FormEvent } from 'react';
import { recruitment } from '../../content/pulse';
import {
  buildConsentRecords,
  newIdempotencyKey,
  submitApplication,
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

const HEARD_FROM = [
  'A Healthrytix website or email',
  'My college or university',
  'A teacher, mentor or colleague',
  'Social media',
  'A friend or family member',
  'A news article or newsletter',
  'Somewhere else',
];

const MOTIVATION_MIN = 80;

function validate(form: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const value = (key: string) => String(form.get(key) ?? '').trim();

  if (!value('fullName')) errors.fullName = 'Enter your full name.';
  if (!EMAIL_RE.test(value('email'))) errors.email = 'Enter an email address like name@example.com. We reply by email only.';
  if (!value('city')) errors.city = 'Choose the pilot city you would take part in.';
  if (form.get('confirmedAge') !== 'on')
    errors.confirmedAge = `Tick this to confirm you are ${recruitment.minimumAge} or over. The pilot is open to adults only.`;
  if (!value('institution')) errors.institution = 'Tell us where you study, or last studied.';
  if (!value('fieldOfStudy')) errors.fieldOfStudy = 'Tell us your subject or field of study.';
  if (form.get('confirmedHours') !== 'on')
    errors.confirmedHours = `Tick this to confirm you can give ${recruitment.studentHoursPerWeek} a week for ${recruitment.durationWeeks} weeks.`;
  if (value('motivation').length < MOTIVATION_MIN)
    errors.motivation = `Tell us a little more: at least ${MOTIVATION_MIN} characters.`;
  if (!value('climateHealthInterest')) errors.climateHealthInterest = 'Tell us what draws you to climate and health.';
  if (!value('heardFrom')) errors.heardFrom = 'Choose how you heard about the pilot.';
  if (form.get('applicationConsent') !== 'on')
    errors.applicationConsent = 'Tick the required consent so we can assess your application.';

  return errors;
}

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
    if (String(data.get('company') ?? '').trim() || tooFast()) return;

    const found = validate(data);
    setErrors(found);
    setMessage(null);
    if (focusFirstError(form, found)) return;

    const payload: StudentApplication = {
      fullName: String(data.get('fullName') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      city: String(data.get('city') ?? ''),
      confirmedAge: true,
      institution: String(data.get('institution') ?? '').trim(),
      fieldOfStudy: String(data.get('fieldOfStudy') ?? '').trim(),
      confirmedHours: true,
      motivation: String(data.get('motivation') ?? '').trim(),
      climateHealthInterest: String(data.get('climateHealthInterest') ?? '').trim(),
      heardFrom: String(data.get('heardFrom') ?? ''),
    };

    setPending(true);
    const result = await submitApplication(
      'student',
      payload,
      buildConsentRecords(true, data.get('marketingConsent') === 'on'),
      newIdempotencyKey(),
    );
    setPending(false);

    if (result.ok) {
      setReference(result.reference);
      return;
    }
    if (result.kind === 'field') {
      setErrors(result.errors);
      setMessage(result.message);
      focusFirstError(form, result.errors);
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
                <span>We contact you by email only. We do not ask for a phone number and there is no WhatsApp channel.</span>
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
                        maxLength={160}
                        hint="The only way we will contact you about this application."
                        error={errors.email}
                      />
                      <CitySelect error={errors.city} />
                      <SelectField
                        id="heardFrom"
                        name="heardFrom"
                        label="How did you hear about the pilot?"
                        required
                        options={HEARD_FROM}
                        placeholder="Choose one"
                        error={errors.heardFrom}
                      />
                      <TextInput
                        id="institution"
                        name="institution"
                        label="Where you study, or last studied"
                        required
                        maxLength={160}
                        error={errors.institution}
                      />
                      <TextInput
                        id="fieldOfStudy"
                        name="fieldOfStudy"
                        label="Your subject or field of study"
                        required
                        maxLength={120}
                        hint="Asked because one of the published selection criteria is academic-background diversity across each city cohort."
                        error={errors.fieldOfStudy}
                      />
                      <TextArea
                        id="motivation"
                        name="motivation"
                        label="Why do you want to take part?"
                        required
                        className="sm:col-span-2"
                        hint={`At least ${MOTIVATION_MIN} characters. Be specific: what would you want to find out about your city?`}
                        error={errors.motivation}
                      />
                      <TextArea
                        id="climateHealthInterest"
                        name="climateHealthInterest"
                        label="What draws you to climate and health?"
                        required
                        rows={4}
                        className="sm:col-span-2"
                        error={errors.climateHealthInterest}
                      />
                      <div className="space-y-4 sm:col-span-2">
                        <CheckboxField id="confirmedAge" name="confirmedAge" error={errors.confirmedAge}>
                          I confirm I am {recruitment.minimumAge} or over.
                        </CheckboxField>
                        <CheckboxField id="confirmedHours" name="confirmedHours" error={errors.confirmedHours}>
                          I can give {recruitment.studentHoursPerWeek} a week for {recruitment.durationWeeks} weeks, and I
                          understand that participation is unpaid and voluntary.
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
