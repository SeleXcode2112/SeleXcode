import { SectionHeading } from '../common/SectionHeading';
import { fallbackSkills } from '../../data/portfolioFallback';
import { useFetch } from '../../hooks/useFetch';
import { skillService } from '../../services/portfolioService';

export function Skills() {
  const { data: skills } = useFetch(skillService.list, fallbackSkills);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Skills" title="Core Technologies" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <div key={skill._id} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">{skill.name}</span>
              <span className="text-xs text-orange-400">{skill.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
