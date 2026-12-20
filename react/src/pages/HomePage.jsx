import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Skills } from '../components/sections/Skills';
import { Projects } from '../components/sections/Projects';
import { Experience } from '../components/sections/Experience';
import { Services } from '../components/sections/Services';
import { Testimonials } from '../components/sections/Testimonials';
import { Contact } from '../components/sections/Contact';

export function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <About preview />
        <Skills preview />
        <Projects preview />
        <Experience preview />
        <Services preview />
        <Testimonials preview />
        <Contact preview />
      </main>
      <Footer />
    </div>
  );
}
