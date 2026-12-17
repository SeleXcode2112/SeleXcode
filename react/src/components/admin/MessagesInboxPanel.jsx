import { useMemo, useState } from 'react';
import { Archive, Check, Clock, MailOpen, Reply, Save, Trash2 } from 'lucide-react';
import { TiltCard } from '../common/TiltCard';
import { messageService } from '../../services/messageService';

const STATUS_TABS = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'read', label: 'Read' },
  { key: 'replied', label: 'Replied' },
  { key: 'archived', label: 'Archived' },
];

const STATUS_STYLES = {
  new: 'border-brand/40 bg-brand/15 text-orange-300',
  read: 'border-zinc-700 bg-canvas text-zinc-300',
  replied: 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300',
  archived: 'border-zinc-800 bg-canvas-alt text-zinc-400',
};

function formatDateTime(value) {
  if (!value) return '';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleString();
}

export function MessagesInboxPanel({ messages, onMessagesChange, onError }) {
  const [filter, setFilter] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [notesDraft, setNotesDraft] = useState({});
  const [savedNoteId, setSavedNoteId] = useState(null);

  const statusCounts = useMemo(() => {
    const counts = { all: messages.length, new: 0, read: 0, replied: 0, archived: 0 };
    for (const msg of messages) {
      const key = msg.status || 'new';
      if (counts[key] !== undefined) counts[key] += 1;
    }
    return counts;
  }, [messages]);

  const visibleMessages = useMemo(
    () => (filter === 'all' ? messages : messages.filter((m) => (m.status || 'new') === filter)),
    [messages, filter]
  );

  async function handleStatusUpdate(msg, nextStatus) {
    setBusyId(msg._id);
    onError('');
    try {
      const res = await messageService.update(msg._id, { status: nextStatus });
      onMessagesChange((prev) => prev.map((m) => (m._id === msg._id ? res.data : m)));
    } catch (err) {
      onError(err.message || 'Failed to update message status.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveNote(msg) {
    setBusyId(msg._id);
    setSavedNoteId(null);
    onError('');
    try {
      const noteValue = notesDraft[msg._id] ?? msg.admin_notes ?? '';
      const res = await messageService.update(msg._id, { admin_notes: noteValue });
      onMessagesChange((prev) => prev.map((m) => (m._id === msg._id ? res.data : m)));
      setSavedNoteId(msg._id);
    } catch (err) {
      onError(err.message || 'Failed to save admin note.');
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
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === tab.key
                  ? 'bg-brand text-white'
                  : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-brand/50'
              }`}
            >
              {tab.label} ({statusCounts[tab.key]})
            </button>
          ))}
        </div>
      </div>

      {visibleMessages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-surface/60 p-10 text-center text-sm text-muted">
          {filter === 'all'
            ? 'No contact messages yet. Submissions from `/contact` will appear here.'
            : `No messages with status "${filter}".`}
        </div>
      ) : (
        visibleMessages.map((msg) => {
          const currentStatus = msg.status || 'new';
          const senderName = msg.full_name || msg.name || 'Visitor';
          const noteValue = notesDraft[msg._id] ?? msg.admin_notes ?? '';

          return (
            <TiltCard
              key={msg._id}
              maxTilt={2}
              className={`rounded-2xl border p-6 ${
                currentStatus === 'new'
                  ? 'border-brand/45 bg-surface'
                  : 'border-zinc-800/90 bg-surface/80'
              }`}
            >
              <article className="relative z-10 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-white">{msg.subject}</h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                          STATUS_STYLES[currentStatus] || STATUS_STYLES.read
                        }`}
                      >
                        {currentStatus}
                      </span>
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
                      From <span className="font-medium text-zinc-200">{senderName}</span> &lt;
                      {msg.email}&gt;
                    </p>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-500">
                      {msg.created_at && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Received: {formatDateTime(msg.created_at)}
                        </span>
                      )}
                      {msg.replied_at && (
                        <span className="inline-flex items-center gap-1 text-emerald-400">
                          <Reply className="h-3 w-3" />
                          Replied: {formatDateTime(msg.replied_at)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                      onClick={() => {
                        if (currentStatus !== 'replied') {
                          handleStatusUpdate(msg, 'replied');
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand/15 px-3 py-1.5 text-xs font-semibold text-orange-300 transition hover:bg-brand hover:text-white"
                    >
                      <Reply className="h-3.5 w-3.5" />
                      <span>Reply</span>
                    </a>

                    <button
                      type="button"
                      disabled={busyId === msg._id}
                      onClick={() =>
                        handleStatusUpdate(msg, currentStatus === 'new' ? 'read' : 'new')
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-canvas px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-brand/60 hover:text-white disabled:opacity-60"
                    >
                      {currentStatus === 'new' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-brand" />
                          <span>Mark Read</span>
                        </>
                      ) : (
                        <>
                          <MailOpen className="h-3.5 w-3.5 text-muted" />
                          <span>Mark New</span>
                        </>
                      )}
                    </button>

                    {currentStatus !== 'archived' && (
                      <button
                        type="button"
                        disabled={busyId === msg._id}
                        onClick={() => handleStatusUpdate(msg, 'archived')}
                        aria-label={`Archive message from ${senderName}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-canvas px-2.5 py-1.5 text-xs text-zinc-400 transition hover:border-zinc-600 hover:text-white"
                      >
                        <Archive className="h-3.5 w-3.5" />
                        <span>Archive</span>
                      </button>
                    )}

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
                        aria-label={`Delete message from ${senderName}`}
                        className="rounded-lg border border-zinc-800 bg-canvas p-1.5 text-zinc-400 transition hover:border-rose-500/60 hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="whitespace-pre-line rounded-xl border border-zinc-800/70 bg-canvas/50 p-4 text-sm leading-relaxed text-zinc-300">
                  {msg.message}
                </p>

                {/* Admin Notes & Quick Status */}
                <div className="flex flex-col gap-2 border-t border-zinc-800/70 pt-3 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={noteValue}
                    onChange={(e) =>
                      setNotesDraft((prev) => ({ ...prev, [msg._id]: e.target.value }))
                    }
                    placeholder="Add internal admin note (e.g. Sent proposal, Scheduled call)..."
                    aria-label={`Admin notes for ${msg.subject}`}
                    className="flex-1 rounded-xl border border-zinc-800 bg-canvas px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 outline-none focus:border-brand"
                  />
                  <button
                    type="button"
                    disabled={busyId === msg._id}
                    onClick={() => handleSaveNote(msg)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-canvas px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-brand hover:text-white disabled:opacity-60"
                  >
                    <Save className="h-3.5 w-3.5 text-brand" />
                    <span>{savedNoteId === msg._id ? 'Note Saved' : 'Save Note'}</span>
                  </button>
                </div>
              </article>
            </TiltCard>
          );
        })
      )}
    </div>
  );
}
