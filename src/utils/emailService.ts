import emailjs from '@emailjs/browser';
import { emailjsConfig } from '../config/emailjs';

export interface ContactFormData {
  name: string;
  phone: string;
  message: string;
  email?: string;
  subject?: string;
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

export interface EmailServiceResponse {
  success: boolean;
  message: string;
}

export const SEND_FAILED_MESSAGE =
  'Sorry, your message was not sent. Please call or WhatsApp us on 91515 77755, or email pravinbalda79@gmail.com.';

export const sendContactEmail = async (formData: ContactFormData): Promise<EmailServiceResponse> => {
  try {
    // Validate required fields
    if (!formData.name || !formData.phone || !formData.message) {
      return {
        success: false,
        message: 'Please fill in your name, phone number and message.'
      };
    }

    // Email is optional, so check its format only when one is given
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      return {
        success: false,
        message: 'Please enter a valid email address.'
      };
    }

    const phone = normalisePhone(formData.phone);
    if (!phone) {
      return {
        success: false,
        message: 'Please enter a valid phone number.'
      };
    }

    // Prepare email template parameters
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email || 'Not given',
      reply_to: formData.email || '',
      phone: `+91 ${phone}`,
      subject: formData.subject || 'Website enquiry',
      message: formData.message,
      inquiry_type: 'Contact Form Submission',
      timestamp: new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
    };

    // Send email using EmailJS
    const response = await emailjs.send(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      templateParams,
      emailjsConfig.publicKey
    );

    if (response.status === 200) {
      return {
        success: true,
        message: 'Thank you. Your message has been sent. We will contact you on the phone number you gave.'
      };
    } else {
      throw new Error('Failed to send email');
    }

  } catch (error) {
    console.error('EmailJS Error:', error);
    
    return {
      success: false,
      message: SEND_FAILED_MESSAGE
    };
  }
};
