import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SectionHeading } from '../common/SectionHeading';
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
      className="max-w-xl space-y-4 rounded-2xl border border-zinc-800/90 bg-surface/90 p-6"
    >
      <input
        type="text"
        placeholder="Your Name"
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full rounded-lg border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-orange-500"
      />
      <input
        type="email"
        placeholder="Your Email"
        required
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full rounded-lg border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-orange-500"
      />
      <input
        type="text"
        placeholder="Subject"
        required
        value={form.subject}
        onChange={(e) => setForm({ ...form, subject: e.target.value })}
        className="w-full rounded-lg border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-orange-500"
      />
      <textarea
        rows="4"
        placeholder="Message"
        required
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="w-full rounded-lg border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-orange-500"
      />
      <button
        type="submit"
        disabled={status.type === 'loading'}
        className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-400 disabled:opacity-50"
      >
        {status.type === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
      {status.text && (
        <p className={`text-sm ${status.type === 'error' ? 'text-rose-400' : 'text-emerald-400'}`}>
          {status.text}
        </p>
      )}
    </form>
  );
}

export function Contact() {
  const { state } = useLocation();
  const initialSubject = state?.subject || '';

  return (
    <section id="contact" className="border-t border-zinc-800/60 bg-canvas-alt py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Contact" title="Let's Work Together" />
        <ContactForm key={initialSubject || 'default'} initialSubject={initialSubject} />
      </div>
    </section>
  );
}
