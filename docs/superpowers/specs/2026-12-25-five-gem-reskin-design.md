# Five-gem brand reskin — healthrytix.com

Date: 2026-12-25
Status: approved by founder (conversation), Grocify scope confirmed separately

## Intent and why

Management decision 14 of the PriSEHAT Pulse register approves the official Healthrytix
brand assets — the five-gem palette, typography and design tokens — and decision 15 fixes
the colour hierarchy: Neelam primary, Quartz/Mica for surfaces, Amber for heat and action
signals. The brand package arrived as `healthrytix-five-gem-brand-tokens.css` v1.0
(archived verbatim at `docs/brand/`).

This reskin applies that package to healthrytix.com. It lands before the Pulse page rebuild
and the recruitment pages so that new work is written against the final tokens rather than
being restyled twice.

## Goals

- Every page except the Grocify sub-brand renders in the five-gem palette.
- Brand typography: Manrope headings, Inter body.
- One source of truth for brand values, auditable against the signed-off file.
- No accessibility regression. Register section 7 makes accessibility a P0 release gate.

## Non-goals

- Changing page structure, copy or layout. This is colour, type and token work only.
- Rebuilding the Pulse pages (separate project, in progress).
- Folding the Grocify sub-brand into the five gems.

## Anti-goals

- Body text below WCAG AA (4.5:1). A palette rollout that quietly degrades contrast would
  fail the release gate it is supposed to serve.
- Signalling verification status, risk or health by colour alone — the brand file says this
  explicitly and Pulse depends on it.

## Constraints

- `nginx.conf` sets `font-src 'self'`, `style-src 'self' 'unsafe-inline'`, `connect-src 'self'`.
  The brand file's `@import` from fonts.googleapis.com would be blocked; the file itself
  says to self-host in production.
- Tailwind 3.4 with semantic colour names. Alpha modifiers (`bg-white/5`, `border-teal/25`)
  are used throughout, so colours stay hex literals in `tailwind.config.js` rather than
  `var()` references, which do not support the `/alpha` syntax.
- Pre-rendered static output, no Node at runtime. Nothing here may need a server.
- Heavy token usage: `text-ink` 83, `font-display` 93, `text-muted` 78, `border-line` 45.
  The reskin is therefore done at token level; page files change only where contrast forces it.

## Approaches considered

1. **Remap the existing semantic token values, keep the names** — chosen.
   `tailwind.config.js` keeps `ink`, `muted`, `line`, `paper` etc. and points them at gem
   values; gem names are added alongside for new work. All thirteen pages reskin without
   being edited, which is also what lets the Pulse frontend agent work in parallel on the
   same repo without conflicting.
   Trade-off: some names briefly describe their old colour rather than their new one.

2. **Rename every token to gem names and rewrite all call sites.** Cleanest vocabulary,
   but ~370 edits across 24 files, a large diff to review for a colour change, and a
   guaranteed conflict with the Pulse work happening concurrently. Rejected.

3. **Ship the brand CSS file as-is and override Tailwind with plain CSS.** Fastest, but
   two competing styling systems in one codebase and it breaks the alpha modifiers the
   components rely on. Rejected.

## Decided: Grocify boundary

The founder confirmed Grocify keeps its current palette.

- **Untouched:** `forest`, `citrus`, `ivory`, `pop`, `butter`, and the `forest` / `ivory`
  Section tones. `leaf` is retained at its current values and documented as a Grocify
  sub-brand token, because `Grocify.tsx`, `EcoPassport.tsx`, `Businix.tsx` and
  `components/grocify/*` depend on it for identity.
- **Reskinned site-wide, Grocify included:** the neutrals (`ink`, `muted`, `line`, `paper`),
  brand typography, and the focus ring. These are shared chrome, not Grocify identity;
  forking them per page would mean maintaining two neutral systems.
- **Non-Grocify pages** migrate `leaf` to `jade`.

## Decided: accessibility deviations from the brand file

Measured against WCAG 2.1 AA, normal text 4.5:1.

1. `--text-muted` (`mica-muted #8A8175`) is **3.83:1 on white, 3.63:1 on quartz, 3.25:1 on
   mica** — it fails as body text, and `text-muted` is the site's main prose colour at 78
   uses. Tailwind's `muted` maps instead to `--text-secondary` (`earth-dark #575047`,
   **7.94:1**). `mica-muted` is kept as a token for large and decorative text only, which
   matches its stated role as regional/lifestyle context. **Brand/Design to confirm.**

2. The primary button's **hover** state fails. The file verified the rest state
   (`#1B1B1B` on amber `#D97706` = 5.41:1, correct) but `#1B1B1B` on
   `amber-hover #B45309` is **3.43:1**. Buttons are 15.2px semibold, so the large-text
   exemption does not apply. Resolved by pairing `amber-hover` with white text
   (**5.02:1**); both states now pass. **Brand/Design to confirm the hover text flip.**

3. `jade #1F7A5C` on `neelam-deep #133863` is **2.25:1**. Jade is never used as text on dark
   surfaces. Dark-section accents use `jade-soft #E6F4EF` (**10.46:1**).

4. `amber` as text on white is 3.19:1 — permitted for large display text and icons, not body.

## Left to the builder

- Exact Manrope weight axis mapping against the file's 400/500/600/700/800 scale.
- Whether `theme-color` in `index.html` tracks `neelam-deep`.
- Pillar accent hexes in `src/content/ecoWorld.ts` follow the file's pillar identities:
  governix neelam-deep, businix mica with jade accent, innovix amber, wellnix jade.
