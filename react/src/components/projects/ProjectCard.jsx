import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { TiltCard } from '../common/TiltCard';
import { TechIcon } from '../common/TechBrandIcons';
import { GitHubIcon } from '../common/SocialIcons';
import { ProjectPreviewCanvas } from './ProjectPreviewCanvas';
import { getMatrixItemSpan, MATRIX_GRID_CLASS } from '../../utils/matrixLayout';

export function ProjectCard({ project, variant = 'standard' }) {
  const isFeatured = variant === 'featured';
  const detailPath = `/projects/${project.slug || project._id}`;

  return (
    <TiltCard
      maxTilt={4}
      className={`h-full rounded-2xl border border-zinc-800/90 bg-surface ${
        isFeatured ? 'p-2.5 sm:p-6' : 'p-2.5 sm:p-5'
      }`}
    >
      <article
        className={`relative z-10 flex h-full flex-col ${
          isFeatured ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-7' : 'justify-between'
        }`}
      >
        <Link
          to={detailPath}
          aria-label={`View details for ${project.title}`}
          className={`block overflow-hidden rounded-xl ${
            isFeatured ? 'lg:col-span-6' : ''
          }`}
        >
          <ProjectPreviewCanvas project={project} className="w-full" />
        </Link>

        <div
          className={`flex flex-1 flex-col justify-between px-1.5 pb-1.5 sm:px-0 sm:pb-0 ${
            isFeatured ? 'mt-4 lg:col-span-6 lg:mt-0' : 'mt-4 sm:mt-5'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                {project.primaryCategory || project.category}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {project.projectType && (
                  <span className="rounded-full border border-zinc-700/80 bg-canvas-alt px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                    {project.projectType}
                  </span>
                )}
                {project.status && (
                  <span className="rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 text-[11px] font-medium text-orange-300">
                    {project.status}
                  </span>
                )}
              </div>
            </div>

            <h3
              className={`mt-2.5 font-bold text-white ${
                isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'
              }`}
            >
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.summary}</p>

            <div className={`mt-4 ${MATRIX_GRID_CLASS.compact}`}>
              {(project.techStack || []).map((tech, techIdx, stackArr) => (
                <span
                  key={tech}
                  className={`chip-interactive inline-flex h-full w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-canvas-alt px-2.5 py-1.5 text-center text-xs font-medium text-zinc-200 ${getMatrixItemSpan(
                    techIdx,
                    stackArr.length,
                    'compact'
                  )}`}
                >
                  <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0 text-brand" />
                  <span className="truncate">{tech}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-800/80 pt-4">
            <Link
              to={detailPath}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-brand/25 transition hover:bg-brand-bright"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700/80 bg-canvas-alt px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-brand/55 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5 text-brand" />
                <span>Live Demo</span>
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-canvas-alt px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-brand/55 hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
