import { company } from '../content/site';

export type Enquiry = {
  name: string;
  organisation: string;
  email: string;
  type: string;
  message: string;
};

export const enquiryTypes = [
  'Government / public health',
  'Research / academic collaboration',
  'Corporate / institutional partnership',
  'ECO World partnership',
  'PriSEHAT / technology',
  'Innovation / incubation',
  'Media / marketing',
  'Other',
];

/** Builds a mailto: link to the Healthrytix inbox with the enquiry pre-filled. */
export function enquiryMailto(data: Enquiry): string {
  const subject = `Partnership enquiry: ${data.type} (${data.organisation})`;
  const body = [
    `Name: ${data.name}`,
    `Organisation: ${data.organisation}`,
    `Email: ${data.email}`,
    `Enquiry type: ${data.type}`,
    '',
    data.message,
  ].join('\n');
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
