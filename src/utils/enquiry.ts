import emailjs from '@emailjs/browser';
import { emailjsConfig } from '../config/emailjs';

export interface Enquiry {
  name: string;
  phone: string;
  message: string;
  email?: string;
}

/**
 * Returns the 10-digit Indian number, or null if it is not one.
 * Accepts the +91, 91 and 0 prefixes that phones add when they autofill.
 */
export const normalisePhone = (value: string): string | null => {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return null;
};

// Google Apps Script address from docs/enquiry-sheet. Enquiries are only emailed when this is not set.
const SHEET_URL: string | undefined = import.meta.env.VITE_ENQUIRY_SHEET_URL;
export const sheetEnabled = !!SHEET_URL;
const SHEET_TIMEOUT_MS = 15000;

async function saveToSheet(enquiry: Enquiry) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), SHEET_TIMEOUT_MS);
  try {
    // A plain text body avoids a CORS preflight, which Apps Script cannot answer
    const response = await fetch(SHEET_URL!, {
      method: 'POST',
      body: JSON.stringify({ ...enquiry, page: window.location.pathname }),
      signal: abort.signal
    });
    const result = await response.json();
    if (!result.ok) throw new Error(`Enquiry sheet: ${result.error}`);
  } finally {
    clearTimeout(timer);
  }
}

const sendEmail = (enquiry: Enquiry) =>
  emailjs.send(
    emailjsConfig.serviceId,
    emailjsConfig.templateId,
    {
      from_name: enquiry.name,
      from_email: enquiry.email || 'Not given',
      reply_to: enquiry.email || '',
      phone: enquiry.phone,
      subject: 'Website enquiry',
      message: enquiry.message,
      inquiry_type: 'Contact Form Submission',
      timestamp: new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'long',
        timeStyle: 'short'
      })
    },
    emailjsConfig.publicKey
  );

/** Resolves true if the enquiry reached the business by email or by the sheet. */
export async function sendEnquiry(form: Enquiry): Promise<boolean> {
  const enquiry = { ...form, phone: `+91 ${normalisePhone(form.phone)}` };
  const results = await Promise.allSettled([sendEmail(enquiry), ...(sheetEnabled ? [saveToSheet(enquiry)] : [])]);
  for (const result of results) {
    if (result.status === 'rejected') console.error('Enquiry not delivered by one route:', result.reason);
  }
  // Reaching the business by either route is enough
  return results.some((result) => result.status === 'fulfilled');
}
