import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons';
import { ContactInfoCards } from '../contact/ContactInfoCards';
import { ContactInquiryForm } from '../contact/ContactInquiryForm';
import { siteConfig } from '../../data/siteConfig';

export function Contact({ preview = false }) {
  const { state, pathname } = useLocation();
  const initialSubject = state?.subject || '';

  return (
    <section
      id="contact"
      className={`border-t border-zinc-800/60 bg-canvas-alt ${
        preview ? 'py-16 sm:py-20' : 'py-24 sm:py-28'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Let's Work Together"
            subtitle={
              preview
                ? 'Ready to discuss a project or engineering role? Open the dedicated Contact page to send an inquiry.'
                : 'Have a project, an idea, or an opportunity? Reach out directly or open the full inquiry form.'
            }
          />
          {!preview && pathname !== '/contact' && (
            <Link
              to="/contact"
              className="mb-10 inline-flex items-center gap-2 self-start rounded-xl border border-zinc-800 bg-surface px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-brand/60 hover:text-brand sm:self-auto"
            >
              <span>Open Full Contact Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {preview ? (
          <TiltCard
            maxTilt={3}
            className="rounded-2xl border border-brand/30 bg-surface p-6 sm:p-8"
          >
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  Every Great Project Starts With a Conversation.
                </h3>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-300">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-1.5 transition hover:text-brand"
                  >
                    <Mail className="h-3.5 w-3.5 text-brand" />
                    <span>{siteConfig.email}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <MapPin className="h-3.5 w-3.5 text-brand" />
                    <span>{siteConfig.location}</span>
                  </span>
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-brand"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-brand" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-brand"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-brand" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="cta-lead inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
                >
                  <span>Open Inquiry Form</span>
                  <ArrowRight className="cta-lead-arrow h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.cvUrl}
                  download={siteConfig.cvFilename}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-canvas px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:border-brand/60 hover:text-white"
                >
                  <Download className="h-4 w-4 text-brand" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </TiltCard>
        ) : (
          <>
            <ContactInfoCards />

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
              <TiltCard
                maxTilt={4}
                className="rounded-2xl border border-zinc-800/90 bg-surface p-6 lg:col-span-4"
              >
                <div className="relative z-10 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                    Working With {siteConfig.ownerName}
                  </p>
                  <h3 className="text-lg font-bold text-white">
                    Direct &amp; Dependable Collaboration
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    Whether you need a full-stack web application, REST API architecture, UI/UX design,
                    or deployment support, share your requirements and I will follow up promptly.
                  </p>
                  <div className="border-t border-zinc-800/80 pt-4">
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
              </TiltCard>

              <div className="lg:col-span-8">
                <ContactInquiryForm
                  key={initialSubject || 'default'}
                  initialSubject={initialSubject}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
