import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SkillsHero } from '../components/skills/SkillsHero';
import { TechnicalSkillsGrid } from '../components/skills/TechnicalSkillsGrid';
import { ToolsEcosystem } from '../components/skills/ToolsEcosystem';
import { WorkingApproach } from '../components/skills/WorkingApproach';
import { SkillsGrowth } from '../components/skills/SkillsGrowth';
import { SkillsClosingCta } from '../components/skills/SkillsClosingCta';

export function SkillsPage() {
  return (
    <div className="min-h-screen bg-canvas text-white">
      <Navbar />
      <main>
        <SkillsHero />
        <TechnicalSkillsGrid />
        <ToolsEcosystem />
        <WorkingApproach />
        <SkillsGrowth />
        <SkillsClosingCta />
      </main>
      <Footer />
    </div>
  );
}
