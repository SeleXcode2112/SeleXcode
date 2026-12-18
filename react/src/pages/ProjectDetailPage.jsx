import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Monitor,
  Smartphone,
  Target,
  Users,
} from 'lucide-react';
import { projectsList } from '../data/projectsData';
import { projectService } from '../services/projectService';
import { useAuth } from '../context/AuthContext';
import { useDelayedLoading } from '../hooks/useDelayedLoading';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Loader } from '../components/common/Loader';
import { TiltCard } from '../components/common/TiltCard';
import { TechIcon } from '../components/common/TechBrandIcons';
import { GitHubIcon } from '../components/common/SocialIcons';
import { ProjectPreviewCanvas } from '../components/projects/ProjectPreviewCanvas';
import { GalleryLightbox } from '../components/projects/GalleryLightbox';
import { getMatrixItemSpan, MATRIX_GRID_CLASS } from '../utils/matrixLayout';

function findLocalProject(idOrSlug) {
  const key = String(idOrSlug || '').toLowerCase();
  return projectsList.find(
    (p) => p.slug.toLowerCase() === key || p._id.toLowerCase() === key
  );
}

function getProjectGallery(project) {
  if (!project) return [];
  if (project.caseStudy?.gallery?.length > 0) return project.caseStudy.gallery;
  return [
    {
      id: 'desktop-view',
      title: `${project.title} — Desktop Layout`,
      viewport: 'Desktop View',
      caption: 'Full-screen desktop interface overview.',
      variant: 'desktop',
    },
    {
      id: 'mobile-view',
      title: `${project.title} — Mobile Layout`,
      viewport: 'Mobile View',
      caption: 'Responsive mobile phone viewport.',
      variant: 'mobile',
    },
  ];
}

export function ProjectDetailPage() {
  const { id } = useParams();
  return <ProjectDetailContent key={id} id={id} />;
}

function ProjectDetailContent({ id }) {
  const { isAdmin } = useAuth();
  const matched = findLocalProject(id);
  const cachedProject = projectService.getCachedDetail(id);
  const [project, setProject] = useState(() =>
    cachedProject ? { ...(matched || {}), ...cachedProject } : null
  );
  const [loading, setLoading] = useState(!cachedProject);
  const showLoader = useDelayedLoading(loading, 1200);
  const [error, setError] = useState('');
  const [heroViewport, setHeroViewport] = useState('desktop');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    let active = true;
    const local = findLocalProject(id);

    projectService
      .getByIdOrSlug(id)
      .then((res) => {
        if (!active) return;
        if (res?.data) {
          setProject({ ...(local || {}), ...res.data });
        } else if (local) {
          setProject(local);
        }
      })
      .catch((err) => {
        if (!active) return;
        if (local) {
          setProject(local);
        } else {
          setError(err.message || 'Project not found');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const gallery = getProjectGallery(project);
  const mainFeatures =
    project?.features?.length > 0 ? project.features : project?.caseStudy?.features || [];

  return (
    <div className="min-h-screen bg-canvas text-white">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand transition hover:text-orange-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        {loading && !project && showLoader && <Loader label="Connecting to project..." />}
        {loading && !project && !showLoader && <div className="min-h-[320px]" aria-hidden="true" />}
        {!loading && error && !project && (
          <div className="mt-8 rounded-2xl border border-zinc-800 bg-surface p-8 text-center">
            <h1 className="text-2xl font-bold text-white">Project Not Found</h1>
            <p className="mt-2 text-sm text-muted">{error}</p>
            <Link
              to="/projects"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-bright"
            >
              Browse All Projects
            </Link>
          </div>
        )}

        {project && (
          <article className="mt-8 space-y-14">
            {/* 1. Project Overview */}
            <header className="space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
                  {project.primaryCategory || project.category}
                </span>
                {project.projectType && (
                  <span className="rounded-full border border-zinc-700 bg-surface px-3 py-0.5 text-xs font-medium text-zinc-200">
                    {project.projectType}
                  </span>
                )}
                {project.status && (
                  <span className="rounded-full border border-brand/35 bg-brand/10 px-3 py-0.5 text-xs font-medium text-orange-300">
                    {project.status}
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {project.title}
              </h1>

              <p className="max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {project.caseStudy?.intro || project.description || project.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-surface px-5 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-brand/60 hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Repository</span>
                  </a>
                )}
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Interactive Preview
                  </span>
                  <div className="inline-flex rounded-xl border border-zinc-800 bg-surface p-1">
                    <button
                      type="button"
                      onClick={() => setHeroViewport('desktop')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                        heroViewport === 'desktop'
                          ? 'bg-brand text-white'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroViewport('mobile')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                        heroViewport === 'mobile'
                          ? 'bg-brand text-white'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      <span>Mobile</span>
                    </button>
                  </div>
                </div>

                <ProjectPreviewCanvas
                  project={project}
                  variant={heroViewport}
                  viewportLabel={heroViewport === 'mobile' ? 'Mobile View' : 'Desktop View'}
                  className={
                    heroViewport === 'mobile'
                      ? 'mx-auto h-[440px] w-full max-w-[270px] shadow-2xl shadow-black/50 sm:h-[460px] sm:max-w-[290px]'
                      : 'w-full shadow-2xl shadow-black/50'
                  }
                />
              </div>
            </header>

            {/* 2. Project Objectives */}
            {project.caseStudy?.objectives && (
              <section className="space-y-5">
                <h2 className="text-2xl font-bold text-white">Project Objectives</h2>
                <div className="grid gap-4 md:grid-cols-3">
                  <TiltCard maxTilt={4} className="rounded-2xl border border-zinc-800/90 bg-surface p-6">
                    <div className="relative z-10">
                      <div className="inline-flex rounded-lg border border-brand/30 bg-brand/10 p-2 text-brand">
                        <Target className="h-4 w-4" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-white">Problem Addressed</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {project.caseStudy.objectives.problem}
                      </p>
                    </div>
                  </TiltCard>

                  <TiltCard maxTilt={4} className="rounded-2xl border border-zinc-800/90 bg-surface p-6">
                    <div className="relative z-10">
                      <div className="inline-flex rounded-lg border border-brand/30 bg-brand/10 p-2 text-brand">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-white">Purpose</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {project.caseStudy.objectives.purpose}
                      </p>
                    </div>
                  </TiltCard>

                  <TiltCard maxTilt={4} className="rounded-2xl border border-zinc-800/90 bg-surface p-6">
                    <div className="relative z-10">
                      <div className="inline-flex rounded-lg border border-brand/30 bg-brand/10 p-2 text-brand">
                        <Users className="h-4 w-4" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-white">Target Users</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {project.caseStudy.objectives.targetUsers}
                      </p>
                    </div>
                  </TiltCard>
                </div>
              </section>
            )}

            {/* 3. Main Features & 4. Technologies Used */}
            <section className="grid gap-6 lg:grid-cols-12">
              {mainFeatures.length > 0 && (
                <TiltCard maxTilt={3} className="rounded-2xl border border-zinc-800/90 bg-surface p-6 lg:col-span-7">
                  <div className="relative z-10">
                    <h2 className="text-xl font-bold text-white">Main Features</h2>
                    <ul className="mt-5 space-y-3">
                      {mainFeatures.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              )}

              <TiltCard
                maxTilt={3}
                className={`rounded-2xl border border-zinc-800/90 bg-surface p-6 ${
                  mainFeatures.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'
                }`}
              >
                <div className="relative z-10">
                  <h2 className="text-xl font-bold text-white">Technologies Used</h2>
                  <div className={`mt-5 ${MATRIX_GRID_CLASS.sidebar}`}>
                    {(project.techStack || []).map((tech, techIdx, stackArr) => (
                      <span
                        key={tech}
                        className={`chip-interactive inline-flex h-full w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-canvas-alt px-2.5 py-2 text-center text-xs font-semibold text-zinc-100 ${getMatrixItemSpan(
                          techIdx,
                          stackArr.length,
                          'sidebar'
                        )}`}
                      >
                        <TechIcon name={tech} className="h-4 w-4 shrink-0 text-brand" />
                        <span className="truncate">{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </section>

            {/* 5. Design & Development Process */}
            {project.caseStudy?.process?.length > 0 && (
              <section className="space-y-5">
                <h2 className="text-2xl font-bold text-white">Design &amp; Development Process</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {project.caseStudy.process.map((item) => (
                    <TiltCard
                      key={item.stage}
                      maxTilt={4}
                      className="rounded-2xl border border-zinc-800/90 bg-surface p-5"
                    >
                      <div className="relative z-10">
                        <h3 className="text-base font-bold text-white">{item.stage}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-muted">{item.detail}</p>
                      </div>
                    </TiltCard>
                  ))}
                </div>
              </section>
            )}

            {/* 6. Project Gallery */}
            {gallery.length > 0 && (
              <section className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-2xl font-bold text-white">Project Gallery</h2>
                  <p className="text-xs text-muted">Select any preview to inspect full size</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {gallery.map((item, idx) => (
                    <TiltCard
                      key={item.id}
                      maxTilt={4}
                      className="rounded-2xl border border-zinc-800/90 bg-surface p-2.5 sm:p-4"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="relative z-10 w-full text-left"
                      >
                        <div className="mb-2.5 flex items-center justify-between px-1 sm:mb-3 sm:px-0">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                            {item.variant === 'mobile' ? (
                              <Smartphone className="h-3.5 w-3.5" />
                            ) : (
                              <Monitor className="h-3.5 w-3.5" />
                            )}
                            {item.viewport}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-muted group-hover:text-white">
                            <Maximize2 className="h-3.5 w-3.5" />
                            Preview
                          </span>
                        </div>
                        <ProjectPreviewCanvas
                          project={project}
                          viewportLabel={item.viewport}
                          variant={item.variant}
                          className={
                            item.variant === 'mobile'
                              ? 'mx-auto h-[380px] w-full max-w-[240px] sm:h-[400px] sm:max-w-[260px]'
                              : 'w-full'
                          }
                        />
                        <div className="px-1 pb-1 sm:px-0 sm:pb-0">
                          <p className="mt-3 text-sm font-semibold text-white">{item.title}</p>
                          <p className="mt-1 text-xs text-muted">{item.caption}</p>
                        </div>
                      </button>
                    </TiltCard>
                  ))}
                </div>
              </section>
            )}

            {/* 7. Project Links */}
            <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-8">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-surface px-5 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-brand/60 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 text-brand" />
                <span>Back to Projects</span>
              </Link>

              {!isAdmin && (
                <Link
                  to="/contact"
                  className="cta-lead rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
                >
                  Discuss a Similar Project
                </Link>
              )}
            </footer>
          </article>
        )}
      </main>
      <Footer />

      <GalleryLightbox
        items={gallery}
        activeIndex={lightboxIndex}
        project={project || {}}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
