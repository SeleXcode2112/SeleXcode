import { Clock, Code2, MessageSquare } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { PageHero } from '../components/common/PageHero';
import { Contact } from '../components/sections/Contact';
import { SectionHeading } from '../components/common/SectionHeading';

const nextSteps = [
  {
    step: '01',
    title: 'Quick Response',
    description: 'I review your inquiry and reply clearly with next-step questions or availability.',
    icon: Clock,
  },
  {
    step: '02',
    title: 'Scope & Architecture',
    description: 'We align on goals, core features, stack choices, and realistic milestones.',
    icon: MessageSquare,
  },
  {
    step: '03',
    title: 'Build & Delivery',
    description: 'Clean implementation, iterative updates, testing, and smooth deployment.',
    icon: Code2,
  },
];

export function ContactPage() {
  return (
    <div className="min-h-screen bg-canvas text-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="GET IN TOUCH"
          titleStart="Let's Build Something "
          titleHighlight="Meaningful."
          description="Available for full-stack software engineering roles, freelance web applications, API architecture, and collaborative builds."
        />

        <Contact showPageLink={false} />

        <section className="border-t border-zinc-800/70 bg-canvas py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Collaboration Flow"
              title="What Happens Next"
              subtitle="A straightforward process from first message to working software."
            />
            <div className="grid gap-6 md:grid-cols-3">
              {nextSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-zinc-800/90 bg-surface p-6 transition hover:border-brand/45"
                  >
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-extrabold tracking-widest text-brand">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
