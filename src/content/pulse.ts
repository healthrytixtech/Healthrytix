/**
 * PriSEHAT Pulse — approved programme facts.
 *
 * Single source for every number, date and caveat the public Pulse pages state.
 * Values come from the approved management register (23/23 decisions approved):
 * decisions 1–13 for the pilot, 14–21 for brand and privacy, 22–23 for the backend,
 * and sections 3, 5, 6 and 7 for the workflow, privacy baseline, feature rollout and dates.
 *
 * Nothing here may be changed without a management decision. In particular the
 * feature statuses in `pulseCities` stay `under-verification` until the responsible
 * data owner has recorded source, coverage, method, timestamp and limitations
 * for that one city-and-layer combination (register section 6).
 */

export type RecruitmentState = 'live' | 'opening-soon' | 'closed';

export type FeatureStatus = 'available' | 'limited' | 'under-verification' | 'unavailable';

export type LayerId = 'heat' | 'air' | 'green' | 'civic';

export type CityId = 'mumbai' | 'bengaluru' | 'pune' | 'delhi-ncr';

export type PulseCity = {
  id: CityId;
  name: string;
  studentPlaces: number;
  householdPlaces: number;
  features: Record<LayerId, FeatureStatus>;
  note: string;
};

/**
 * Whether the public application forms accept submissions.
 *
 * - `opening-soon` — forms are shown, read-only, with the closing date. The public
 *   application opening date is still to be configured (register section 7/8).
 * - `live` — forms submit to the dedicated Pulse backend.
 * - `closed` — forms are withdrawn and replaced by a notice.
 *
 * Move to `live` only once the privacy launch pack is approved (decision 18) and the
 * backend is reachable at /api/pulse/.
 */
export const recruitment = {
  state: 'opening-soon' as RecruitmentState,
  applicationsClose: '25 January 2027',
  applicationsCloseCaveat: 'subject to launch readiness',
  pilotStart: '1 February 2027',
  pilotEnd: '28 March 2027',
  pilotDates: '1 February – 28 March 2027',
  durationWeeks: 8,
  studentPlaces: 40,
  householdPlaces: 8,
  studentPlacesPerCity: 10,
  householdPlacesPerCity: 2,
  studentHoursPerWeek: '3–5 hours',
  minimumAge: 18,
};

export const totalPlaces = recruitment.studentPlaces + recruitment.householdPlaces;

const allUnderVerification: Record<LayerId, FeatureStatus> = {
  heat: 'under-verification',
  air: 'under-verification',
  green: 'under-verification',
  civic: 'under-verification',
};

export const pulseCities: PulseCity[] = [
  {
    id: 'mumbai',
    name: 'Mumbai',
    studentPlaces: 10,
    householdPlaces: 2,
    features: { ...allUnderVerification },
    note: 'Mumbai feature activation follows feature-by-feature verification and product sign-off.',
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    studentPlaces: 10,
    householdPlaces: 2,
    features: { ...allUnderVerification },
    note: 'Bengaluru feature activation follows feature-by-feature verification and product sign-off.',
  },
  {
    id: 'pune',
    name: 'Pune',
    studentPlaces: 10,
    householdPlaces: 2,
    features: { ...allUnderVerification },
    note: 'Pune feature activation follows feature-by-feature verification and product sign-off.',
  },
  {
    id: 'delhi-ncr',
    name: 'Delhi NCR',
    studentPlaces: 10,
    householdPlaces: 2,
    features: { ...allUnderVerification },
    note: 'Delhi NCR feature activation follows feature-by-feature verification and product sign-off.',
  },
];

export const cityNames = pulseCities.map((c) => c.name);

/**
 * The four environmental layers, each independently configurable per city (decision 4).
 *
 * `signalClass` and `dotClass` carry the fixed telemetry meanings: heat is amber,
 * air is neelam, green space is jade, place is mica. Colour is never the only channel —
 * every use pairs it with the layer name and an icon.
 */
export const layers: {
  id: LayerId;
  name: string;
  kicker: string;
  body: string;
  readIt: string;
  signalClass: string;
  dotClass: string;
  tintClass: string;
}[] = [
  {
    id: 'heat',
    name: 'Heat and thermal stress',
    kicker: 'Thermal context',
    body: 'Explore local heat conditions and calculated thermal-stress indices where verified data inputs are available.',
    readIt:
      'A calculated index or estimate is not a direct sensor measurement, and it is not a prediction of heat illness for any individual.',
    signalClass: 'text-amber',
    dotClass: 'bg-amber',
    tintClass: 'bg-amber-soft',
  },
  {
    id: 'air',
    name: 'Air quality',
    kicker: 'Air context',
    body: 'Understand air-quality context with attention to the pollutant, source, location, resolution and update time.',
    readIt:
      'Modelled or interpolated estimates must be distinguished from official monitoring-station observations. A reading is not a guarantee of safe exposure.',
    signalClass: 'text-neelam',
    dotClass: 'bg-neelam',
    tintClass: 'bg-neelam-tint',
  },
  {
    id: 'green',
    name: 'Green spaces and density',
    kicker: 'Urban nature',
    body: 'Explore mapped green cover, green-density estimates and public green spaces where datasets support them.',
    readIt:
      'A mapped green area does not guarantee public access, shade, opening hours or route safety. Check locally before you set out.',
    signalClass: 'text-jade',
    dotClass: 'bg-jade',
    tintClass: 'bg-jade-soft',
  },
  {
    id: 'civic',
    name: 'Civic reporting',
    kicker: 'Citizen participation',
    body: 'Record local environmental concerns and follow the status of a report through the platform’s reporting journey.',
    readIt:
      'A submitted, reviewed or published report is not proof of municipal acceptance, action or resolution. The status describes where the report sits in the platform’s own workflow.',
    signalClass: 'text-mica-earth',
    dotClass: 'bg-mica-muted',
    tintClass: 'bg-mica',
  },
];

export const featureStatusLabels: Record<FeatureStatus, { label: string; detail: string }> = {
  available: {
    label: 'Available',
    detail: 'Source, coverage, methodology, update behaviour and limitations have been verified and approved.',
  },
  limited: {
    label: 'Limited',
    detail: 'The feature exists but has known geographic, temporal, source or capability limitations that are explained in the product.',
  },
  'under-verification': {
    label: 'Under verification',
    detail: 'Data or product validation is incomplete. This is the default for every city and layer until sign-off.',
  },
  unavailable: {
    label: 'Unavailable',
    detail: 'The feature is not being offered for that city at this time.',
  },
};

export const coverageUpdatedLabel = 'Awaiting verification sign-off';

/** Published student selection rubric (decision 10). Weightings are not published:
 *  register section 8 records them as recommendations until formally adopted. */
export const studentRubric: { criterion: string; detail: string }[] = [
  {
    criterion: 'Eligibility',
    detail: 'Aged 18 or over, based in one of the four pilot cities and able to take part for the full eight weeks.',
  },
  {
    criterion: 'Motivation',
    detail: 'A clear, specific reason for wanting to take part and for contributing feedback.',
  },
  {
    criterion: 'Availability',
    detail: `A realistic commitment of ${recruitment.studentHoursPerWeek} each week for the duration of the pilot.`,
  },
  {
    criterion: 'Climate-health interest',
    detail: 'Demonstrated interest in the environment, public health or the connection between the two.',
  },
  {
    criterion: 'Academic-background diversity',
    detail: 'A mix of disciplines across each city cohort, so the feedback is not drawn from one field alone.',
  },
];

export const householdCriteria: { criterion: string; detail: string }[] = [
  { criterion: 'Adult participation', detail: 'Every participating member of the household is aged 18 or over.' },
  { criterion: 'City representation', detail: 'A spread of households across all four pilot cities.' },
  { criterion: 'Availability', detail: 'Able to take part across the eight-week pilot period.' },
  { criterion: 'Product feedback', detail: 'Willing to share practical feedback on how the information reads and works.' },
];

/** Application lifecycle (register section 3). A submission never creates a selected participant. */
export const lifecycle: string[] = [
  'Submitted',
  'Under review',
  'Need information',
  'Selected, waitlisted or not selected',
  'Onboarding pending',
  'Onboarded',
  'Completed or withdrawn',
  'Archived',
];

export const journey: { step: string; body: string }[] = [
  { step: 'Explore', body: 'Choose a city and open an available environmental layer.' },
  { step: 'Understand', body: 'Read the source, method, update time and limitations.' },
  { step: 'Make a choice', body: 'Use the context to inform everyday environmental awareness.' },
  { step: 'Participate', body: 'Share a local report where civic reporting is enabled.' },
  { step: 'Follow', body: 'Check the report status and learn what happens next.' },
];

export const trustPoints: { title: string; body: string }[] = [
  {
    title: 'Source and method',
    body: 'Each environmental layer states its provider, geographic coverage, method and version, and whether a value is observed, calculated or modelled.',
  },
  {
    title: 'Time and limitations',
    body: 'Timestamps and known limitations are shown. A value becomes less representative as conditions change, or when coverage is coarse.',
  },
  {
    title: 'Responsible interpretation',
    body: 'Use environmental information for awareness and informed choices. Follow official alerts and professional advice where they apply.',
  },
];

/** The record every public feature must carry before it leaves "under verification" (section 6). */
export const verificationRecord: string[] = [
  'Feature name and city',
  'Source or provider, with a source link where permitted',
  'Geographic coverage and resolution',
  'Observed, calculated or modelled classification',
  'Method and version, where applicable',
  'Update frequency and last-updated timestamp',
  'Known limitations and the public wording they require',
  'Verifying owner and sign-off date',
];

export const faqs: { q: string; a: string }[] = [
  {
    q: 'Is PriSEHAT Pulse a medical or diagnostic tool?',
    a: 'No. Pulse is an environmental-awareness and civic-participation experience. It does not diagnose, treat, prevent or predict an individual’s illness, and it is not a substitute for official emergency alerts or professional care.',
  },
  {
    q: 'Are all environmental readings live?',
    a: 'Not necessarily. A layer may use an observed reading, a calculated index or a modelled estimate. The source, method, location and update time are shown with the relevant information. This website does not display live readings.',
  },
  {
    q: 'Are all four features available in every pilot city?',
    a: 'No. Heat, air, green space and civic reporting are configured independently for each city. The rollout is staged, and a feature is described as available only after its data coverage and limitations have been verified.',
  },
  {
    q: 'What is the student time commitment?',
    a: `The approved student commitment is ${recruitment.studentHoursPerWeek} per week for ${recruitment.durationWeeks} weeks. Participation is unpaid and voluntary. A completion certificate is based on agreed deliverables and participation requirements; it is not an employment or internship offer.`,
  },
  {
    q: 'Can a family coordinator consent for everyone in the household?',
    a: 'No. A coordinator may register household interest, but a coordinator cannot consent on behalf of other adults. Every adult participant must be aged 18 or over and give their own consent before their personal information or feedback is collected.',
  },
  {
    q: 'Does a civic report guarantee municipal action?',
    a: 'No. A report’s status describes its position in the platform’s reporting workflow. It is not proof of municipal acceptance, action or resolution.',
  },
  {
    q: 'How do I apply to the pilot?',
    a: 'Through the student application or the household expression of interest on this website. Applying does not guarantee a place: selection depends on eligibility, review against the published rubric and city capacity.',
  },
  {
    q: 'How will Healthrytix contact me about my application?',
    a: 'By email only. The pilot uses authenticated transactional email for acknowledgements, requests for information and decisions. There is no WhatsApp channel for this pilot and we do not ask for a phone number.',
  },
];

/**
 * Consent wording shown on the forms and quoted in the privacy notice.
 *
 * The id, version and text are sent with every submission so the backend can record
 * text, version, purpose, timestamp and applicant, as the privacy launch baseline
 * requires (register section 5). Changing any `text` below requires a new `version`.
 */
export const consents = {
  application: {
    id: 'pulse-application-consent',
    version: 'v1',
    purpose: 'Assessing this application and contacting the applicant about it',
    text:
      'I agree that Healthrytix may use the information in this form to assess my application for the PriSEHAT Pulse pilot and to contact me by email about it. I have read the Pulse pilot privacy notice and the pilot terms.',
  },
  marketing: {
    id: 'pulse-marketing-consent',
    version: 'v1',
    purpose: 'Optional updates about Healthrytix programmes',
    text:
      'Optional: I would also like to receive occasional email updates from Healthrytix about its programmes. I can withdraw this at any time, and it has no effect on my application.',
  },
  /** Added to the required consent on the household form only. A coordinator registers
   *  interest; they do not consent for anyone else (register sections 2 and 3). */
  householdAcknowledgement:
    'I understand that I am registering my household’s interest only, and that I cannot consent on behalf of any other adult. Each adult who takes part will be contacted separately and must give their own consent before any of their personal information is collected.',
} as const;

export const dataWeAsk: string[] = [
  'Your name and email address, so we can reply to you',
  'Which of the four pilot cities you would take part in',
  'Confirmation that you are 18 or over',
  'For students: where you study or last studied and your field of study, which is how the academic-background diversity criterion is assessed',
  'For students: your availability, motivation and interest in climate and health',
  'For households: roughly how many adults might take part, as a range',
  'How you heard about the pilot, and the campaign parameters in the link you arrived through',
];

export const dataWeNeverAsk: string[] = [
  'Aadhaar number, PAN or any other government identifier',
  'Any diagnosis, symptom, medical record or other health information',
  'Biometrics, or data from a wearable or fitness device',
  'A phone number — the pilot communicates by email only, and there is no WhatsApp channel',
  'Date of birth or postal address — a confirmation that you are 18 or over and your city are enough',
  'Names, ages or contact details of anyone other than you',
];

/** The non-negotiable framing. Rendered on every public Pulse route. */
export const PULSE_DISCLAIMER =
  'PriSEHAT Pulse is an environmental-awareness and civic-participation experience. It does not diagnose, treat, prevent or predict illness, and it is not a substitute for official emergency alerts or professional care.';

export const legalVersion = {
  version: '1.0 (draft for review)',
  effective: '25 December 2026',
};

export const pulseMeta = {
  overview: {
    title: 'PriSEHAT Pulse | Understand Your City, Explore Your Environment | Healthrytix',
    description:
      'PriSEHAT Pulse brings heat, air-quality, green-space and civic-reporting context together for Mumbai, Bengaluru, Pune and Delhi NCR. Environmental awareness and civic participation, not medical advice.',
  },
  pilot: {
    title: 'Join the PriSEHAT Pulse Four-City Pilot | Healthrytix',
    description:
      'Apply for the eight-week PriSEHAT Pulse pilot across Mumbai, Bengaluru, Pune and Delhi NCR: 40 student places and 8 family households. Applications close 25 January 2027. Unpaid and voluntary.',
  },
  student: {
    title: 'Student Application | PriSEHAT Pulse Pilot | Healthrytix',
    description:
      'Apply as a student participant in the PriSEHAT Pulse pilot: 10 places per city, 3–5 hours a week for eight weeks, unpaid and voluntary, with a certificate based on agreed deliverables.',
  },
  household: {
    title: 'Family Household Interest | PriSEHAT Pulse Pilot | Healthrytix',
    description:
      'Register your household’s interest in the PriSEHAT Pulse pilot: two households per city across Mumbai, Bengaluru, Pune and Delhi NCR. Every adult consents independently.',
  },
  privacy: {
    title: 'Pulse Pilot Privacy Notice | PriSEHAT Pulse | Healthrytix',
    description:
      'What the PriSEHAT Pulse pilot collects, why, how long it is kept, who sees it, and how to withdraw your consent or raise a concern.',
  },
  terms: {
    title: 'Pulse Pilot Terms | PriSEHAT Pulse | Healthrytix',
    description:
      'Eligibility, participation, selection, time commitment and the voluntary, unpaid status of the PriSEHAT Pulse four-city pilot.',
  },
};
