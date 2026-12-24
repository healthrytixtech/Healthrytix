import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { addressLine, company, footerGroups } from '../content/site';
import { Container } from './ui';

export function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.3fr_repeat(3,minmax(0,1fr))]">
        <div className="max-w-xs">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex rounded-lg bg-white p-1.5">
              <img src="/img/healthrytix-mark-128.png" alt="" width={32} height={31} className="h-8 w-auto" />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-white">{company.brand}</span>
          </div>
          <p className="mt-5 leading-relaxed">{company.footerLine}</p>
          <address className="mt-6 space-y-2 text-sm not-italic">
            <p className="flex gap-2">
              <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-jade-soft" />
              {addressLine}
            </p>
            <p className="flex gap-2">
              <Mail aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-jade-soft" />
              <a href={`mailto:${company.email}`} className="hover:text-white hover:underline">
                {company.email}
              </a>
            </p>
          </address>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h2 className="font-display text-sm font-semibold text-white">{group.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              {group.links.map((link) => {
                const ext = 'external' in link && link.external;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...(ext ? { target: '_blank', rel: 'noopener' } : {})}
                      className="inline-flex items-center gap-1 hover:text-white hover:underline"
                    >
                      {link.label}
                      {ext && (
                        <>
                          <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/55 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {company.legalName}. All rights reserved.
        </p>
        <p>India-origin climate-health intelligence</p>
      </Container>
    </footer>
  );
}
