import { useState, type FormEvent } from 'react';
import { consents, recruitment } from '../../content/pulse';
import {
  buildConsentRecords,
  newIdempotencyKey,
  submitApplication,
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
 * Adults are asked for as a range, never as people. Names, ages and contact details of
 * other adults are collected later, from those adults themselves — a coordinator cannot
 * consent on their behalf (register sections 2 and 3).
 */
const ADULT_RANGES = ['1 adult (just me)', '2 adults', '3 adults', '4 adults', '5 or more adults', 'Not sure yet'];

const HEARD_FROM = [
  'A Healthrytix website or email',
  'A neighbour, friend or family member',
  'A community or residents’ group',
  'Social media',
  'A news article or newsletter',
  'Somewhere else',
];

const INTEREST_MIN = 60;

function validate(form: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const value = (key: string) => String(form.get(key) ?? '').trim();

  if (!value('coordinatorName')) errors.coordinatorName = 'Enter your full name.';
  if (!EMAIL_RE.test(value('email'))) errors.email = 'Enter an email address like name@example.com. We reply by email only.';
  if (!value('city')) errors.city = 'Choose the pilot city your household is in.';
  if (form.get('confirmedAge') !== 'on')
    errors.confirmedAge = `Tick this to confirm you are ${recruitment.minimumAge} or over. Only adults can take part.`;
  if (!value('adultsRange')) errors.adultsRange = 'Choose roughly how many adults might take part.';
  if (value('interest').length < INTEREST_MIN)
    errors.interest = `Tell us a little more: at least ${INTEREST_MIN} characters.`;
  if (!value('heardFrom')) errors.heardFrom = 'Choose how you heard about the pilot.';
  if (form.get('applicationConsent') !== 'on')
    errors.applicationConsent = 'Tick the required consent so we can register your household’s interest.';

  return errors;
}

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
    if (String(data.get('company') ?? '').trim() || tooFast()) return;

    const found = validate(data);
    setErrors(found);
    setMessage(null);
    if (focusFirstError(form, found)) return;

    const payload: HouseholdApplication = {
      coordinatorName: String(data.get('coordinatorName') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      city: String(data.get('city') ?? ''),
      confirmedAge: true,
      adultsRange: String(data.get('adultsRange') ?? ''),
      interest: String(data.get('interest') ?? '').trim(),
      feedbackWilling: data.get('feedbackWilling') === 'on',
      heardFrom: String(data.get('heardFrom') ?? ''),
    };

    setPending(true);
    const result = await submitApplication(
      'household',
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
                        maxLength={160}
                        hint="The only way we will contact you about this."
                        error={errors.email}
                      />
                      <CitySelect error={errors.city} />
                      <SelectField
                        id="adultsRange"
                        name="adultsRange"
                        label="Roughly how many adults might take part?"
                        required
                        options={ADULT_RANGES}
                        placeholder="Choose a range"
                        hint="A range only. We do not want names, ages or contact details for anyone else."
                        error={errors.adultsRange}
                      />
                      <TextArea
                        id="interest"
                        name="interest"
                        label="What would your household like to understand about your local environment?"
                        required
                        className="sm:col-span-2"
                        hint={`At least ${INTEREST_MIN} characters.`}
                        error={errors.interest}
                      />
                      <SelectField
                        id="heardFrom"
                        name="heardFrom"
                        label="How did you hear about the pilot?"
                        required
                        className="sm:col-span-2"
                        options={HEARD_FROM}
                        placeholder="Choose one"
                        error={errors.heardFrom}
                      />
                      <div className="space-y-4 sm:col-span-2">
                        <CheckboxField id="confirmedAge" name="confirmedAge" error={errors.confirmedAge}>
                          I confirm I am {recruitment.minimumAge} or over.
                        </CheckboxField>
                        <CheckboxField id="feedbackWilling" name="feedbackWilling">
                          Our household would be willing to share practical feedback on how the information reads and
                          works. (Optional)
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
