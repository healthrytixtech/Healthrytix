# PriSEHAT Pulse public pages and pilot recruitment — design

Date: 2026-12-25
Branch: `feature/pulse-public-pages` (worktree of `feature/five-gem-reskin`)
Controlling spec: *PriSEHAT Pulse — Final Consolidated Management Register and Technical
Implementation Baseline* (23/23 decisions approved).

## Intent and why

Today `/pulse/` is a 121-line teaser that points visitors at `prisehat.healthrytix.com`. The
register (decision 1) makes `healthrytix.com/pulse/` the **public website** for the programme, and
register §7 lists "Public pages and routing" as P0 with the release requirement "Working public
website and application handoff". Recruitment closes 25 January 2027 and the pilot starts a week
later, so the recruitment surface has to exist and be correct well before the backend does.

The job is therefore two things at once:

1. An honest, register-faithful explanation of what Pulse is and is not, with a city-by-city
   feature matrix that never over-claims.
2. A recruitment funnel for 40 student places and 8 family households across four cities, with
   consent capture that satisfies the privacy launch baseline (§5).

## Goals

- Six routes, pre-rendered, no client router, every internal link a full page load.
- Every approved fact from the register stated correctly and only once, from one data module.
- Student and household applications submit same-origin to the dedicated Pulse backend.
- The recruitment pages can ship and be useful **before** the backend exists.
- Consent that is auditable: required application consent unticked by default, marketing consent
  separate and optional, consent text version sent with the submission.
- Accessibility parity with `Contact.tsx` or better.

## Non-goals

- No live environmental data, no map, no readings on this site. The product lives at
  `prisehat.healthrytix.com`; this is the public information and recruitment site.
- No admin UI, no applicant status lookup, no login. (Backend scope, register §4.)
- No analytics, pixels or cookies (§5 communications and tracking rules).
- No WhatsApp field or WhatsApp consent anywhere (decision 21 and §5: *"Do not collect
  unnecessary WhatsApp consent while the channel is not being used."*)

## Anti-goals — things that would make this a failure even if it worked

- Any colour-only signal for verification, risk or health status.
- Any wording that reads as a diagnosis, prediction, prevention or emergency service.
- Any wording that reads as an internship, a job, or paid work.
- A household coordinator form that looks like it consents for the rest of the household.
- Publishing a feature as operational before its city-feature record is verified.
- A number on the page (places, dates, quotas) that disagrees with the register.

## Constraints

| Constraint | Consequence |
|---|---|
| Every route is pre-rendered by `scripts/prerender.mjs` | No `window`/`document`/`localStorage` at module scope or in render. All browser access inside `useEffect` or event handlers. |
| No client-side router | Form success must not navigate — the application reference would be lost. Swap the form for a confirmation panel in place. UTM attribution must survive a full page load between `/pulse/` and `/pulse/pilot/student/`. |
| CSP `connect-src 'self'`, `form-action 'self' mailto:` | Submission must be a relative same-origin `fetch` to `/api/pulse/...`. An external form endpoint would be blocked by the browser. |
| The five-gem reskin is landing concurrently | `tailwind.config.js`, `src/index.css`, `package.json`, `src/content/ecoWorld.ts` and `src/components/ui.tsx` are owned by another worktree and must not be touched here. Pages are written against the five-gem token names and the semantic aliases `ink`/`muted`/`line`/`paper`. |
| `mica-muted` is 3.83:1 on white | Never carries body text. Used only for the "place" telemetry dot and large/bold labels. |
| `jade` on `neelam-deep` is 2.25:1 | No jade text on dark sections. Jade on dark appears only as a non-informational dot paired with a white text label. |
| The backend does not exist yet | One flag gates all submission behaviour; the client contract is written from register §3 and must be reconciled. |

## Approaches considered

**A. Keep `/pulse/` as a single long page with anchor sections** (what the reference package does).
One route, cheap, matches the zip. Rejected: recruitment needs its own indexable, linkable
surfaces (a campaign lands on a pilot page, not a `#pilot` anchor), two distinct forms cannot
share one page sensibly, and the privacy notice and terms are required to be *"accessible from
forms, confirmations and website footer"* (§5) which means real URLs.

**B. Route-per-concern, forms on `prisehat.healthrytix.com`** — this site explains, the
application domain collects, exactly as the reference package's footnote says. Attractive because
it matches decision 2 and keeps all personal data behind the application domain. Rejected because
the dispatch brief specifies the forms on this site posting to `/api/pulse/...`, and because the
cross-origin handoff is the thing most likely to drop campaign attribution, which register §9
names as a release gate. Noted as a founder decision below.

**C. Chosen: route-per-concern on this site, forms post same-origin to `/api/pulse/...`.**
Six routes. `/pulse/` is the product explanation; `/pulse/pilot/` is the recruitment hub carrying
every commitment, eligibility and rubric fact; the two forms are leaf pages, one per audience;
privacy and terms are Pulse-specific documents linked from the forms, the confirmations and the
footer. Submission is a relative `fetch`, so it works inside the existing CSP with an nginx
`location /api/pulse/` proxy and no change to the security headers.

## The shape

```
/pulse/                     overview: what Pulse is, four layers, city matrix, trust, FAQ
/pulse/pilot/               recruitment hub: dates, places, eligibility, commitment, rubric,
                            what we collect, two entry points
/pulse/pilot/student/       student application form
/pulse/pilot/household/     family household expression of interest
/pulse/privacy/             Pulse pilot privacy notice
/pulse/terms/               Pulse pilot terms
```

Crumbs: `PriSEHAT › Pulse › Pilot › Student application`. Schema: `WebPage` for the overview
with an `FAQPage` node for the FAQ block, `WebPage` for the hub and forms, `WebPage` for the two
legal documents. No `JobPosting` and no `Course` markup anywhere — participation is unpaid and
voluntary and marking it up as a job would be a misrepresentation to search engines.

### `/pulse/` — overview

1. `PageHero` — "Understand your city. Explore your environment." Lead from the reference copy.
   Actions: *Join the four-city pilot* (primary, internal, `/pulse/pilot/`) and *Open PriSEHAT
   Pulse* (secondary, external). The pilot is the primary action on this site; the product lives
   elsewhere. Aside: three facts — 4 pilot cities, 48 planned places, 8 weeks.
2. Standing disclaimer immediately under the hero, not buried: environmental awareness and civic
   participation; does not diagnose, treat, prevent or predict illness; not a substitute for
   official alerts or professional care.
3. **Four environmental layers** — four cards, each with its telemetry colour (heat amber, air
   neelam, green jade, civic/place mica-muted) carried by an icon **and** a text label, plus a
   "How to read it" caveat taken verbatim in substance from the reference package.
4. **City coverage** — a static 4×4 table, cities as rows, layers as columns, every cell
   "Under verification" as text with an icon, plus a legend explaining all four status values
   (Available / Limited / Under verification / Unavailable). Not a dropdown: all 16 cells read
   the same today, a table is pre-renderable with no JS, is linkable and reads correctly in a
   screen reader, and makes the staged, independent rollout visible at a glance.
5. **How it works** — the five-step journey: Explore, Understand, Make a choice, Participate,
   Follow.
6. **Trust through transparency** — the three provenance points (source and method; time and
   limitations; responsible interpretation) plus the seven-point verification record that every
   public feature must carry, on a `neelam-deep` section.
7. **FAQ** — seven questions from the reference package, as `<details>`, mirrored into `FAQPage`
   schema.
8. `CtaBand` to `/pulse/pilot/`.

### `/pulse/pilot/` — recruitment hub

Hero with the three dates. Then: a date bar (applications close 25 January 2027, subject to
launch readiness; pilot 1 February – 28 March 2027; eight weeks). Capacity table (4 cities × 10
students + 2 households = 40 + 8). Two role panels, student and household, each with eligibility,
commitment and what happens next. The published student rubric, as the five approved criteria
with no weightings. The application lifecycle as a visible sequence, with the register's rule
that submission never creates a selected participant. A "what we ask for, and what we never ask
for" block. Links to the Pulse privacy notice and terms. Both form entry points, whose labels and
behaviour follow the recruitment state flag.

### The two forms

Shared skeleton, copied from `Contact.tsx`: `noValidate`, validate on submit, `aria-invalid`,
`aria-describedby` on each error, focus moved to the first invalid control, `aria-live="polite"`
region for status. Submit is disabled while in flight. A hidden honeypot field and a
time-to-submit floor are included as cheap bot friction, explicitly *not* as the bot protection
register §4 requires — that is server-side.

**Student fields:** full name; email; pilot city (4 options); confirmation of 18+; institution or
most recent place of study and field of study (free text, for the academic-background diversity
criterion, and flagged on the page as the reason it is asked); confirmation of 3–5 hours weekly
for eight weeks; motivation (free text, min 80 characters); interest in climate and health (free
text); how they heard about the pilot; required application consent; optional marketing consent.

**Household fields:** coordinator full name; coordinator email; pilot city; confirmation the
coordinator is 18+; indicative number of adults in the household who might take part (a range,
not names, not ages); what they would like to understand about their local environment (free
text); willingness to give product feedback; required application consent (worded as *household
interest*, with the coordinator acknowledging in the same required consent that they are not
consenting for anyone else); optional marketing consent.

Deliberately absent from both: phone number, date of birth, postal address, Aadhaar, PAN, income,
gender, any health information, any wearable or device data, any WhatsApp field.

### Form states

One flag, `recruitment.state` in `src/content/pulse.ts`:

- `opening-soon` *(the shipping default)* — the full form is rendered, disabled, with an
  explanatory panel above it giving the close date and saying the opening date is still being
  confirmed. Fields are visible so an applicant can see exactly what will be asked and read the
  consent text before committing. Submit is replaced by a disabled control.
- `live` — normal submission.
- `closed` — the form is replaced by a panel giving the close date and pointing at the product and
  the contact address. Fields are not rendered.

On success in `live`: the form is replaced in place by a confirmation panel showing the
backend-issued application reference, what happens next, the privacy notice link and the
withdrawal route. No navigation. The reference is never generated client-side.

### Attribution

`src/lib/pulse-api.ts` captures `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`,
`utm_term` and `ref` from `window.location.search` **inside an effect**, on first touch, into one
`sessionStorage` key, and never overwrites a stored non-empty value with an empty one. This
survives the full page load between `/pulse/` and a form, which a no-router site needs. Referrer
is recorded as origin + path only, with the query string dropped, because a third-party referrer's
query string can carry personal data and §5 forbids personal information in analytics. Nothing
personal is ever put in a URL by this site.

## What is stubbed, and the API contract

`~/Projects/prisehat-pulse-backend/docs/api-contract.md` **did not exist** when this was written.
The client types in `src/lib/pulse-api.ts` are written from register §3 and §2 and must be
reconciled with the backend before the flag is moved to `live`:

- `POST /api/pulse/applications/student` and `POST /api/pulse/applications/household`
- Request: `{ idempotencyKey, city, ...fields, consents: [{ id, version, text, granted }],
  attribution: { utmSource, ..., referrer, landingPath } }`
- Success `201`: `{ reference: string, status: 'submitted' }`
- `422`: `{ errors: { <field>: string } }` → mapped onto the matching field
- `409` capacity reached for that city → a city-specific message
- `503`/`425` recruitment not open → the `opening-soon` panel

The nginx `location /api/pulse/` proxy block is added to `nginx.conf` **commented out**, with the
upstream to fill in. Enabling it before the backend resolves would stop nginx from starting, and
the flag is not `live`, so nothing depends on it yet.

## Calls I made (no founder input was available)

1. **Forms live on this site, not on the application domain.** Per the dispatch brief. It is a
   departure from the reference package's "this page does not collect applications". *Founder
   should confirm*, because it changes which privacy notice governs collection — this design puts
   that notice at `/pulse/privacy/` on this domain.
2. **`opening-soon` is the shipped default state.** §7: "The public application opening date
   remains to be configured." Shipping `live` against a non-existent backend would be a lie.
3. **No phone number collected.** §3 says "only necessary contact and application information" and
   decision 20 restricts the pilot to transactional email. A phone number has no approved use.
   *Founder may want it for selected-applicant coordination* — if so it belongs in the onboarding
   step after selection, not in the application.
4. **The rubric is published as five criteria with no weightings.** §8: "The proposed numerical
   weightings for student selection remain recommendations until formally adopted."
5. **The city matrix is a static table, all 16 cells "Under verification".** §6 is the authority;
   nothing is promoted without a verification record.
6. **Capacity is shown as approved targets, never as live remaining places.** There is no backend
   to count against, and a stale "3 places left" would be worse than no number.
7. **Consent text is versioned in content and sent with the submission** (`pulse-consent-
   application-v1`, `pulse-consent-marketing-v1`) so the backend can store text/version/purpose/
   timestamp as §5 requires.
8. **The privacy notice and terms carry a visible version and effective-date line tied to the
   recruitment state**, and a `TODO(legal)` comment in the source, matching the existing
   `Legal.tsx` convention. Decision 18 requires sign-off before registration *opens*, which is
   exactly the gate the `opening-soon` state holds.
9. **Withdrawal and grievance route is `how-network@healthrytix.com` with a subject convention.**
   *Needs the founder*: §5-before-onboarding requires a named grievance contact and a retention
   schedule; neither exists yet, and the notice says so plainly rather than inventing them.
10. **Footer gets two Pulse links; the header nav is unchanged.** Adding children to the Pulse nav
    item would change `Header.tsx` behaviour and collide with the concurrent reskin.
11. **No `JobPosting`/`Course` schema.** Unpaid voluntary participation marked up as employment
    would misrepresent the programme.
12. **Household adult count is collected as a range, not as people.** Names and ages of other
    adults are collected later, from those adults, by the backend — never from the coordinator.

## Needs the founder

- Confirm calls 1, 3 and 9 above.
- The application opening date and time (§8), which turns the flag to `live`.
- Named grievance officer and the data retention schedule, before onboarding (§5).
- Final rubric weightings and certificate deliverables, if they are to be published.
- Whether the pilot privacy notice and terms as drafted here are the approved launch pack, after
  the legal review §5 requires.

## Left to the builder

Component decomposition within the pages, exact Tailwind utility choices inside the token set,
the shared form primitives' file layout, and the wording of validation messages (following
`Contact.tsx`'s plain, instructional tone).

---

## Addendum, same day: reconciled against the published API contract

The backend's `docs/api-contract.md` ("public API contract v1", marked **frozen for the
public website's forms") appeared after the pages were first built, and the client was
reconciled against it. The contract rejects unknown request fields with `422`, so matching
it exactly is not optional. What changed, and what it costs:

| Assumed | Contract | Resolution |
|---|---|---|
| `POST /api/pulse/applications/{kind}` | `/api/pulse/v1/applications/{kind}` | Client updated; nginx note updated. |
| `{ errors: { field: msg } }` on 422 | `{ error: { code, message, fields: [{field, code, message}] } }` | Client parses the real envelope and maps `fields[].field` onto inputs. |
| Three failure kinds | Twelve stable `error.code` values | Each of `city_capacity_closed`, `duplicate_application`, `consent_version_stale`, `applications_closed`, `collection_not_open`, `rate_limited`, `validation_error`, `attribution_contains_personal_data` now has its own copy. `attribution_contains_personal_data` retries once with attribution dropped. |
| Honeypot named `company` | Named `website` | Renamed. |
| `city` is the city name | `city` is one of four fixed ids | The select now submits `mumbai`/`bengaluru`/`pune`/`delhi-ncr`. |
| Referrer as origin + path | Referrer **host only** | Only the host is stored. A UTM value that looks like an email or a phone number is now dropped client-side rather than sent. |
| Reference at the body root | `application.reference`, format `PLS-[SH]-[Crockford8]` | Client reads the nested field and uppercases it. |
| Two consents | Four documents: `privacy-notice`, `pilot-terms`, `application-consent`, `marketing-consent`, each with a server-issued `version` | `consentPayload()` sends all four. One required tickbox still covers the three required documents, and its text says the applicant has read and accepts the notice and the terms, with links to both. `fetchConsentDocuments()` and `fetchPilotConfig()` exist so the form can display and echo the server's live version; the static `CONSENT_VERSION` is the pre-render fallback. |
| Free text min 80/60 chars | Min 50 | Lowered to 50, so the form never rejects what the server accepts. |

### Three substantive reversals the founder should know about

1. **A phone number is now collected** — required for students, optional for households,
   because the contract requires it. This reverses design call 3, which argued no phone
   number had an approved use. It is defensible under register §3 ("only necessary contact
   and application information"), and it is not on decision 16's forbidden list. The form
   and the privacy notice both state that it is used only if email fails, never for
   marketing, and never over WhatsApp. **If the founder stands by email-only contact, the
   backend must drop the field, not the website.**
2. **Students are asked for more than planned:** course, year of study, a field-of-study
   enum, a weekly-availability enum and optional prior experience. All five are required or
   accepted by the contract and all serve a published selection criterion.
3. **Households are asked for a locality** (neighbourhood or ward, required by the contract)
   and an adult **count** 1–12 rather than a range. Still never names, ages or contact
   details of other adults, which the contract also rejects.

### Added

- `/pulse/withdrawal-confirmed/` — the contract requires this page; the backend redirects to
  it after a withdrawal token is confirmed. It is `hidden` (noindex, out of the sitemap) and
  deliberately shows no reference, email or application detail, because the URL is reachable
  by anyone with the link.
- `requestWithdrawal()` in the client, for the `POST /withdrawals` route.

### Still not wired up, by choice

`GET /coverage` is not fetched. The city matrix is rendered from `pulseCities` in content
instead. All sixteen combinations are `under-verification`, the contract returns
`evidence: null` for every one of them, and the matrix must pre-render for SEO and for
visitors without JavaScript. **When the first combination is signed off as `available` or
`limited`, this must change:** register §6 and the contract both require `source`,
`classification`, `geographicCoverage`, `dataTimestamp` and `limitations` to be shown for
any such layer, and content alone cannot carry that honestly.

`GET /form-token` is likewise not fetched; the client sends `formToken: null`, which the
contract accepts at launch (`FORM_TOKEN_REQUIRED=false`).
