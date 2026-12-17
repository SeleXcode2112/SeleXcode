import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { ServicesHero } from '../components/services/ServicesHero';
import { ServicesShowcase } from '../components/services/ServicesShowcase';
import { WhySeleXcode } from '../components/services/WhySeleXcode';
import { ServicesProcess } from '../components/services/ServicesProcess';
import { ServicesClosingCta } from '../components/services/ServicesClosingCta';

export function ServicesPage() {
  return (
    <div className="min-h-screen bg-canvas text-white">
      <Navbar />
      <main>
        <ServicesHero />
        <ServicesShowcase />
        <WhySeleXcode />
        <ServicesProcess />
        <ServicesClosingCta />
      </main>
      <Footer />
    </div>
  );
}
