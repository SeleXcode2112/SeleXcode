import { Link } from 'react-router-dom';
import { SectionHeading } from '../common/SectionHeading';
import { fallbackProjects } from '../../data/portfolioFallback';
import { useFetch } from '../../hooks/useFetch';
import { projectService } from '../../services/projectService';

export function Projects() {
  const { data: projects } = useFetch(projectService.list, fallbackProjects);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Projects" title="Selected Work" />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project._id}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-orange-500/50"
          >
            <span className="text-xs font-medium text-orange-400">{project.category}</span>
            <h3 className="mt-2 text-xl font-bold text-white">{project.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{project.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(project.techStack || []).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
            <Link
              to={`/projects/${project.slug || project._id}`}
              className="mt-5 inline-block text-sm font-medium text-orange-400 hover:underline"
            >
              View details →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
