import emailjs from '@emailjs/browser';
import { emailjsConfig } from '../config/emailjs';
import { PHONE_MAIN } from '../config/contact';
import { EMAILS } from '../config/business';

export interface Enquiry {
  name: string;
  phone: string;
  message: string;
  email?: string;
}

const SENT = 'Thank you. Your message has been sent. We will contact you on the phone number you gave.';
const NOT_SENT = `Sorry, your message was not sent. Please call or WhatsApp us on ${PHONE_MAIN.label}, or email ${EMAILS[0]}.`;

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

export async function sendEnquiry(form: Enquiry): Promise<{ ok: boolean; message: string }> {
  const enquiry = { ...form, phone: `+91 ${normalisePhone(form.phone)}` };
  try {
    await sendEmail(enquiry);
    return { ok: true, message: SENT };
  } catch (error) {
    console.error('Enquiry not sent:', error);
    return { ok: false, message: NOT_SENT };
  }
}
