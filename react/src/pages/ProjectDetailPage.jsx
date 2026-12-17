import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projectService } from '../services/projectService';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Loader } from '../components/common/Loader';

export function ProjectDetailPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    projectService
      .getByIdOrSlug(id)
      .then((res) => setProject(res.data))
      .catch((err) => setError(err.message));
  }, [id]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Link to="/" className="text-sm text-orange-400 hover:underline">
          ← Back to portfolio
        </Link>
        {error && <p className="mt-6 text-rose-400">{error}</p>}
        {!error && !project && <Loader label="Loading project" />}
        {project && (
          <article className="mt-6 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-orange-400">
              {project.category}
            </span>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">{project.title}</h1>
            <p className="text-zinc-300">{project.description || project.summary}</p>
          </article>
        )}
      </main>
      <Footer />
    </div>
  );
}
