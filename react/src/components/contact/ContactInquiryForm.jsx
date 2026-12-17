import { useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send, ShieldCheck } from 'lucide-react';
import { servicesCatalog } from '../../data/servicesData';
import { messageService } from '../../services/messageService';
import { serviceItemService } from '../../services/portfolioService';
import { useFetch } from '../../hooks/useFetch';
import { isValidEmail } from '../../utils/validators';

const DEFAULT_SERVICE_TITLES = servicesCatalog.map((s) => s.title);

const BUDGET_OPTIONS = [
  'Prefer to discuss',
  'Under $500',
  '$500 – $1,500',
  '$1,500 – $3,000',
  '$3,000+',
];

function resolveInitialService(subject, catalog) {
  if (!subject) return catalog[0]?.title || 'Web Development';
  const matched = catalog.find((s) =>
    subject.toLowerCase().includes(s.title.toLowerCase())
  );
  return matched ? matched.title : catalog[0]?.title || 'Web Development';
}

export function ContactInquiryForm({ initialSubject = '' }) {
  const { data: liveServices } = useFetch(serviceItemService.list, servicesCatalog);

  const serviceOptions = useMemo(() => {
    const titles = liveServices?.length
      ? liveServices.map((s) => s.title).filter(Boolean)
      : DEFAULT_SERVICE_TITLES;
    return [...new Set([...titles, 'Full-Stack Project Collaboration', 'General Inquiry / Other'])];
  }, [liveServices]);

  const mountedAtRef = useRef(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: initialSubject,
    service: resolveInitialService(initialSubject, servicesCatalog),
    budget: '',
    message: '',
    website: '', // Honeypot field for bot filtering
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  function validate() {
    const errors = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidEmail(form.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      errors.subject = 'Please provide a brief subject.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please write at least 10 characters describing your message.';
    }
    return errors;
  }

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: '' }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (mountedAtRef.current === null) {
      mountedAtRef.current = Date.now();
    }

    // Honeypot & fast-bot spam check
    if (form.website.trim().length > 0) {
      setStatus({ type: 'error', text: 'Submission blocked by spam protection.' });
      return;
    }

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({ type: 'error', text: 'Please fix the highlighted fields before sending.' });
      return;
    }

    setStatus({ type: 'loading', text: 'Sending your message...' });
    try {
      const response = await messageService.submit({
        full_name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        service: form.service,
        budget: form.budget,
        message: form.message.trim(),
        website: form.website,
      });

      setForm({
        name: '',
        email: '',
        subject: '',
        service: serviceOptions[0],
        budget: '',
        message: '',
        website: '',
      });
      setFieldErrors({});
      setStatus({
        type: 'success',
        text: response.message || 'Message received! Thank you for reaching out.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Unable to send message right now. Please try again shortly.',
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-zinc-800/90 bg-surface p-6 shadow-xl shadow-black/30 transition-colors duration-200 hover:border-brand/40 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-4">
        <div>
          <h3 className="text-xl font-bold text-white">Send a Message</h3>
          <p className="mt-1 text-xs text-muted">
            Fill out the form below and your inquiry will be saved directly for Solomon Tareke.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-canvas px-3 py-1 text-[11px] font-medium text-zinc-400">
          <ShieldCheck className="h-3.5 w-3.5 text-brand" />
          Spam Protected
        </span>
      </div>

      {/* Hidden Honeypot Anti-Spam Field */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-website">Leave this field blank</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-zinc-200">
            Full Name <span className="text-brand">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your full name"
            required
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40"
          />
          {fieldErrors.name && (
            <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-zinc-200">
            Email Address <span className="text-brand">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            required
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-service" className="mb-1.5 block text-xs font-semibold text-zinc-200">
            Service Interested In
          </label>
          <select
            id="contact-service"
            value={form.service}
            onChange={(e) => updateField('service', e.target.value)}
            className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40"
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option} className="bg-surface text-white">
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-budget" className="mb-1.5 block text-xs font-semibold text-zinc-200">
            Project Budget <span className="text-zinc-500">(optional)</span>
          </label>
          <select
            id="contact-budget"
            value={form.budget}
            onChange={(e) => updateField('budget', e.target.value)}
            className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40"
          >
            <option value="" className="bg-surface text-zinc-400">
              Select budget range (optional)
            </option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-surface text-white">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-zinc-200">
          Subject <span className="text-brand">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="What would you like to build or discuss?"
          required
          value={form.subject}
          onChange={(e) => updateField('subject', e.target.value)}
          aria-invalid={Boolean(fieldErrors.subject)}
          className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40"
        />
        {fieldErrors.subject && (
          <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.subject}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-zinc-200">
          Message <span className="text-brand">*</span>
        </label>
        <textarea
          id="contact-message"
          rows="5"
          placeholder="Share your goals, timeline, or key features..."
          required
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/40"
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.message}</p>
        )}
      </div>

      {status.text && (
        <div
          role={status.type === 'error' ? 'alert' : 'status'}
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
            status.type === 'error'
              ? 'border-rose-500/35 bg-rose-500/10 text-rose-300'
              : status.type === 'success'
                ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                : 'border-brand/35 bg-brand/10 text-orange-200'
          }`}
        >
          {status.type === 'error' ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          ) : status.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={status.type === 'loading'}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status.type === 'loading' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          <span>{status.type === 'loading' ? 'Sending...' : 'Send Message'}</span>
        </button>

        <p className="text-xs text-zinc-500">Rate-limited &amp; validated via SeleXcode API</p>
      </div>
    </form>
  );
}
