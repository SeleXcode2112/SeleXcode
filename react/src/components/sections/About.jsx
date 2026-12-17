import { SectionHeading } from '../common/SectionHeading';

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="About"
        title="Crafting reliable full-stack software"
        subtitle="Focused on clean architecture, maintainable code, and responsive user experiences."
      />
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 text-zinc-300">
        Section scaffold ready — ready to customize bio, highlights, and resume download.
      </div>
    </section>
  );
}
