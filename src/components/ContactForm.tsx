'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot anti-spam
}

type FormErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value: string, preserveNewlines = false): string {
  const withoutControls = preserveNewlines
    ? value.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ');
  return withoutControls.trim();
}

function resolveFormspreeEndpoint(): string | null {
  const raw = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim();
  if (!raw) return null;
  if (raw.startsWith('https://formspree.io/')) {
    return raw;
  }
  const cleanId = raw.replace(/^\/+|\/+$/g, '');
  return cleanId ? `https://formspree.io/f/${cleanId}` : null;
}

export function ContactForm() {
  const { t } = useLanguage();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; title: string; detail?: string } | null>(null);
  const lastSubmitAtRef = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);

  const validate = (draft: FormValues): FormErrors => {
    const next: FormErrors = {};
    const cleanName = sanitizeText(draft.name);
    const cleanEmail = sanitizeText(draft.email);
    const cleanSubject = sanitizeText(draft.subject);
    const cleanMessage = sanitizeText(draft.message, true);

    if (cleanName.length < 2) {
      next.name = t.contact.validation.nameRequired;
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      next.email = t.contact.validation.emailInvalid;
    }
    if (cleanSubject.length < 3) {
      next.subject = t.contact.validation.subjectRequired;
    }
    if (cleanMessage.length < 10) {
      next.message = t.contact.validation.messageRequired;
    }
    return next;
  };

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (status) {
      setStatus(null);
    }
    if (field !== 'website' && errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const now = Date.now();
    if (now - lastSubmitAtRef.current < 4000) {
      return;
    }

    // Honeypot triggered: silently simulate success without sending request
    if (values.website.trim().length > 0) {
      setStatus({ type: 'success', title: t.contact.successTitle, detail: t.contact.successBody });
      setValues({ name: '', email: '', subject: '', message: '', website: '' });
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus(null);
      const firstKey = Object.keys(validationErrors)[0] as keyof FormErrors;
      const targetEl = formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`);
      targetEl?.focus();
      return;
    }

    const endpoint = resolveFormspreeEndpoint();
    if (!endpoint) {
      setStatus({ type: 'error', title: t.contact.errorUnconfigured });
      return;
    }

    const cleanName = sanitizeText(values.name).slice(0, 120);
    const cleanEmail = sanitizeText(values.email).slice(0, 160);
    const cleanSubject = sanitizeText(values.subject).slice(0, 180);
    const cleanMessage = sanitizeText(values.message, true).slice(0, 4000);

    setIsSubmitting(true);
    setStatus(null);
    lastSubmitAtRef.current = now;

    try {
      const formData = new FormData();
      formData.append('name', cleanName);
      formData.append('email', cleanEmail);
      formData.append('subject', cleanSubject);
      formData.append('_subject', `[Portfolio] ${cleanSubject}`);
      formData.append('message', cleanMessage);

      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setValues({ name: '', email: '', subject: '', message: '', website: '' });
        setErrors({});
        setStatus({
          type: 'success',
          title: t.contact.successTitle,
          detail: t.contact.successBody,
        });
      } else {
        let apiError = t.contact.errorGeneric;
        try {
          const payload = (await response.json()) as { error?: string; errors?: { message?: string }[] };
          if (payload?.errors?.[0]?.message) {
            apiError = payload.errors[0].message;
          } else if (payload?.error) {
            apiError = payload.error;
          }
        } catch {
          // Mantém mensagem amigável padrão se o corpo não for JSON
        }
        setStatus({ type: 'error', title: apiError });
      }
    } catch {
      setStatus({ type: 'error', title: t.contact.errorNetwork });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full rounded-xl border bg-[#0c0c16]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:outline-none focus:ring-2 focus:ring-violet-500/25 disabled:opacity-60';

  return (
    <div className="rounded-2xl border border-violet-500/30 bg-black/55 p-6 sm:p-7">
      <div className="mb-5">
        <h3 className="font-display text-lg font-bold text-white">{t.contact.formTitle}</h3>
        <p className="mt-1 text-xs text-slate-400">{t.contact.formSubtitle}</p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot anti-spam */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => handleFieldChange('website', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs text-slate-300">
              {t.contact.nameLabel}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={120}
              disabled={isSubmitting}
              placeholder={t.contact.namePlaceholder}
              value={values.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={`${inputBaseClass} ${
                errors.name ? 'border-rose-500/60 focus:border-rose-400' : 'border-violet-500/25 focus:border-purple-400'
              }`}
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" className="mt-1 text-xs text-rose-400">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs text-slate-300">
              {t.contact.emailInputLabel}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={160}
              disabled={isSubmitting}
              placeholder={t.contact.emailPlaceholder}
              value={values.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={`${inputBaseClass} ${
                errors.email ? 'border-rose-500/60 focus:border-rose-400' : 'border-violet-500/25 focus:border-purple-400'
              }`}
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="mt-1 text-xs text-rose-400">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-1.5 block font-mono text-xs text-slate-300">
            {t.contact.subjectLabel}
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            maxLength={180}
            disabled={isSubmitting}
            placeholder={t.contact.subjectPlaceholder}
            value={values.subject}
            onChange={(e) => handleFieldChange('subject', e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            className={`${inputBaseClass} ${
              errors.subject ? 'border-rose-500/60 focus:border-rose-400' : 'border-violet-500/25 focus:border-purple-400'
            }`}
          />
          {errors.subject && (
            <p id="contact-subject-error" role="alert" className="mt-1 text-xs text-rose-400">
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs text-slate-300">
            {t.contact.messageLabel}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            maxLength={4000}
            disabled={isSubmitting}
            placeholder={t.contact.messagePlaceholder}
            value={values.message}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`${inputBaseClass} resize-y ${
              errors.message ? 'border-rose-500/60 focus:border-rose-400' : 'border-violet-500/25 focus:border-purple-400'
            }`}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="mt-1 text-xs text-rose-400">
              {errors.message}
            </p>
          )}
        </div>

        <AnimatePresence mode="wait">
          {status && (
            <motion.div
              key={status.type + status.title}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              role="status"
              aria-live="polite"
              className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                status.type === 'success'
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              )}
              <div>
                <p className="font-semibold">{status.title}</p>
                {status.detail && <p className="mt-0.5 text-slate-300">{status.detail}</p>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-purple-400/40 bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.35)] transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{t.contact.submittingBtn}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>{t.contact.submitBtn}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
