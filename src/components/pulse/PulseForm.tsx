import { useEffect, useRef, type ReactElement, type ReactNode } from 'react';
import { CheckCircle2, Clock, Lock } from 'lucide-react';
import { company } from '../../content/site';
import { consents, pulseCities, recruitment, type RecruitmentState } from '../../content/pulse';
import { captureAttribution } from '../../lib/pulse-api';
import { TextLink, cx } from '../ui';

export type FieldErrors = Record<string, string>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Same error colour as the existing Contact form, so errors read the same site-wide. */
const ERROR_COLOUR = 'text-[#B42318]';
const ERROR_BORDER = 'border-[#B42318]';

const controlClass =
  'mt-2 block w-full rounded-button border bg-white px-4 py-3 text-ink placeholder:text-mica-muted focus:border-neelam focus:outline-none focus:ring-2 focus:ring-neelam/40 disabled:cursor-not-allowed disabled:bg-quartz disabled:text-muted';

/**
 * Captures campaign attribution once, after mount.
 *
 * In an effect, never at module scope or in render: every route here is pre-rendered in
 * Node by scripts/prerender.mjs, where `window` does not exist.
 */
export function useFirstTouchAttribution(): void {
  useEffect(() => {
    captureAttribution();
  }, []);
}

/** Milliseconds a genuine applicant needs before submitting. Cheap bot friction only. */
export const MIN_FILL_MS = 2500;

/** Records mount time so the submit handler can reject an instant submission. */
export function useFillTimer(): { tooFast: () => boolean } {
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);
  return { tooFast: () => mountedAt.current > 0 && Date.now() - mountedAt.current < MIN_FILL_MS };
}

export function focusFirstError(form: HTMLFormElement, errors: FieldErrors): boolean {
  const first = Object.keys(errors)[0];
  if (!first) return false;
  const control = form.querySelector<HTMLElement>(`[name="${first}"]`);
  control?.focus();
  control?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  return true;
}

export function Field({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}): ReactElement {
  return (
    <div className={className}>
      <label htmlFor={id} className="font-medium text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-muted">(required)</span>
        ) : (
          <span className="ml-1 font-normal text-muted">(optional)</span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm leading-relaxed text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className={cx('mt-2 text-sm font-medium', ERROR_COLOUR)}>
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: boolean) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined;
}

export function TextInput({
  id,
  name,
  label,
  hint,
  error,
  required,
  type = 'text',
  autoComplete,
  maxLength,
  className,
}: {
  id: string;
  name: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  type?: 'text' | 'email' | 'tel';
  autoComplete?: string;
  maxLength?: number;
  className?: string;
}): ReactElement {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, !!hint)}
        className={cx(controlClass, error ? ERROR_BORDER : 'border-line')}
      />
    </Field>
  );
}

export function TextArea({
  id,
  name,
  label,
  hint,
  error,
  required,
  rows = 5,
  maxLength = 1500,
  className,
}: {
  id: string;
  name: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  rows?: number;
  maxLength?: number;
  className?: string;
}): ReactElement {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <textarea
        id={id}
        name={name}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, !!hint)}
        className={cx(controlClass, error ? ERROR_BORDER : 'border-line')}
      />
    </Field>
  );
}

export function SelectField({
  id,
  name,
  label,
  hint,
  error,
  required,
  options,
  placeholder,
  className,
}: {
  id: string;
  name: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  /** `value` is the machine value the backend's enum accepts; `label` is what a person reads. */
  options: { value: string; label: string }[];
  placeholder: string;
  className?: string;
}): ReactElement {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <select
        id={id}
        name={name}
        defaultValue=""
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, !!hint)}
        className={cx(controlClass, error ? ERROR_BORDER : 'border-line')}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function NumberInput({
  id,
  name,
  label,
  hint,
  error,
  required,
  min,
  max,
  className,
}: {
  id: string;
  name: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  min: number;
  max: number;
  className?: string;
}): ReactElement {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <input
        id={id}
        name={name}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={1}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, !!hint)}
        className={cx(controlClass, error ? ERROR_BORDER : 'border-line')}
      />
    </Field>
  );
}

export function CitySelect({ error }: { error?: string }): ReactElement {
  return (
    <SelectField
      id="city"
      name="city"
      label="Pilot city"
      required
      hint="The pilot runs in these four cities only. Places are counted per city."
      error={error}
      options={pulseCities.map((c) => ({ value: c.id, label: c.name }))}
      placeholder="Choose your pilot city"
    />
  );
}

export function CheckboxField({
  id,
  name,
  error,
  children,
  className,
}: {
  id: string;
  name: string;
  error?: string;
  children: ReactNode;
  className?: string;
}): ReactElement {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-start gap-3 leading-relaxed text-ink">
        <input
          id={id}
          name={name}
          type="checkbox"
          defaultChecked={false}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-5 w-5 shrink-0 rounded border-line accent-neelam"
        />
        <span>{children}</span>
      </label>
      {error && (
        <p id={`${id}-error`} className={cx('mt-2 pl-8 text-sm font-medium', ERROR_COLOUR)}>
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * The two consents, always in this order and never bundled.
 *
 * Application consent is required and starts unticked; marketing consent is a separate,
 * optional, unticked choice that has no bearing on the application (register section 5).
 * The exact wording comes from src/content/pulse.ts and is versioned, because the backend
 * stores the text and version it was given alongside the applicant record.
 */
export function ConsentBlock({ errors, extra }: { errors: FieldErrors; extra?: string }): ReactElement {
  return (
    <fieldset className="rounded-card border border-line bg-white p-6">
      <legend className="px-2 font-display text-lg font-semibold text-ink">Consent</legend>
      <CheckboxField id="applicationConsent" name="applicationConsent" error={errors.applicationConsent}>
        <span className="font-medium">Required.</span> {consents.application.text}
      </CheckboxField>
      {extra && <p className="mt-3 rounded-button bg-neelam-tint p-4 text-sm leading-relaxed text-muted">{extra}</p>}
      <p className="mt-3 pl-8 text-sm leading-relaxed text-muted">
        Read the <TextLink href="/pulse/privacy/">Pulse pilot privacy notice</TextLink> and the{' '}
        <TextLink href="/pulse/terms/">pilot terms</TextLink> before you tick this.
      </p>
      <hr className="my-6 border-line" />
      <CheckboxField id="marketingConsent" name="marketingConsent">
        <span className="font-medium">Optional.</span> {consents.marketing.text}
      </CheckboxField>
      <p className="mt-3 pl-8 text-sm leading-relaxed text-muted">
        Leaving this unticked has no effect on your application. We do not bundle the two.
      </p>
    </fieldset>
  );
}

/**
 * A field no human fills in. Hidden from assistive technology and from the tab order, so
 * a screen-reader user never meets it. Cheap bot friction; the real bot protection is
 * server-side (register section 4).
 */
export function Honeypot(): ReactElement {
  return (
    <div aria-hidden className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden">
      <label htmlFor="pulse-website-field">Website (leave this field empty)</label>
      <input id="pulse-website-field" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function OpeningSoonNotice(): ReactElement {
  return (
    <aside className="flex gap-3 rounded-card border border-amber/40 bg-amber-soft p-6 text-ink">
      <Clock aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-amber-hover" />
      <div className="leading-relaxed">
        <p className="font-display text-lg font-semibold">Applications open soon.</p>
        <p className="mt-2">
          The form below shows exactly what we will ask, so you can read the questions and the consent wording before
          applications open. It does not accept submissions yet.
        </p>
        <p className="mt-2">
          Applications close <strong>{recruitment.applicationsClose}</strong>, {recruitment.applicationsCloseCaveat}. The
          opening date is still being confirmed. Email{' '}
          <a href={`mailto:${company.email}?subject=PriSEHAT%20Pulse%20pilot`} className="font-semibold underline underline-offset-4">
            {company.email}
          </a>{' '}
          to be told when it opens.
        </p>
      </div>
    </aside>
  );
}

export function ClosedPanel(): ReactElement {
  return (
    <aside className="rounded-card border border-line bg-quartz p-8">
      <Lock aria-hidden className="h-6 w-6 text-neelam" />
      <h2 className="mt-4 font-display text-2xl font-semibold text-ink">Applications have closed.</h2>
      <p className="mt-3 max-w-prose leading-relaxed text-muted">
        Applications for the PriSEHAT Pulse pilot closed on {recruitment.applicationsClose}. The pilot runs from{' '}
        {recruitment.pilotDates}.
      </p>
      <p className="mt-3 max-w-prose leading-relaxed text-muted">
        Email{' '}
        <a href={`mailto:${company.email}?subject=PriSEHAT%20Pulse%20pilot`} className="font-semibold text-neelam underline underline-offset-4">
          {company.email}
        </a>{' '}
        to hear about future rounds, or explore the product at{' '}
        <TextLink href="/pulse/">PriSEHAT Pulse</TextLink>.
      </p>
    </aside>
  );
}

/**
 * The submit control.
 *
 * Outside the `live` state there is no enabled submit button at all, so no amount of
 * clicking can reach the network.
 */
export function SubmitPanel({
  state,
  pending,
  label,
}: {
  state: RecruitmentState;
  pending: boolean;
  label: string;
}): ReactElement {
  if (state !== 'live') {
    return (
      <div className="mt-8">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="inline-flex min-h-12 cursor-not-allowed items-center rounded-button bg-quartz px-6 font-semibold text-muted ring-1 ring-inset ring-line"
        >
          {label}
        </button>
        <p className="mt-3 text-sm text-muted">Applications are not open yet, so this form cannot be submitted.</p>
      </div>
    );
  }
  return (
    <div className="mt-8">
      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 items-center rounded-button bg-amber px-6 font-semibold text-[#1B1B1B] transition-colors hover:bg-amber-hover hover:text-white disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? 'Sending your application…' : label}
      </button>
      <p className="mt-3 text-sm text-muted">
        Applying does not guarantee a place. Places are subject to eligibility, review against the published criteria and
        city capacity.
      </p>
    </div>
  );
}

/**
 * Replaces the form in place on success.
 *
 * The site has no client-side router, so navigating away would lose the application
 * reference the backend just issued. The reference is only ever the backend's; it is
 * never generated here.
 */
export function Confirmation({ reference, kind }: { reference: string; kind: 'student' | 'household' }): ReactElement {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="rounded-card border border-jade/30 bg-jade-soft p-8">
      <CheckCircle2 aria-hidden className="h-7 w-7 text-jade" />
      <h2 ref={headingRef} tabIndex={-1} className="mt-4 font-display text-2xl font-semibold text-ink outline-none">
        {kind === 'student' ? 'Your application has been received.' : 'Your household’s interest has been registered.'}
      </h2>
      <p className="mt-4 leading-relaxed text-ink">Your application reference is</p>
      <p className="mt-2 break-all rounded-button border border-jade/30 bg-white px-4 py-3 font-display text-xl font-semibold text-ink">
        {reference}
      </p>
      <p className="mt-4 max-w-prose leading-relaxed text-muted">
        Keep this reference. Quote it in any email about your application. A confirmation is on its way to the email
        address you gave us; if it does not arrive, check your spam folder before contacting us.
      </p>

      <h3 className="mt-8 font-display text-lg font-semibold text-ink">What happens next</h3>
      <ol className="mt-3 max-w-prose list-decimal space-y-2 pl-5 leading-relaxed text-muted">
        <li>Your application joins the review queue. Submitting it does not create a place.</li>
        {kind === 'student' ? (
          <li>Reviewers assess it against the published selection criteria.</li>
        ) : (
          <li>We may email you to confirm how many adults would take part and what the commitment involves.</li>
        )}
        <li>
          You will receive a decision by email — selected, waitlisted, not selected, or a request for more information.
        </li>
        {kind === 'household' && (
          <li>
            If your household is selected, every adult who takes part is contacted separately and gives their own consent
            before any of their personal information is collected.
          </li>
        )}
      </ol>

      <p className="mt-8 max-w-prose text-sm leading-relaxed text-muted">
        You can withdraw at any time. Email{' '}
        <a
          href={`mailto:${company.email}?subject=Withdraw%20PriSEHAT%20Pulse%20application`}
          className="font-semibold text-neelam underline underline-offset-4"
        >
          {company.email}
        </a>{' '}
        with your reference and we will delete your application. See the{' '}
        <TextLink href="/pulse/privacy/">Pulse pilot privacy notice</TextLink>.
      </p>
    </div>
  );
}

/** Non-field submission problems, announced to assistive technology. */
export function SubmissionStatus({ message, pending }: { message: string | null; pending: boolean }): ReactElement {
  return (
    <div aria-live="polite" className="mt-5 text-sm leading-relaxed">
      {pending && <p className="text-muted">Sending your application…</p>}
      {!pending && message && (
        <p className={cx('rounded-button border border-[#B42318]/30 bg-[#FEF3F2] p-4 font-medium', ERROR_COLOUR)}>{message}</p>
      )}
    </div>
  );
}

export { ERROR_COLOUR };
