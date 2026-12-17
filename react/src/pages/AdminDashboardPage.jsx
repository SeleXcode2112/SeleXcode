import { useEffect, useState } from 'react';
import {
  Check,
  FolderKanban,
  Mail,
  MailOpen,
  Plus,
  Trash2,
} from 'lucide-react';
import { AdminLayout } from '../components/admin/AdminLayout';
import { Loader } from '../components/common/Loader';
import { TiltCard } from '../components/common/TiltCard';
import { projectService } from '../services/projectService';
import { messageService } from '../services/messageService';

const CATEGORIES = ['Full-Stack', 'Frontend', 'Backend', 'Mobile', 'Other'];

const EMPTY_PROJECT = {
  title: '',
  slug: '',
  summary: '',
  category: 'Full-Stack',
  techStack: '',
  liveUrl: '',
  repoUrl: '',
  featured: false,
};

function toSlug(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function AdminDashboardPage() {
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('messages');
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);
  const [savingProject, setSavingProject] = useState(false);

  useEffect(() => {
    Promise.allSettled([projectService.list(), messageService.list()])
      .then(([projRes, msgRes]) => {
        if (projRes.status === 'fulfilled') setProjects(projRes.value.data || []);
        if (msgRes.status === 'fulfilled') setMessages(msgRes.value.data || []);
        if (projRes.status === 'rejected' && msgRes.status === 'rejected') {
          setError('Could not load dashboard data. Verify the backend API and MongoDB connection.');
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const unreadCount = messages.filter((m) => !m.isRead).length;

  async function handleToggleRead(msg) {
    try {
      const res = await messageService.markRead(msg._id, !msg.isRead);
      setMessages((prev) => prev.map((m) => (m._id === msg._id ? res.data : m)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteMessage(id) {
    try {
      await messageService.remove(id);
      setMessages((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCreateProject(e) {
    e.preventDefault();
    setSavingProject(true);
    setError('');
    try {
      const payload = {
        title: projectForm.title.trim(),
        slug: (projectForm.slug || toSlug(projectForm.title)).trim(),
        summary: projectForm.summary.trim(),
        category: projectForm.category,
        techStack: projectForm.techStack
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        liveUrl: projectForm.liveUrl.trim(),
        repoUrl: projectForm.repoUrl.trim(),
        featured: projectForm.featured,
      };
      const res = await projectService.create(payload);
      setProjects((prev) => [res.data, ...prev]);
      setProjectForm(EMPTY_PROJECT);
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingProject(false);
    }
  }

  async function handleDeleteProject(id) {
    try {
      await projectService.remove(id);
      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <AdminLayout>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            SeleXcode Control Center
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Dashboard Overview</h1>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
        >
          {error}
        </div>
      )}

      {loading ? (
        <Loader size="sm" label="Loading dashboard" />
      ) : (
        <>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <TiltCard maxTilt={4} className="rounded-2xl border border-zinc-800/90 bg-surface p-6">
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Saved Projects
                </p>
                <p className="mt-2 text-3xl font-extrabold text-brand">{projects.length}</p>
              </div>
            </TiltCard>
            <TiltCard maxTilt={4} className="rounded-2xl border border-zinc-800/90 bg-surface p-6">
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Total Messages
                </p>
                <p className="mt-2 text-3xl font-extrabold text-white">{messages.length}</p>
              </div>
            </TiltCard>
            <TiltCard maxTilt={4} className="rounded-2xl border border-brand/30 bg-surface p-6">
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Unread Inquiries
                </p>
                <p className="mt-2 text-3xl font-extrabold text-orange-400">{unreadCount}</p>
              </div>
            </TiltCard>
          </div>

          {/* Workspace Tabs */}
          <div className="mt-8 flex gap-2 border-b border-zinc-800/80 pb-4">
            <button
              type="button"
              onClick={() => setActiveTab('messages')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === 'messages'
                  ? 'bg-brand text-white shadow-md shadow-brand/25'
                  : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-brand/50 hover:text-white'
              }`}
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Messages Inbox ({messages.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('projects')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === 'projects'
                  ? 'bg-brand text-white shadow-md shadow-brand/25'
                  : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-brand/50 hover:text-white'
              }`}
            >
              <FolderKanban className="h-3.5 w-3.5" />
              <span>Projects Manager ({projects.length})</span>
            </button>
          </div>

          {activeTab === 'messages' ? (
            <div className="mt-6 space-y-4">
              {messages.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-zinc-800 bg-surface/60 p-10 text-center text-sm text-muted">
                  No contact messages yet. Submissions from `/contact` will appear here.
                </div>
              ) : (
                messages.map((msg) => (
                  <TiltCard
                    key={msg._id}
                    maxTilt={2.5}
                    className={`rounded-2xl border p-6 ${
                      msg.isRead
                        ? 'border-zinc-800/90 bg-surface/75'
                        : 'border-brand/40 bg-surface'
                    }`}
                  >
                    <article className="relative z-10">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-white">{msg.subject}</h3>
                            {!msg.isRead && (
                              <span className="rounded-full bg-brand/20 px-2.5 py-0.5 text-[11px] font-semibold text-orange-300">
                                Unread
                              </span>
                            )}
                            {msg.service && (
                              <span className="rounded-full border border-zinc-700 bg-canvas px-2.5 py-0.5 text-[11px] text-zinc-300">
                                {msg.service}
                              </span>
                            )}
                            {msg.budget && (
                              <span className="rounded-full border border-zinc-700 bg-canvas px-2.5 py-0.5 text-[11px] text-zinc-300">
                                {msg.budget}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-muted">
                            From <span className="font-medium text-zinc-200">{msg.name}</span> &lt;
                            {msg.email}&gt;
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleRead(msg)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-canvas px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-brand/60 hover:text-white"
                          >
                            {msg.isRead ? (
                              <MailOpen className="h-3.5 w-3.5 text-muted" />
                            ) : (
                              <Check className="h-3.5 w-3.5 text-brand" />
                            )}
                            <span>{msg.isRead ? 'Mark Unread' : 'Mark Read'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteMessage(msg._id)}
                            aria-label={`Delete message from ${msg.name}`}
                            className="rounded-lg border border-zinc-800 bg-canvas p-1.5 text-zinc-400 transition hover:border-rose-500/60 hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                        {msg.message}
                      </p>
                    </article>
                  </TiltCard>
                ))
              )}
            </div>
          ) : (
            <div className="mt-6 grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleCreateProject}
                className="space-y-4 rounded-2xl border border-zinc-800/90 bg-surface p-6 transition-colors duration-200 hover:border-brand/40 lg:col-span-5"
              >
                <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                  <Plus className="h-4 w-4 text-brand" />
                  <span>Add New Project</span>
                </h2>

                <input
                  type="text"
                  placeholder="Project Title"
                  required
                  value={projectForm.title}
                  onChange={(e) => setProjectForm((p) => ({ ...p, title: e.target.value }))}
                  className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-brand"
                />
                <input
                  type="text"
                  placeholder="Slug (auto if blank)"
                  value={projectForm.slug}
                  onChange={(e) => setProjectForm((p) => ({ ...p, slug: e.target.value }))}
                  className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-brand"
                />
                <select
                  value={projectForm.category}
                  onChange={(e) => setProjectForm((p) => ({ ...p, category: e.target.value }))}
                  className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-brand"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-surface">
                      {cat}
                    </option>
                  ))}
                </select>
                <textarea
                  rows="3"
                  placeholder="Short Summary"
                  required
                  value={projectForm.summary}
                  onChange={(e) => setProjectForm((p) => ({ ...p, summary: e.target.value }))}
                  className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-brand"
                />
                <input
                  type="text"
                  placeholder="Tech Stack (comma-separated: React, Node.js, MySQL)"
                  value={projectForm.techStack}
                  onChange={(e) => setProjectForm((p) => ({ ...p, techStack: e.target.value }))}
                  className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-brand"
                />
                <input
                  type="url"
                  placeholder="Live Demo URL (optional)"
                  value={projectForm.liveUrl}
                  onChange={(e) => setProjectForm((p) => ({ ...p, liveUrl: e.target.value }))}
                  className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-brand"
                />
                <input
                  type="url"
                  placeholder="GitHub Repo URL (optional)"
                  value={projectForm.repoUrl}
                  onChange={(e) => setProjectForm((p) => ({ ...p, repoUrl: e.target.value }))}
                  className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white outline-none focus:border-brand"
                />
                <label className="flex items-center gap-2 text-xs text-zinc-300">
                  <input
                    type="checkbox"
                    checked={projectForm.featured}
                    onChange={(e) =>
                      setProjectForm((p) => ({ ...p, featured: e.target.checked }))
                    }
                    className="accent-brand"
                  />
                  <span>Featured project</span>
                </label>

                <button
                  type="submit"
                  disabled={savingProject}
                  className="w-full rounded-xl bg-brand py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright disabled:opacity-60"
                >
                  {savingProject ? 'Saving...' : 'Save Project'}
                </button>
              </form>

              <div className="space-y-4 lg:col-span-7">
                {projects.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-zinc-800 bg-surface/60 p-10 text-center text-sm text-muted">
                    No database projects saved yet. Run `npm run seed` in backend or add one here.
                  </div>
                ) : (
                  projects.map((project) => (
                    <TiltCard
                      key={project._id}
                      maxTilt={3}
                      className="rounded-2xl border border-zinc-800/90 bg-surface p-5"
                    >
                      <div className="relative z-10 flex items-start justify-between gap-4">
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                            {project.category}
                          </span>
                          <h3 className="mt-1 text-base font-bold text-white">{project.title}</h3>
                          <p className="mt-1 text-xs text-muted">{project.summary}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(project._id)}
                          aria-label={`Delete ${project.title}`}
                          className="rounded-lg border border-zinc-800 bg-canvas p-2 text-zinc-400 transition hover:border-rose-500/60 hover:text-rose-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </TiltCard>
                  ))
                )}
              </div>
            </div>
          )}
        </>
      )}
    </AdminLayout>
  );
}
