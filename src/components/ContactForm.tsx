import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { EMAILS } from '../config/business';
import { PHONE_MAIN } from '../config/contact';
import { useLocalPath, useStrings } from '../i18n';
import { normalisePhone, sendEnquiry } from '../utils/enquiry';
import { track } from '../utils/analytics';

const EMPTY = { name: '', phone: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const t = useStrings().form;
  const local = useLocalPath();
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
      phone: normalisePhone(form.phone) ? undefined : t.phoneError,
      email: !form.email || EMAIL_PATTERN.test(form.email) ? undefined : t.emailError
    };
    setErrors(found);
    setStatus(null);
    if (found.phone || found.email) return;

    setSending(true);
    const ok = await sendEnquiry(form);
    setSending(false);
    setStatus({ ok, message: ok ? t.sent : t.notSent(PHONE_MAIN.label, EMAILS[0]) });
    if (ok) {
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

  const [before, link, after] = t.privacy;

  return (
    <form id="contact-form" className="contact-form" onSubmit={submit}>
      <label className="field">
        <span>{t.name}</span>
        <input name="name" type="text" autoComplete="name" required value={form.name} onChange={set} />
      </label>
      <label className="field">
        <span>{t.phone}</span>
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
        <span>{t.email}</span>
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
        <span>{t.message}</span>
        <textarea name="message" rows={5} required value={form.message} onChange={set} />
      </label>
      {status && (
        <p className={status.ok ? 'notice notice-ok' : 'notice notice-error'} role={status.ok ? 'status' : 'alert'}>
          {status.message}
        </p>
      )}
      <button type="submit" className="button button-brick" disabled={sending}>
        <Send aria-hidden="true" />
        {sending ? t.sending : t.send}
      </button>
      <p>
        {before}
        <a href={local('/privacy/')}>{link}</a>
        {after}
      </p>
    </form>
  );
}
