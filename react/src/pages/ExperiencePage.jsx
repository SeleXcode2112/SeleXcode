import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DownloadCvLink } from '../components/common/DownloadCvLink';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { PageHero } from '../components/common/PageHero';
import { Experience } from '../components/sections/Experience';
import { SkillsGrowth } from '../components/skills/SkillsGrowth';

export function ExperiencePage() {
  return (
    <div className="min-h-screen bg-canvas text-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="JOURNEY & CREDENTIALS"
          titleStart="Experience & "
          titleHighlight="Education"
          description="Academic Computer Science foundations at the University of Gondar paired with intensive AI-powered full-stack engineering training at Evangadi Tech."
        >
          <Link
            to="/projects"
            className="cta-lead inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
          >
            <span>See Applied Projects</span>
            <ArrowRight className="cta-lead-arrow h-4 w-4" />
          </Link>
          <DownloadCvLink className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-surface/80 px-5 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition hover:border-brand/60 hover:text-white" />
        </PageHero>

        <Experience />
        <SkillsGrowth />
      </main>
      <Footer />
    </div>
  );
}
