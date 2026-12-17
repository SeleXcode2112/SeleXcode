import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { PageHero } from '../components/common/PageHero';
import { About } from '../components/sections/About';
import { WorkingApproach } from '../components/skills/WorkingApproach';
import { siteConfig } from '../data/siteConfig';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-canvas text-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="ABOUT ME"
          titleStart="Meet "
          titleHighlight={siteConfig.ownerName}
          description="Computer Science student at the University of Gondar and Full-Stack Software Engineer behind SeleXcode—focused on clean architecture, maintainable code, and practical web solutions."
        >
          <Link
            to="/projects"
            className="cta-lead inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-bright"
          >
            <span>Explore Projects</span>
            <ArrowRight className="cta-lead-arrow h-4 w-4" />
          </Link>
          <a
            href={siteConfig.cvUrl}
            download={siteConfig.cvFilename}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-surface/80 px-5 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition hover:border-brand/60 hover:text-white"
          >
            <Download className="h-4 w-4 text-brand" />
            <span>Download CV</span>
          </a>
        </PageHero>

        <About />
        <WorkingApproach />
      </main>
      <Footer />
    </div>
  );
}
