import { ButtonLink, Container } from '../components/ui';

export default function NotFound() {
  return (
    <section className="bg-paper">
      <Container className="py-24 sm:py-32">
        <p className="text-sm font-semibold text-leaf-dark">Page not found</p>
        <h1 className="mt-4 max-w-2xl font-display text-5xl font-semibold tracking-tightest text-ink">
          This page doesn’t exist.
        </h1>
        <p className="mt-5 max-w-prose text-lg text-muted">
          It may have moved, or the link may be incomplete. Start from one of these instead.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/eco-world/" variant="secondary">
            ECO World
          </ButtonLink>
          <ButtonLink href="/prisehat/" variant="secondary">
            PriSEHAT
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
