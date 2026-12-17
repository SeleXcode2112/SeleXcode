import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Download, Mail, MapPin, Send } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons';
import { siteConfig } from '../../data/siteConfig';
import { messageService } from '../../services/messageService';
import { isValidEmail } from '../../utils/validators';

function ContactForm({ initialSubject }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: initialSubject,
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isValidEmail(form.email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setStatus({ type: 'loading', text: 'Sending message...' });
    try {
      await messageService.submit(form);
      setForm({ name: '', email: '', subject: '', message: '' });
      setStatus({ type: 'success', text: 'Message sent! Thank you for reaching out.' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-zinc-800/90 bg-surface p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-zinc-300">
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Solomon / Client Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-zinc-300">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-zinc-300">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Project scope, collaboration, or opportunity"
          required
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-zinc-300">
          Message
        </label>
        <textarea
          id="contact-message"
          rows="5"
          placeholder="Tell me about your idea, timeline, or goals..."
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand"
        />
      </div>

      <button
        type="submit"
        disabled={status.type === 'loading'}
        className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright disabled:opacity-50"
      >
        <Send className="h-4 w-4" />
        <span>{status.type === 'loading' ? 'Sending...' : 'Send Message'}</span>
      </button>

      {status.text && (
        <p className={`text-sm ${status.type === 'error' ? 'text-rose-400' : 'text-emerald-400'}`}>
          {status.text}
        </p>
      )}
    </form>
  );
}

export function Contact({ showPageLink = true }) {
  const { state, pathname } = useLocation();
  const initialSubject = state?.subject || '';

  return (
    <section id="contact" className="border-t border-zinc-800/60 bg-canvas-alt py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Work Together"
            subtitle="Have a web application, backend API, or collaboration in mind? Send a message directly."
          />
          {showPageLink && pathname !== '/contact' && (
            <Link
              to="/contact"
              className="mb-10 inline-flex items-center gap-2 self-start rounded-xl border border-zinc-800 bg-surface px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-brand/60 hover:text-brand sm:self-auto"
            >
              <span>Open Contact Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800/90 bg-surface p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                Direct Channels
              </p>
              <h3 className="mt-2 text-lg font-bold text-white">
                {siteConfig.ownerName} · {siteConfig.brand}
              </h3>
              <p className="mt-1 text-sm text-muted">{siteConfig.availability}</p>

              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-canvas px-4 py-3 text-zinc-200 transition hover:border-brand/50 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-brand" />
                  <span>{siteConfig.email}</span>
                </a>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-canvas px-4 py-3 text-zinc-200 transition hover:border-brand/50 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4 text-brand" />
                  <span>github.com/SeleXcode2112</span>
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-canvas px-4 py-3 text-zinc-200 transition hover:border-brand/50 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4 text-brand" />
                  <span>linkedin.com/in/selexcode2112</span>
                </a>
                <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-canvas px-4 py-3 text-zinc-300">
                  <MapPin className="h-4 w-4 text-brand" />
                  <span>{siteConfig.location}</span>
                </div>
              </div>

              <div className="mt-5 border-t border-zinc-800/80 pt-5">
                <a
                  href={siteConfig.cvUrl}
                  download={siteConfig.cvFilename}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand/40 bg-canvas px-4 py-2.5 text-xs font-semibold text-orange-300 transition hover:border-brand hover:bg-surface-hover hover:text-white"
                >
                  <Download className="h-4 w-4 text-brand" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm key={initialSubject || 'default'} initialSubject={initialSubject} />
          </div>
        </div>
      </div>
    </section>
  );
}
