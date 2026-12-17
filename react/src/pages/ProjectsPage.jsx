import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { ProjectsHero } from '../components/projects/ProjectsHero';
import { ProjectsShowcase } from '../components/projects/ProjectsShowcase';
import { ProjectTechShowcase } from '../components/projects/ProjectTechShowcase';
import { DevelopmentProcess } from '../components/projects/DevelopmentProcess';
import { ProjectsClosingCta } from '../components/projects/ProjectsClosingCta';

export function ProjectsPage() {
  return (
    <div className="min-h-screen bg-canvas text-white">
      <Navbar />
      <main>
        <ProjectsHero />
        <ProjectsShowcase />
        <ProjectTechShowcase />
        <DevelopmentProcess />
        <ProjectsClosingCta />
      </main>
      <Footer />
    </div>
  );
}
