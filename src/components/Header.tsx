import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { company, nav } from '../content/site';
import { Container, cx } from './ui';

function isActive(path: string, href: string) {
  return href === '/' ? path === '/' : path.startsWith(href);
}

export function Header({ path }: { path: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setDropdownOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-lg">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${company.brand} home`}>
          <img src="/img/healthrytix-mark-128.png" alt="" width={40} height={39} className="h-10 w-auto" />
          <img src="/img/healthrytix-wordmark-64.png" alt="" width={160} height={32} className="h-[26px] w-auto" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <div key={item.href} ref={dropdownRef} className="relative">
                <button
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-controls="eco-menu"
                  onClick={() => setDropdownOpen((o) => !o)}
                  className={cx(
                    'flex items-center gap-1 rounded-md px-3 py-2 text-[0.95rem] font-medium transition-colors hover:text-navy',
                    isActive(path, item.href) ? 'text-navy' : 'text-teal',
                  )}
                >
                  {item.label}
                  <ChevronDown aria-hidden className={cx('h-4 w-4 transition-transform', dropdownOpen && 'rotate-180')} />
                </button>
                <div
                  id="eco-menu"
                  hidden={!dropdownOpen}
                  className="absolute left-0 top-full mt-2 w-80 rounded-xl border border-line bg-white p-2 shadow-[0_18px_50px_-12px_rgba(23,44,49,0.25)]"
                >
                  <ul>
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <a
                          href={c.href}
                          aria-current={path === c.href ? 'page' : undefined}
                          className="block rounded-lg px-3 py-2.5 hover:bg-paper"
                        >
                          <span className="block font-medium text-ink">{c.label}</span>
                          {c.note && <span className="block text-sm text-muted">{c.note}</span>}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive(path, item.href) ? 'page' : undefined}
                className={cx(
                  'rounded-md px-3 py-2 text-[0.95rem] font-medium transition-colors hover:text-navy',
                  isActive(path, item.href) ? 'text-navy' : 'text-teal',
                )}
              >
                {item.label}
              </a>
            ),
          )}
          <a
            href="/contact/"
            aria-current={path === '/contact/' ? 'page' : undefined}
            className="ml-3 inline-flex min-h-11 items-center rounded-lg bg-teal px-4 text-[0.95rem] font-semibold text-white transition-colors hover:bg-ink"
          >
            Partner with us
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-teal lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </Container>

      <nav id="mobile-nav" aria-label="Main" hidden={!menuOpen} className="border-t border-line bg-white lg:hidden">
        <Container className="py-4">
          <ul className="divide-y divide-line">
            {nav.map((item) => (
              <li key={item.href} className="py-1">
                {item.children ? (
                  <>
                    <p className="px-1 pb-1 pt-3 text-sm font-semibold text-leaf-dark">{item.label}</p>
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <a
                            href={c.href}
                            aria-current={path === c.href ? 'page' : undefined}
                            className="block px-1 py-2.5 text-teal aria-[current=page]:font-semibold aria-[current=page]:text-navy"
                          >
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a
                    href={item.href}
                    aria-current={isActive(path, item.href) ? 'page' : undefined}
                    className="block px-1 py-3 font-medium text-teal aria-[current=page]:text-navy"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <a
            href="/contact/"
            className="mt-4 flex min-h-12 items-center justify-center rounded-lg bg-teal font-semibold text-white"
          >
            Partner with us
          </a>
        </Container>
      </nav>
    </header>
  );
}
