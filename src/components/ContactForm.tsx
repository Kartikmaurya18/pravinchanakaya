import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { normalisePhone, sendEnquiry } from '../utils/enquiry';
import { track } from '../utils/analytics';

const EMPTY = { name: '', phone: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<{ phone?: string; email?: string }>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const set = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const found = {
      phone: normalisePhone(form.phone) ? undefined : 'Enter a 10-digit phone number',
      email: !form.email || EMAIL_PATTERN.test(form.email) ? undefined : 'Enter a valid email, or leave it empty'
    };
    setErrors(found);
    setStatus(null);
    if (found.phone || found.email) return;

    setSending(true);
    const result = await sendEnquiry(form);
    setSending(false);
    setStatus(result);
    if (result.ok) {
      setForm(EMPTY);
      track('quote_request', { source: 'contact_form' });
    }
  };

  const error = (name: 'phone' | 'email') =>
    errors[name] && (
      <span className="field-error" id={`${name}-error`} role="alert">
        {errors[name]}
      </span>
    );

  return (
    <form id="contact-form" className="contact-form" onSubmit={submit}>
      <label className="field">
        <span>Your name</span>
        <input name="name" type="text" autoComplete="name" required value={form.name} onChange={set} />
      </label>
      <label className="field">
        <span>Phone number</span>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          value={form.phone}
          onChange={set}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />
        {error('phone')}
      </label>
      <label className="field">
        <span>Email (optional)</span>
        <input
          name="email"
          type="text"
          inputMode="email"
          autoComplete="email"
          value={form.email}
          onChange={set}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {error('email')}
      </label>
      <label className="field">
        <span>What do you need? Include length, height and place</span>
        <textarea name="message" rows={5} required value={form.message} onChange={set} />
      </label>
      {status && (
        <p className={status.ok ? 'notice notice-ok' : 'notice notice-error'} role={status.ok ? 'status' : 'alert'}>
          {status.message}
        </p>
      )}
      <button type="submit" className="button button-brick" disabled={sending}>
        <Send aria-hidden="true" />
        {sending ? 'Sending...' : 'Send message'}
      </button>
      <p>
        We use these details to answer you. See the <a href="/privacy/">privacy page</a>.
      </p>
    </form>
  );
}
