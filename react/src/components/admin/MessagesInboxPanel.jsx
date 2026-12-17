import { useMemo, useState } from 'react';
import { Check, MailOpen, Trash2 } from 'lucide-react';
import { TiltCard } from '../common/TiltCard';
import { messageService } from '../../services/messageService';

export function MessagesInboxPanel({ messages, onMessagesChange, onError }) {
  const [filter, setFilter] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.isRead).length,
    [messages]
  );

  const visibleMessages = useMemo(
    () => (filter === 'unread' ? messages.filter((m) => !m.isRead) : messages),
    [messages, filter]
  );

  async function handleToggleRead(msg) {
    setBusyId(msg._id);
    onError('');
    try {
      const res = await messageService.markRead(msg._id, !msg.isRead);
      onMessagesChange((prev) => prev.map((m) => (m._id === msg._id ? res.data : m)));
    } catch (err) {
      onError(err.message || 'Failed to update message status.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id) {
    setBusyId(id);
    onError('');
    try {
      await messageService.remove(id);
      onMessagesChange((prev) => prev.filter((m) => m._id !== id));
      setConfirmDeleteId(null);
    } catch (err) {
      onError(err.message || 'Failed to delete message.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              filter === 'all'
                ? 'bg-brand text-white'
                : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-brand/50'
            }`}
          >
            All ({messages.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              filter === 'unread'
                ? 'bg-brand text-white'
                : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-brand/50'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      {visibleMessages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-surface/60 p-10 text-center text-sm text-muted">
          {filter === 'unread'
            ? 'No unread messages right now.'
            : 'No contact messages yet. Submissions from `/contact` will appear here.'}
        </div>
      ) : (
        visibleMessages.map((msg) => (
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
                    disabled={busyId === msg._id}
                    onClick={() => handleToggleRead(msg)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-canvas px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-brand/60 hover:text-white disabled:opacity-60"
                  >
                    {msg.isRead ? (
                      <MailOpen className="h-3.5 w-3.5 text-muted" />
                    ) : (
                      <Check className="h-3.5 w-3.5 text-brand" />
                    )}
                    <span>{msg.isRead ? 'Mark Unread' : 'Mark Read'}</span>
                  </button>

                  {confirmDeleteId === msg._id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={busyId === msg._id}
                        onClick={() => handleDelete(msg._id)}
                        className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-500"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-lg border border-zinc-700 bg-canvas px-2 py-1.5 text-xs text-zinc-300 hover:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(msg._id)}
                      aria-label={`Delete message from ${msg.name}`}
                      className="rounded-lg border border-zinc-800 bg-canvas p-1.5 text-zinc-400 transition hover:border-rose-500/60 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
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
  );
}
