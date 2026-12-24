import { CheckCircle2 } from 'lucide-react';
import { company } from '../../content/site';
import { PageHero, Section, TextLink } from '../../components/ui';
import { MedicalDisclaimer } from '../../components/pulse/PulseBits';

/**
 * Landing page for the withdrawal confirmation link in the backend's email.
 *
 * The backend handles GET /api/pulse/v1/withdrawals/confirm?token=… and redirects here
 * once the withdrawal is complete, so this page confirms an action that has already
 * happened. It deliberately shows no reference, no email address and no application
 * detail: the page is reachable by anyone with the link, and the token is single-use.
 */
export default function WithdrawalConfirmed() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'PriSEHAT', href: '/prisehat/' },
          { label: 'Pulse', href: '/pulse/' },
          { label: 'Withdrawal confirmed', href: '/pulse/withdrawal-confirmed/' },
        ]}
        kicker="Pulse pilot"
        title="Your withdrawal is confirmed."
        lead="Your PriSEHAT Pulse pilot application has been withdrawn. You do not need to do anything else."
      />

      <Section>
        <div className="max-w-prose">
          <div className="rounded-card border border-jade/30 bg-jade-soft p-8">
            <CheckCircle2 aria-hidden className="h-7 w-7 text-jade" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink">What this means</h2>
            <ul className="mt-5 space-y-3 leading-relaxed text-ink">
              <li className="flex gap-3">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-jade" />
                <span>Your application has been withdrawn and will not be reviewed.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-jade" />
                <span>Your application record is being deleted, along with the consent you gave with it.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-jade" />
                <span>
                  If you had opted in to programme updates, that is a separate consent. Tell us if you would like that
                  stopped too.
                </span>
              </li>
            </ul>
          </div>

          <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight text-ink">If this was not you</h2>
          <p className="mt-4 leading-relaxed text-muted">
            If you did not ask to withdraw, email{' '}
            <a
              href={`mailto:${company.email}?subject=Pulse%20pilot%20withdrawal%20query`}
              className="font-semibold text-neelam underline underline-offset-4"
            >
              {company.email}
            </a>{' '}
            and we will look into it. You are welcome to apply again while applications are open.
          </p>

          <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight text-ink">Where to go next</h2>
          <p className="mt-4 leading-relaxed text-muted">
            You can still <TextLink href="/pulse/">explore PriSEHAT Pulse</TextLink>, read the{' '}
            <TextLink href="/pulse/pilot/">pilot details</TextLink>, or see the{' '}
            <TextLink href="/pulse/privacy/">pilot privacy notice</TextLink>.
          </p>

          <MedicalDisclaimer className="mt-12" />
        </div>
      </Section>
    </>
  );
}
