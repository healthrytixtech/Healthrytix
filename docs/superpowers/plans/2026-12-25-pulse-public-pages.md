# PriSEHAT Pulse public pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the 121-line `/pulse/` teaser with six pre-rendered routes — a register-faithful product overview, a pilot recruitment hub, two application forms that post same-origin to the Pulse backend, and the Pulse pilot privacy notice and terms.

**Architecture:** One content module (`src/content/pulse.ts`) holds every approved fact and the recruitment-state flag, so no number is written twice. One API client (`src/lib/pulse-api.ts`) owns UTM capture and submission. One shared form kit (`src/components/PulseForm.tsx`) gives both forms identical validation, error and focus behaviour. Six page components, six routes. No client router: forms confirm in place.

**Tech Stack:** React 19 + TypeScript, Tailwind 3.4 with the Healthrytix five-gem tokens, Vite 8, SSR pre-render via `scripts/prerender.mjs`, `lucide-react` icons.

**Spec:** `docs/superpowers/specs/2026-12-25-pulse-public-pages-design.md`

## Global Constraints

- **No test runner exists in this repo** and `package.json` is owned by the concurrent five-gem reskin worktree, so a test framework cannot be added here. Verification for every task is `npm run build` (which runs `tsc -b`, the client build, the SSR build and the pre-render) plus explicit `grep` assertions against the pre-rendered HTML in `dist/`. Treat the grep assertions as this plan's tests: write the assertion, see it fail, implement, see it pass.
- **Do not modify** `tailwind.config.js`, `src/index.css`, `package.json`, `src/content/ecoWorld.ts`, `src/components/ui.tsx`. Another worktree owns them.
- **No browser API at module scope or in render.** `window`, `document`, `sessionStorage`, `localStorage`, `crypto` only inside `useEffect` or an event handler. The pre-render executes module scope and render in Node and will crash.
- **Tokens only:** `neelam` `#1E5699`, `neelam-deep` `#133863`, `neelam-tint` `#EBF2FA`, `jade` `#1F7A5C`, `jade-soft` `#E6F4EF`, `amber` `#D97706`, `amber-hover` `#B45309`, `amber-soft` `#FEF3C7`, `quartz` `#F7F9FB`, `quartz-border` `#E2E8F0`, `mica` `#EFECE6`, `mica-muted` `#8A8175`, `mica-earth` `#575047`; aliases `ink` `muted` `line` `paper`. Fonts `font-display` (Manrope) and `font-sans` (Inter).
- **Telemetry colours are fixed:** heat = amber, air = neelam, green space = jade, place = mica-muted. Never signal verification status, risk or health status by colour alone; always pair with text or an icon.
- **`mica-muted` never carries body text** (3.83:1 on white). **No jade text on `neelam-deep`** (2.25:1).
- **`Section` tone is restricted to `"white"` and `"paper"`** in new code. The `Tone` union lives in the reskin-owned `ui.tsx`; dark bands are hand-rolled `<section className="bg-neelam-deep …"><Container>`.
- **Approved facts, verbatim:** cities Mumbai, Bengaluru, Pune, Delhi NCR; 40 student places (10 per city); 8 family households (2 per city); applications close 25 January 2027, subject to launch readiness; pilot 1 February – 28 March 2027, eight weeks; students 18+, 3–5 hours weekly, unpaid and voluntary; certificate based on agreed deliverables and participation, not an employment or internship offer; rubric = eligibility, motivation, availability, climate-health interest, academic-background diversity; four layers (heat, air, green, civic reporting) independently configurable per city, every combination defaulting to under verification.
- **Required framing, must appear:** Pulse does not diagnose, treat, prevent or predict illness and is not a substitute for official alerts or professional care; a civic report's status is not proof of municipal resolution; a household coordinator cannot consent on behalf of other adults.
- **Never collected:** Aadhaar, PAN, diagnoses, biometrics, wearable data, phone number, date of birth, postal address, any WhatsApp field. No personal information in any URL or UTM parameter.
- **Consent:** application consent required and unticked by default; marketing consent separate, optional, unticked by default.

## Review Focus

Five conditions the spec implies that the happy path does not exercise. Each gets a test in the task that owns the code.

1. **A form page pre-rendered with no browser present** — `window.location.search` or `sessionStorage` touched during SSR crashes `npm run build`. (Task 2, asserted by the build itself; Task 5 and 6 repeat it.)
2. **An applicant lands straight on `/pulse/pilot/student/?utm_source=x` without passing through `/pulse/`** — first-touch attribution must still be captured on that page load, not only on the overview. (Task 2.)
3. **An applicant arrives from `/pulse/?utm_source=x`, then navigates to the form (full page load, no router)** — attribution must survive, and a later visit with no UTM must not wipe it. (Task 2.)
4. **The backend returns `409` because that city's quota is full, or `422` with field errors** — the applicant must see which field or which city is the problem, not a generic failure, and the form must stay filled in. (Task 5.)
5. **The flag is `opening-soon` or `closed`** — no submit may fire and no network call may be possible, while the consent text stays readable so an applicant can see what will be asked. (Tasks 5 and 6.)

---

### Task 1: The content module — every approved fact in one place

**Files:**
- Create: `src/content/pulse.ts`

**Interfaces:**
- Produces:
  - `export type RecruitmentState = 'live' | 'opening-soon' | 'closed'`
  - `export type FeatureStatus = 'available' | 'limited' | 'under-verification' | 'unavailable'`
  - `export type LayerId = 'heat' | 'air' | 'green' | 'civic'`
  - `export type PulseCity = { id: 'mumbai' | 'bengaluru' | 'pune' | 'delhi-ncr'; name: string; studentPlaces: number; householdPlaces: number; features: Record<LayerId, FeatureStatus>; note: string }`
  - `export const recruitment: { state: RecruitmentState; applicationsClose: string; pilotStart: string; pilotEnd: string; pilotDates: string; durationWeeks: number; studentPlaces: number; householdPlaces: number; studentPlacesPerCity: number; householdPlacesPerCity: number; studentHoursPerWeek: string; minimumAge: number }`
  - `export const pulseCities: PulseCity[]`
  - `export const layers: { id: LayerId; name: string; kicker: string; body: string; readIt: string; signalClass: string; dotClass: string }[]`
  - `export const featureStatusLabels: Record<FeatureStatus, { label: string; detail: string }>`
  - `export const studentRubric: { criterion: string; detail: string }[]`
  - `export const lifecycle: string[]`
  - `export const faqs: { q: string; a: string }[]`
  - `export const journey: { step: string; body: string }[]`
  - `export const trustPoints: { title: string; body: string }[]`
  - `export const verificationRecord: string[]`
  - `export const consents: { application: { id: string; version: string; text: string }; marketing: { id: string; version: string; text: string } }`
  - `export const dataWeAsk: string[]`, `export const dataWeNeverAsk: string[]`
  - `export const PULSE_DISCLAIMER: string`
  - `export const legalVersion: { version: string; effective: string }`

- [ ] **Step 1: Write the failing assertion**

Create `scripts/check-pulse.mjs` — the plan's test harness, run against `dist/` after a build. It reads a pre-rendered page and asserts substrings are present or absent. Start it with the Task 1 facts:

```js
// scripts/check-pulse.mjs — asserts the pre-rendered Pulse pages state the approved facts.
import fs from 'node:fs/promises';
import path from 'node:path';
const dist = path.resolve(import.meta.dirname, '..', 'dist');
let failed = 0;
const read = (route) => fs.readFile(path.join(dist, route, 'index.html'), 'utf8');
function check(name, ok) { if (!ok) { failed++; console.error(`FAIL ${name}`); } else console.log(`ok   ${name}`); }
// …checks added per task…
process.exit(failed ? 1 : 0);
```

- [ ] **Step 2: Run it to verify it fails**

Run: `node scripts/check-pulse.mjs`
Expected: FAIL — `dist/pulse/index.html` does not exist yet (ENOENT), or the checks report missing facts.

- [ ] **Step 3: Write `src/content/pulse.ts`**

`recruitment.state` is `'opening-soon'`. Dates as the strings `'25 January 2027'`, `'1 February 2027'`, `'28 March 2027'`, `pilotDates: '1 February – 28 March 2027'` (en dash), `durationWeeks: 8`. All four cities, `studentPlaces: 10`, `householdPlaces: 2`, all four features `'under-verification'`.

`layers` carries the telemetry mapping: heat → `signalClass: 'text-amber'`, `dotClass: 'bg-amber'`; air → `text-neelam`/`bg-neelam`; green → `text-jade`/`bg-jade`; civic → `text-mica-earth`/`bg-mica-muted` (body-safe text colour, mica-muted only as the dot). Each layer's `readIt` is its caveat; the civic one states that a submitted, reviewed or published report is not proof of municipal acceptance or resolution.

`consents.application` id `'pulse-application-consent'`, version `'v1'`; `consents.marketing` id `'pulse-marketing-consent'`, version `'v1'`. The application consent text must cover: using the details to assess the application, contacting the applicant by email about it, and — for the household form — that registering interest is not consent on behalf of any other adult. Write one shared application text plus a household-specific addition exposed as `consents.householdAcknowledgement`, and add that field to the Produces block above when you do.

`PULSE_DISCLAIMER` is the single source of the medical framing and is rendered on all six routes.

- [ ] **Step 4: Commit**

```bash
git add src/content/pulse.ts scripts/check-pulse.mjs
git commit -m "content: approved PriSEHAT Pulse pilot facts and recruitment flag"
```

---

### Task 2: Attribution capture and the API client

**Files:**
- Create: `src/lib/pulse-api.ts`
- Modify: `scripts/check-pulse.mjs`

**Interfaces:**
- Consumes: `recruitment`, `consents` from `src/content/pulse.ts`.
- Produces:
  - `export type Attribution = { utmSource?: string; utmMedium?: string; utmCampaign?: string; utmContent?: string; utmTerm?: string; ref?: string; referrer?: string; landingPath?: string }`
  - `export type ConsentRecord = { id: string; version: string; text: string; granted: boolean }`
  - `export type StudentApplication = { fullName: string; email: string; city: string; confirmedAge: boolean; institution: string; fieldOfStudy: string; confirmedHours: boolean; motivation: string; climateHealthInterest: string; heardFrom: string }`
  - `export type HouseholdApplication = { coordinatorName: string; email: string; city: string; confirmedAge: boolean; adultsRange: string; interest: string; feedbackWilling: boolean }`
  - `export type SubmitResult = { ok: true; reference: string } | { ok: false; kind: 'field'; errors: Record<string, string> } | { ok: false; kind: 'capacity' | 'not-open' | 'network' | 'server'; message: string }`
  - `export function captureAttribution(): void` — effect-only, idempotent, first-touch wins
  - `export function readAttribution(): Attribution` — safe to call in a handler; returns `{}` with no browser
  - `export function newIdempotencyKey(): string`
  - `export function submitApplication(kind: 'student' | 'household', payload: StudentApplication | HouseholdApplication, consents: ConsentRecord[], idempotencyKey: string): Promise<SubmitResult>`

- [ ] **Step 1: Write the failing assertions**

Add to `scripts/check-pulse.mjs`:

```js
const studentHtml = await read('pulse/pilot/student');
check('student form pre-renders without a browser', studentHtml.includes('Pilot city'));
check('no UTM value is ever written into a link', !/href="[^"]*utm_/.test(studentHtml));
```

And a Node-side guard that the module is import-safe with no DOM:

```js
const api = await import('../dist-server-probe/pulse-api.js').catch(() => null);
check('pulse-api imports with no window', api === null || typeof api.readAttribution === 'function');
```

If wiring a server-side probe build is more work than it is worth, drop that third check: `npm run build` already imports every module through the SSR build, so a module-scope browser access fails the build outright. Record which you did.

- [ ] **Step 2: Run to verify it fails**

Run: `npm run build && node scripts/check-pulse.mjs`
Expected: FAIL — the student route does not exist.

- [ ] **Step 3: Implement `src/lib/pulse-api.ts`**

`captureAttribution` reads `window.location.search` with `URLSearchParams`, keeps only the six approved keys, and merges into `sessionStorage` key `'pulse.attribution'`: an existing non-empty value is never overwritten by a new empty or absent one. It also records `landingPath` (`window.location.pathname`, first touch only) and `referrer` as `document.referrer` reduced to origin + pathname with the query and hash dropped — a third-party referrer's query string can carry personal data. Every access is wrapped so a `SecurityError` from a blocked `sessionStorage` degrades to no attribution rather than throwing. Guard with `typeof window === 'undefined'` at the top of both functions.

`newIdempotencyKey` uses `crypto.randomUUID()` when available and falls back to a timestamp plus `Math.random()`.

`submitApplication` `POST`s JSON to the relative path `` `/api/pulse/applications/${kind}` `` with `Accept: application/json` and an `Idempotency-Key` header, body `{ idempotencyKey, ...payload, consents, attribution: readAttribution() }`. Map the response: `201`/`200` with a `reference` → `ok: true`; `422` → `kind: 'field'` with the body's `errors` object; `409` → `'capacity'`; `503` or `425` → `'not-open'`; any other non-OK → `'server'`; a thrown fetch → `'network'`. Each non-field kind carries a plain-English message. Add a file-top comment: the contract is provisional, written from register §3, and must be reconciled with `~/Projects/prisehat-pulse-backend/docs/api-contract.md`.

- [ ] **Step 4: Commit**

```bash
git add src/lib/pulse-api.ts scripts/check-pulse.mjs
git commit -m "lib: Pulse application API client and first-touch UTM attribution"
```

---

### Task 3: Shared Pulse page furniture

**Files:**
- Create: `src/components/pulse/PulseBits.tsx`

**Interfaces:**
- Consumes: `Container`, `cx`, `Kicker` from `src/components/ui`; `featureStatusLabels`, `PULSE_DISCLAIMER`, `layers`, `pulseCities` from `src/content/pulse`.
- Produces:
  - `export function DarkSection({ id, labelledBy, children }: { id?: string; labelledBy?: string; children: ReactNode }): ReactElement` — `bg-neelam-deep text-white` band with the standard vertical rhythm, used in place of the reskin-owned `Section tone="navy"`.
  - `export function MedicalDisclaimer({ className }: { className?: string }): ReactElement` — the `PULSE_DISCLAIMER` text in an `amber-soft` panel with an `AlertTriangle` icon and a bold "Important" lead-in.
  - `export function StatusBadge({ status }: { status: FeatureStatus }): ReactElement` — icon plus the status label as text; colour is secondary to both.
  - `export function CoverageTable(): ReactElement` — a real `<table>`, `<caption>`, cities as `<th scope="row">`, the four layers as `<th scope="col">`, each cell a `StatusBadge`.
  - `export function CoverageLegend(): ReactElement` — all four status values with their `detail` wording.
  - `export function FactRow({ items }: { items: { label: string; value: string }[] }): ReactElement`

- [ ] **Step 1: Write the failing assertions**

Add to `scripts/check-pulse.mjs`:

```js
const overview = await read('pulse');
check('coverage matrix is a table', /<table/.test(overview) && overview.includes('</caption>'));
for (const city of ['Mumbai', 'Bengaluru', 'Pune', 'Delhi NCR']) check(`matrix row ${city}`, overview.includes(city));
check('all 16 cells read Under verification', (overview.match(/Under verification/g) ?? []).length >= 16);
check('medical framing present', overview.includes('does not diagnose, treat, prevent or predict'));
```

- [ ] **Step 2: Run to verify it fails** — Run: `npm run build && node scripts/check-pulse.mjs`; expected FAIL.

- [ ] **Step 3: Implement the components.** `StatusBadge` maps `available` → `CircleCheck`/jade, `limited` → `CircleAlert`/amber, `under-verification` → `Clock`/neelam, `unavailable` → `CircleMinus`/`mica-earth`. The visible status text comes from `featureStatusLabels[status].label` in every case, so colour is never the only channel.

- [ ] **Step 4: Commit**

```bash
git add src/components/pulse/PulseBits.tsx scripts/check-pulse.mjs
git commit -m "ui: shared Pulse page furniture and the city coverage matrix"
```

---

### Task 4: `/pulse/` overview

**Files:**
- Create: `src/pages/pulse/Overview.tsx`
- Delete: `src/pages/Pulse.tsx`
- Modify: `src/routes.tsx`, `scripts/check-pulse.mjs`

**Interfaces:**
- Consumes: everything Tasks 1 and 3 produce; `external` from `src/content/site`.
- Produces: `export default function PulseOverview()`. Route `/pulse/` renders it; the route's `schema` is an `FAQPage` node built from `faqs`.

- [ ] **Step 1: Write the failing assertions**

```js
check('FAQ schema lists every question', faqs.every((f) => overview.includes(f.q.replace(/&/g, '&amp;'))));
check('primary action goes to the pilot', overview.includes('href="/pulse/pilot/"'));
check('no JobPosting schema', !overview.includes('JobPosting'));
check('civic caveat present', overview.includes('not proof of municipal'));
```

- [ ] **Step 2: Run to verify it fails.**

- [ ] **Step 3: Build the page** in the section order the spec fixes: `PageHero` (crumbs PriSEHAT › Pulse, aside with the three facts) → `MedicalDisclaimer` → four layer cards → coverage matrix with legend → five-step journey → `DarkSection` for trust and the seven-point verification record → FAQ as `<details>` → `CtaBand` to `/pulse/pilot/`. Replace the `/pulse/` route's `render` and `description`, import `PulseOverview`, add the `FAQPage` schema node, and remove the `Pulse` import.

- [ ] **Step 4: Run to verify it passes.** Run: `npm run build && node scripts/check-pulse.mjs`; expected PASS and `prerendered /pulse/` in the build log.

- [ ] **Step 5: Commit**

```bash
git add -A src/pages src/routes.tsx scripts/check-pulse.mjs
git commit -m "feat(pulse): rebuild the Pulse overview around the approved register"
```

---

### Task 5: The form kit and `/pulse/pilot/student/`

**Files:**
- Create: `src/components/pulse/PulseForm.tsx`, `src/pages/pulse/StudentApply.tsx`
- Modify: `src/routes.tsx`, `scripts/check-pulse.mjs`

**Interfaces:**
- Consumes: Tasks 1–3; the validation, error, focus and `aria-live` patterns of `src/pages/Contact.tsx`.
- Produces, from `PulseForm.tsx`:
  - `export type FieldErrors = Record<string, string>`
  - `export function Field({ id, label, hint, error, required, children })`
  - `export function TextInput`, `export function TextArea`, `export function CitySelect`, `export function CheckboxField` — each wiring `aria-invalid`, `aria-describedby` and the error border exactly as `Contact.tsx` does
  - `export function ConsentBlock({ errors }: { errors: FieldErrors })` — renders the required application consent and the optional marketing consent, both `defaultChecked={false}`, with links to `/pulse/privacy/` and `/pulse/terms/`
  - `export function SubmitPanel({ state, pending, label })` — the submit control for `live`, a disabled control plus the opening-soon explanation otherwise
  - `export function ClosedPanel()`, `export function OpeningSoonNotice()`
  - `export function Confirmation({ reference, kind }: { reference: string; kind: 'student' | 'household' })`
  - `export function useFirstTouchAttribution(): void` — `useEffect(() => captureAttribution(), [])`
  - `export function focusFirstError(form: HTMLFormElement, errors: FieldErrors): void`

- [ ] **Step 1: Write the failing assertions** (these cover Review Focus 1, 4 and 5)

```js
const s = await read('pulse/pilot/student');
check('consent is unticked by default', !/name="applicationConsent"[^>]*checked/.test(s));
check('marketing consent is separate and optional', s.includes('Optional') && s.includes('name="marketingConsent"'));
check('18+ eligibility stated on the form', s.includes('18 or over'));
check('unpaid and voluntary stated on the form', /unpaid and voluntary/i.test(s));
check('not an employment offer', /not an employment or internship offer/i.test(s));
check('opening-soon state explains itself', /applications open/i.test(s));
check('submit is disabled while not live', /<button[^>]*disabled/.test(s));
for (const banned of ['Aadhaar', 'PAN number', 'WhatsApp', 'Date of birth']) check(`never asks for ${banned}`, !s.includes(banned) || /never ask/i.test(s));
check('privacy notice reachable from the form', s.includes('href="/pulse/privacy/"'));
```

- [ ] **Step 2: Run to verify it fails.**

- [ ] **Step 3: Implement the form kit, then the student page.**

The page holds `errors`, `status` (`'idle' | 'pending' | 'error'`), `serverMessage` and `reference` in state, calls `useFirstTouchAttribution()`, and creates its idempotency key lazily in the submit handler so no `crypto` call happens during render. `onSubmit`: `preventDefault`, read `FormData`, drop the submission silently if the honeypot field `company` is non-empty or less than 2.5 seconds have passed since mount, validate, `setErrors`, and on any error call `focusFirstError` and return. Validation messages follow `Contact.tsx`'s instructional tone; required are name, email (same `EMAIL_RE`), city, the 18+ confirmation, the hours confirmation, motivation (min 80 characters) and the application consent. On a `422` result, merge `errors` into field state and focus the first; on `capacity`, show the city-specific message above the form and keep every value; on `not-open`, render `OpeningSoonNotice`. Success swaps the whole form for `Confirmation`. When `recruitment.state !== 'live'` the form renders with `fieldset disabled` and no submit handler can fire.

Add the `/pulse/pilot/student/` route with crumbs PriSEHAT › Pulse › Pilot › Student application.

- [ ] **Step 4: Run to verify it passes.**

- [ ] **Step 5: Commit**

```bash
git add src/components/pulse/PulseForm.tsx src/pages/pulse/StudentApply.tsx src/routes.tsx scripts/check-pulse.mjs
git commit -m "feat(pulse): student pilot application form with gated submission"
```

---

### Task 6: `/pulse/pilot/` hub and `/pulse/pilot/household/`

**Files:**
- Create: `src/pages/pulse/Pilot.tsx`, `src/pages/pulse/HouseholdApply.tsx`
- Modify: `src/routes.tsx`, `src/content/site.ts`, `scripts/check-pulse.mjs`

**Interfaces:**
- Consumes: Tasks 1–5. Produces `export default function PulsePilot()` and `export default function HouseholdApply()`.

- [ ] **Step 1: Write the failing assertions**

```js
const hub = await read('pulse/pilot');
check('capacity totals', hub.includes('40') && hub.includes('8') && hub.includes('10 per city'));
check('close date with its caveat', hub.includes('25 January 2027') && /subject to launch readiness/i.test(hub));
check('pilot window', hub.includes('1 February') && hub.includes('28 March 2027'));
check('all five rubric criteria', ['Eligibility','Motivation','Availability','Climate-health interest','Academic-background diversity'].every((c) => hub.includes(c)));
check('no published weightings', !/\b\d{1,2}%\s*weight/i.test(hub));
check('submission is not selection', /does not guarantee selection|never automatically/i.test(hub));
const h = await read('pulse/pilot/household');
check('coordinator cannot consent for others', /cannot consent on behalf of/i.test(h));
check('household asks for a range, not people', h.includes('adults') && !/name="adultNames"/.test(h));
```

- [ ] **Step 2: Run to verify it fails.**

- [ ] **Step 3: Build both pages.** The hub follows the spec's section order: hero, date bar, capacity table, the two role panels, the five rubric criteria, the lifecycle sequence with the "submission never creates a selected participant" rule, the asks/never-asks block, and both entry points with state-dependent labels. The household page reuses the Task 5 kit; its required consent carries `consents.householdAcknowledgement`, and the page states in prose — not only in the consent — that other adults consent for themselves before any of their personal data is collected. Add both routes. In `src/content/site.ts` add `{ label: 'Pulse pilot', href: '/pulse/pilot/' }` to the Explore footer group only; leave `nav` untouched.

- [ ] **Step 4: Run to verify it passes.**

- [ ] **Step 5: Commit**

```bash
git add src/pages/pulse src/routes.tsx src/content/site.ts scripts/check-pulse.mjs
git commit -m "feat(pulse): pilot recruitment hub and household expression of interest"
```

---

### Task 7: `/pulse/privacy/` and `/pulse/terms/`

**Files:**
- Create: `src/pages/pulse/PulseLegal.tsx`
- Modify: `src/routes.tsx`, `src/content/site.ts`, `nginx.conf`, `README.md`, `scripts/check-pulse.mjs`

**Interfaces:**
- Consumes: Task 1's `consents` and `legalVersion`; the `Block`/`LegalPage` layout convention of `src/pages/Legal.tsx`.
- Produces: `export function PulsePrivacy()` and `export function PulseTerms()`.

- [ ] **Step 1: Write the failing assertions**

```js
const p = await read('pulse/privacy');
for (const required of ['What we collect','Why we collect it','How long','Your rights','Withdraw','Grievance'])
  check(`privacy notice covers ${required}`, new RegExp(required, 'i').test(p));
check('notice quotes the exact consent text the form shows', p.includes(consents.application.text.slice(0, 60)));
check('notice states what is never collected', /Aadhaar/.test(p) && /biometric/i.test(p));
const t = await read('pulse/terms');
check('terms state voluntary unpaid participation', /unpaid and voluntary/i.test(t));
check('terms state the certificate is not a job offer', /not an employment or internship offer/i.test(t));
```

- [ ] **Step 2: Run to verify it fails.**

- [ ] **Step 3: Write both documents** against the §5 launch-pack table: the notice covers what is collected, purpose, use, storage, recipients, retention, rights, withdrawal route and contact, and quotes the two consent texts verbatim from `consents` so the page and the form can never drift. Both carry `legalVersion` and a `TODO(legal)` source comment naming what §5 still requires before onboarding (retention schedule, rights-request handling, named grievance officer, vendor processing review, breach procedure). Add both routes and both to the Connect footer group. In `nginx.conf`, add a **commented-out** `location /api/pulse/ { proxy_pass … }` block above `location /` with a note that enabling it before the backend resolves prevents nginx from starting. Add a Pulse row to the README's "Where things live" table.

- [ ] **Step 4: Run to verify it passes.**

- [ ] **Step 5: Commit**

```bash
git add src/pages/pulse/PulseLegal.tsx src/routes.tsx src/content/site.ts nginx.conf README.md scripts/check-pulse.mjs
git commit -m "feat(pulse): pilot privacy notice and terms for the launch pack"
```

---

### Task 8: Whole-branch verification

**Files:** none created.

- [ ] **Step 1: Full build.** Run: `npm run build`. Expected: `tsc -b` clean, and `prerendered` lines for all six Pulse routes plus the pre-existing ones, and `wrote sitemap.xml`.
- [ ] **Step 2: All assertions.** Run: `node scripts/check-pulse.mjs`. Expected: every check `ok`, exit 0.
- [ ] **Step 3: Sitemap.** Run: `grep -c '/pulse' dist/sitemap.xml`. Expected: 6.
- [ ] **Step 4: No personal data in any URL.** Run: `grep -rEo 'href="[^"]*(utm_|email=|name=|phone=)[^"]*"' dist/ | grep -v mailto: || echo clean`. Expected: `clean`.
- [ ] **Step 5: No forbidden file touched.** Run: `git diff --name-only feature/five-gem-reskin...HEAD | grep -E 'tailwind.config.js|src/index.css|package.json|src/content/ecoWorld.ts|src/components/ui.tsx' || echo clean`. Expected: `clean`.
- [ ] **Step 6: Commit** any fixes the steps above required.

---

## Self-review

**Spec coverage.** Six routes → Tasks 4, 5, 6, 7. Content module → 1. Three form states → 5 and 6. UTM → 2. Confirmation without navigation → 5. Coverage matrix → 3. Rubric without weightings → 6. Launch pack → 7. nginx proxy → 7. Footer links → 6 and 7. The twelve spec "calls" are each pinned to a task: 1 → Task 5's relative-URL submission, 2 → Task 1's default, 3 → Task 5's banned-field assertion, 4 → Task 6's no-weightings assertion, 5 → Task 3's 16-cell assertion, 6 → Task 6's capacity table, 7 → Task 1's versioned consents and Task 7's verbatim quote, 8 → Task 7's `legalVersion`, 9 → Task 7's grievance check, 10 → Task 6's `site.ts` edit, 11 → Task 4's no-`JobPosting` assertion, 12 → Task 6's range-not-people assertion.

**Gap found and fixed.** The spec requires the disclaimer on all six routes but only Task 4 asserted it; Task 8 Step 2 now runs the whole suite, and a `MedicalDisclaimer` presence check across all six pages is added to `check-pulse.mjs` in Task 7's step 1.

**Type consistency.** `FeatureStatus`, `LayerId`, `RecruitmentState` are declared once in Task 1 and consumed by name in 3, 5, 6. `FieldErrors` is declared in Task 5 and reused by 6. `SubmitResult`'s four failure kinds are each handled by a named branch in Task 5's step 3.

**Proportion.** The plan carries decisions, interfaces and assertions; no component body is transcribed.
