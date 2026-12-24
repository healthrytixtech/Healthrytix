import { useState, type FormEvent, type ReactNode } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { addressLine, company } from '../content/site';
import { enquiryMailto, enquiryTypes, type Enquiry } from '../lib/contact';
import { CheckList, PageHero, Section, cx, primaryActionClass } from '../components/ui';

type Errors = Partial<Record<keyof Enquiry | 'consent', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: Enquiry, consent: boolean): Errors {
  const e: Errors = {};
  if (!data.name.trim()) e.name = 'Enter your full name.';
  if (!data.organisation.trim()) e.organisation = 'Enter your organisation, or “Independent”.';
  if (!EMAIL_RE.test(data.email.trim())) e.email = 'Enter an email address like name@organisation.org.';
  if (!data.type) e.type = 'Choose the enquiry type closest to yours.';
  if (data.message.trim().length < 20) e.message = 'Tell us a little more: at least 20 characters.';
  if (!consent) e.consent = 'Tick this box so we can reply to you.';
  return e;
}

const inputClass =
  'mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-ink placeholder:text-muted/70 focus:border-neelam focus:outline-none focus:ring-2 focus:ring-neelam/40';

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const data: Enquiry = {
      name: String(fd.get('name') ?? ''),
      organisation: String(fd.get('organisation') ?? ''),
      email: String(fd.get('email') ?? ''),
      type: String(fd.get('type') ?? ''),
      message: String(fd.get('message') ?? ''),
    };
    const found = validate(data, fd.get('consent') === 'on');
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    window.location.href = enquiryMailto(data);
    setOpened(true);
  }

  const describedBy = (k: keyof Errors) => (errors[k] ? `${k}-error` : undefined);
  const border = (k: keyof Errors) => (errors[k] ? 'border-[#B42318]' : 'border-line');

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact', href: '/contact/' }]}
        kicker="Partnerships and collaboration"
        title="Let’s build climate-health resilience together."
        lead="Connect with Healthrytix about institutional partnerships, research collaboration, ECO World programmes, innovation challenges and PriSEHAT."
      />

      <Section labelledBy="form-title">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 id="form-title" className="font-display text-3xl font-semibold tracking-tightest text-ink">
              Tell us what you’re looking to build.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Describe your organisation, your area of interest and the collaboration you have in mind. We’ll reply by
              email.
            </p>
            <p className="mt-10 text-sm font-semibold text-jade">We partner with</p>
            <CheckList
              className="mt-4 text-ink"
              items={[
                'Government, public-health and municipal programmes',
                'Hospitals, universities and research institutions',
                'Climate-health innovators and technology partners',
                'Corporate wellness, eco-commerce and community programmes',
              ]}
            />
            <address className="mt-10 space-y-3 border-t border-line pt-8 not-italic">
              <p className="flex gap-3">
                <Mail aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
                <a href={`mailto:${company.email}`} className="font-semibold text-teal underline underline-offset-4 hover:text-navy">
                  {company.email}
                </a>
              </p>
              <p className="flex gap-3 text-muted">
                <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
                {addressLine}
              </p>
            </address>
          </div>

          <form noValidate onSubmit={onSubmit} className="rounded-2xl border border-line bg-paper p-6 sm:p-10" aria-labelledby="form-title">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="name" label="Full name" error={errors.name}>
                <input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={describedBy('name')} className={cx(inputClass, border('name'))} />
              </Field>
              <Field id="organisation" label="Organisation" error={errors.organisation}>
                <input id="organisation" name="organisation" autoComplete="organization" required aria-invalid={!!errors.organisation} aria-describedby={describedBy('organisation')} className={cx(inputClass, border('organisation'))} />
              </Field>
              <Field id="email" label="Work email" error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={describedBy('email')} className={cx(inputClass, border('email'))} />
              </Field>
              <Field id="type" label="Enquiry type" error={errors.type}>
                <select id="type" name="type" required defaultValue="" aria-invalid={!!errors.type} aria-describedby={describedBy('type')} className={cx(inputClass, border('type'))}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {enquiryTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="message" label="How can we collaborate?" error={errors.message}>
                  <textarea id="message" name="message" rows={6} required aria-invalid={!!errors.message} aria-describedby={describedBy('message')} className={cx(inputClass, border('message'))} />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 text-ink">
                  <input type="checkbox" name="consent" aria-invalid={!!errors.consent} aria-describedby={describedBy('consent')} className="mt-1 h-5 w-5 shrink-0 rounded border-line accent-neelam" />
                  <span>I agree that Healthrytix may use these details to respond to this enquiry.</span>
                </label>
                {errors.consent && (
                  <p id="consent-error" className="mt-2 text-sm font-medium text-[#B42318]">
                    {errors.consent}
                  </p>
                )}
              </div>
            </div>
            <button type="submit" className={cx('mt-8 inline-flex min-h-12 items-center rounded-button px-6 font-semibold', primaryActionClass)}>
              Email your enquiry
            </button>
            <p className="mt-3 text-sm text-muted">This opens your email app with your enquiry filled in, ready to send.</p>
            <div aria-live="polite" className="mt-5 text-sm leading-relaxed">
              {opened && (
                <p className="rounded-card bg-jade-soft p-4 text-neelam-deep">
                  Your email app should now be open with your enquiry filled in. Send it from there. If nothing opened,
                  email us directly at{' '}
                  <a href={`mailto:${company.email}`} className="font-semibold underline">
                    {company.email}
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </div>
      </Section>
    </>
  );
}
