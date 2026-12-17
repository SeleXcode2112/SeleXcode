import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUp, Download } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/common/Reveal';
import { TiltCard } from '../components/common/TiltCard';
import { ContactInfoCards } from '../components/contact/ContactInfoCards';
import { ContactInquiryForm } from '../components/contact/ContactInquiryForm';
import { SocialConnections } from '../components/contact/SocialConnections';
import { siteConfig } from '../data/siteConfig';

export function ContactPage() {
  const { state } = useLocation();
  const initialSubject = state?.subject || '';

  function scrollToForm() {
    const el = document.getElementById('contact-form-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-canvas text-white">
      <Navbar />
      <main>
        {/* 1. Hero Section */}
        <PageHero
          eyebrow="GET IN TOUCH"
          titleStart="Let's Build Something "
          titleHighlight="Great Together."
          description="Have a project, an idea, or an opportunity? I'd love to hear from you. Let's create something meaningful together."
        >
          <button
            type="button"
            onClick={scrollToForm}
            className="cta-lead inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
          >
            <span>Send a Message</span>
            <ArrowRight className="cta-lead-arrow h-4 w-4" />
          </button>
          <a
            href={siteConfig.cvUrl}
            download={siteConfig.cvFilename}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-surface/80 px-5 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition hover:border-brand/60 hover:text-white"
          >
            <Download className="h-4 w-4 text-brand" />
            <span>Download CV</span>
          </a>
        </PageHero>

        {/* 2. Contact Information Cards */}
        <section className="border-b border-zinc-800/70 bg-canvas py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Contact Information"
              title="Ways to Reach SeleXcode"
              subtitle="Direct channels for project inquiries, software engineering roles, and collaboration."
            />
            <ContactInfoCards />
          </div>
        </section>

        {/* 3. Functional Contact Form */}
        <section
          id="contact-form-section"
          className="border-b border-zinc-800/70 bg-canvas-alt py-24 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <SectionHeading
                  eyebrow="Project Inquiry"
                  title="Tell Me About Your Idea"
                  subtitle="Share your scope, preferred service, and optional budget range—your message goes straight into the SeleXcode backend."
                />
                <TiltCard
                  maxTilt={4}
                  className="rounded-2xl border border-zinc-800/90 bg-surface p-6 text-sm leading-relaxed text-muted"
                >
                  <div className="relative z-10">
                    <p className="font-semibold text-white">
                      {siteConfig.ownerName} · {siteConfig.role}
                    </p>
                    <p className="mt-2">
                      Open to full-stack web application builds, REST API &amp; database engineering,
                      UI/UX work, and DevOps deployments.
                    </p>
                  </div>
                </TiltCard>
              </div>

              <div className="lg:col-span-7">
                <ContactInquiryForm
                  key={initialSubject || 'default'}
                  initialSubject={initialSubject}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Social Connections */}
        <SocialConnections />

        {/* 5. Closing Message */}
        <section className="border-t border-zinc-800/70 bg-canvas-alt py-24 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <TiltCard
                maxTilt={2.5}
                className="relative overflow-hidden rounded-3xl border border-brand/30 bg-surface p-8 text-center sm:p-14"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-28 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
                />
                <div className="relative z-10 mx-auto max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                    Let&apos;s Collaborate
                  </p>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                    Every Great Project Starts With a Conversation.
                  </h2>
                  <p className="mt-4 text-base text-muted sm:text-lg">
                    Reach out with your goals or technical challenges—let&apos;s explore how I can
                    help build a clean, reliable solution for your project.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={scrollToForm}
                      className="cta-lead inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
                    >
                      <span>Start the Conversation</span>
                      <ArrowUp className="cta-lead-arrow h-4 w-4" />
                    </button>
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-canvas px-6 py-3.5 text-sm font-semibold text-zinc-100 transition hover:-translate-y-0.5 hover:border-brand/60 hover:text-white"
                    >
                      <span>Explore Projects</span>
                      <ArrowRight className="h-4 w-4 text-brand" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
