import { useState, type FormEvent } from 'react';
import {
  TEXT_MAX,
  TEXT_MIN,
  consentPayload,
  consents,
  householdAvailabilityOptions,
  howHeardOptions,
  recruitment,
} from '../../content/pulse';
import {
  newIdempotencyKey,
  submitApplication,
  type CityId,
  type HouseholdApplication,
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
  NumberInput,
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

/**
 * Adults are asked for as a count, never as people. Names, ages and contact details of
 * other adults are collected later, from those adults themselves — a coordinator cannot
 * consent on their behalf (register sections 2 and 3). The backend rejects anything more.
 */
const ADULTS_MIN = 1;
const ADULTS_MAX = 12;

const PHONE_RE = /^(\+91[-\s]?)?[6-9]\d{9}$|^\+\d{8,15}$/;

function validate(form: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const value = (key: string) => String(form.get(key) ?? '').trim();

  if (value('coordinatorName').length < 2) errors.coordinatorName = 'Enter your full name.';
  if (!EMAIL_RE.test(value('email'))) errors.email = 'Enter an email address like name@example.com.';
  const phone = value('phone').replace(/[\s()-]/g, '');
  if (phone && !PHONE_RE.test(phone))
    errors.phone = 'Enter a 10-digit Indian mobile number, or a number with its country code, or leave this blank.';
  if (!value('city')) errors.city = 'Choose the pilot city your household is in.';
  if (form.get('coordinatorIsAdult') !== 'on')
    errors.coordinatorIsAdult = `Tick this to confirm you are ${recruitment.minimumAge} or over. Only adults can take part.`;
  if (value('locality').length < 2) errors.locality = 'Enter your neighbourhood or ward. We do not want a full address.';
  const adults = Number(value('adultsInHouseholdEstimate'));
  if (!Number.isInteger(adults) || adults < ADULTS_MIN || adults > ADULTS_MAX)
    errors.adultsInHouseholdEstimate = `Enter a whole number between ${ADULTS_MIN} and ${ADULTS_MAX}. A count only, not names.`;
  if (value('interest').length < TEXT_MIN) errors.interest = `Tell us a little more: at least ${TEXT_MIN} characters.`;
  if (!value('availability')) errors.availability = 'Choose when your household could usually take part.';
  if (form.get('willingToGiveFeedback') !== 'on')
    errors.willingToGiveFeedback =
      'Tick this to confirm your household is willing to give product feedback. It is one of the approved selection conditions.';
  if (form.get('applicationConsent') !== 'on')
    errors.applicationConsent = 'Tick the required consent so we can register your household\u2019s interest.';

  return errors;
}

/** Maps a backend field path onto the input that carries it. */
const FIELD_TO_INPUT: Record<string, string> = { consents: 'applicationConsent' };

export default function HouseholdApply() {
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
    if (String(data.get('website') ?? '').trim() || tooFast()) return;

    const found = validate(data);
    setErrors(found);
    setMessage(null);
    if (focusFirstError(form, found)) return;

    const payload: HouseholdApplication = {
      city: String(data.get('city') ?? '') as CityId,
      coordinatorName: String(data.get('coordinatorName') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      coordinatorIsAdult: true,
      locality: String(data.get('locality') ?? '').trim(),
      adultsInHouseholdEstimate: Number(String(data.get('adultsInHouseholdEstimate') ?? '')),
      interest: String(data.get('interest') ?? '').trim(),
      availability: String(data.get('availability') ?? ''),
      willingToGiveFeedback: true,
    };
    const phone = String(data.get('phone') ?? '').replace(/[\s()-]/g, '');
    if (phone) payload.phone = phone;

    setPending(true);
    const result = await submitApplication(
      'household',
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
          { label: 'Household interest', href: '/pulse/pilot/household/' },
        ]}
        kicker="Family household"
        title="Register your household’s interest."
        lead={`${recruitment.householdPlaces} households across four cities, ${recruitment.householdPlacesPerCity} per city. This is an expression of interest, not an application on behalf of your household: a coordinator cannot consent on behalf of other adults.`}
      />

      <Section labelledBy="household-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="household-title" className="font-display text-2xl font-semibold tracking-tight text-ink">
              How household participation works
            </h2>
            <ol className="mt-5 space-y-4 leading-relaxed text-muted">
              {[
                'An adult coordinator registers the household’s interest using this form.',
                'We record that interest. It is not consent for anyone else in the household.',
                'If your household is selected, we email the coordinator.',
                'We then confirm with you how many adults would take part and what the commitment involves.',
                'Each of those adults is contacted separately and gives their own consent before any of their personal information is collected.',
              ].map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span aria-hidden className="font-display text-sm font-semibold text-neelam">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <MedicalDisclaimer className="mt-8" />
          </aside>

          <div>
            {reference ? (
              <Confirmation reference={reference} kind="household" />
            ) : state === 'closed' ? (
              <ClosedPanel />
            ) : (
              <>
                {state === 'opening-soon' && <OpeningSoonNotice />}
                <form
                  noValidate
                  onSubmit={onSubmit}
                  aria-labelledby="household-form-heading"
                  className="relative mt-8 rounded-card border border-line bg-paper p-6 sm:p-10"
                >
                  <h2 id="household-form-heading" className="font-display text-2xl font-semibold tracking-tight text-ink">
                    Household expression of interest
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted">
                    Fill this in about yourself only. Do not give us anyone else’s name, age or contact details.
                  </p>
                  <Honeypot />
                  <fieldset disabled={state !== 'live'} className="mt-8 border-0 p-0">
                    <legend className="sr-only">Your household’s interest</legend>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <TextInput
                        id="coordinatorName"
                        name="coordinatorName"
                        label="Your full name"
                        required
                        autoComplete="name"
                        maxLength={120}
                        hint="You are the household coordinator for this expression of interest."
                        error={errors.coordinatorName}
                      />
                      <TextInput
                        id="email"
                        name="email"
                        label="Your email address"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={254}
                        hint="How we will contact you about this."
                        error={errors.email}
                      />
                      <TextInput
                        id="phone"
                        name="phone"
                        label="Your mobile number"
                        type="tel"
                        autoComplete="tel"
                        maxLength={20}
                        hint="Optional, and only used if we cannot reach you by email. Never for marketing, and there is no WhatsApp channel for this pilot."
                        error={errors.phone}
                      />
                      <CitySelect error={errors.city} />
                      <TextInput
                        id="locality"
                        name="locality"
                        label="Your neighbourhood or ward"
                        required
                        maxLength={120}
                        hint="A neighbourhood or ward name only. Do not give us a full address."
                        error={errors.locality}
                      />
                      <NumberInput
                        id="adultsInHouseholdEstimate"
                        name="adultsInHouseholdEstimate"
                        label="How many adults might take part?"
                        required
                        min={ADULTS_MIN}
                        max={ADULTS_MAX}
                        hint="A count only, including you. We do not want names, ages or contact details for anyone else."
                        error={errors.adultsInHouseholdEstimate}
                      />
                      <SelectField
                        id="availability"
                        name="availability"
                        label="When could your household usually take part?"
                        required
                        options={householdAvailabilityOptions}
                        placeholder="Choose one"
                        error={errors.availability}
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
                        id="interest"
                        name="interest"
                        label="What would your household like to understand about your local environment?"
                        required
                        className="sm:col-span-2"
                        maxLength={TEXT_MAX}
                        hint={`At least ${TEXT_MIN} characters.`}
                        error={errors.interest}
                      />
                      <div className="space-y-4 sm:col-span-2">
                        <CheckboxField id="coordinatorIsAdult" name="coordinatorIsAdult" error={errors.coordinatorIsAdult}>
                          I confirm I am {recruitment.minimumAge} or over.
                        </CheckboxField>
                        <CheckboxField
                          id="willingToGiveFeedback"
                          name="willingToGiveFeedback"
                          error={errors.willingToGiveFeedback}
                        >
                          Our household is willing to share practical feedback on how the information reads and works.
                        </CheckboxField>
                      </div>
                      <div className="sm:col-span-2">
                        <ConsentBlock errors={errors} extra={consents.householdAcknowledgement} />
                      </div>
                    </div>
                  </fieldset>

                  <SubmitPanel state={state} pending={pending} label="Register our interest" />
                  <SubmissionStatus message={message} pending={pending} />
                </form>

                <PulseNote className="mt-8">
                  We ask for nothing we do not need. No Aadhaar number, no PAN, no date of birth, no postal address, no
                  health information, no biometrics and no wearable data — and nothing at all about anyone other than
                  you. See{' '}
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
