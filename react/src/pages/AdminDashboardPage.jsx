import { useEffect, useState } from 'react';
import { AdminLayout } from '../components/admin/AdminLayout';
import { Loader } from '../components/common/Loader';
import { projectService } from '../services/projectService';
import { messageService } from '../services/messageService';

export function AdminDashboardPage() {
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([projectService.list(), messageService.list()])
      .then(([projRes, msgRes]) => {
        if (projRes.status === 'fulfilled') setProjects(projRes.value.data || []);
        if (msgRes.status === 'fulfilled') setMessages(msgRes.value.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
      {loading ? (
        <Loader size="sm" label="Loading dashboard" />
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-800/90 bg-surface/90 p-6">
            <p className="text-sm text-zinc-400">Projects</p>
            <p className="mt-2 text-3xl font-bold text-orange-400">{projects.length}</p>
          </div>
          <div className="rounded-xl border border-zinc-800/90 bg-surface/90 p-6">
            <p className="text-sm text-zinc-400">Contact Messages</p>
            <p className="mt-2 text-3xl font-bold text-orange-400">{messages.length}</p>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
