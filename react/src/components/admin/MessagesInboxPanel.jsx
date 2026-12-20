import { useMemo, useState } from 'react';
import { AlertCircle, Eye, Reply, StickyNote, Trash2, X } from 'lucide-react';
import { ModalDialog } from '../common/ModalDialog';
import { messageService } from '../../services/messageService';

const STATUS_TABS = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'replied', label: 'Replied' },
  { key: 'archived', label: 'Archived' },
];

const STATUS_OPTIONS = [
  { value: 'new', label: 'New' },
  { value: 'read', label: 'Read' },
  { value: 'replied', label: 'Replied' },
  { value: 'archived', label: 'Archived' },
];

const STATUS_BADGE = {
  new: 'border-brand/40 bg-brand/15 text-orange-300',
  read: 'border-zinc-700 bg-canvas text-zinc-300',
  replied: 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300',
  archived: 'border-zinc-800 bg-canvas-alt text-zinc-400',
};

function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function formatDateTime(value) {
  if (!value) return '—';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleString();
}

export function MessagesInboxPanel({ messages, onMessagesChange }) {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);
  const [notesDraft, setNotesDraft] = useState({});
  const [noteSaved, setNoteSaved] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [panelError, setPanelError] = useState('');

  const visibleMessages = useMemo(() => {
    if (filter === 'all') return messages;
    return messages.filter((m) => (m.status || 'new') === filter);
  }, [messages, filter]);

  const selectedMessage = useMemo(
    () => messages.find((m) => m._id === selectedId) || null,
    [messages, selectedId]
  );

  function openMessage(msg) {
    setSelectedId(msg._id);
    setNoteSaved(false);
    if ((msg.status || 'new') === 'new') {
      handleStatusUpdate(msg, 'read');
    }
  }

  async function handleStatusUpdate(msg, nextStatus) {
    setBusyId(msg._id);
    setPanelError('');
    try {
      const res = await messageService.update(msg._id, { status: nextStatus });
      onMessagesChange((prev) => prev.map((m) => (m._id === msg._id ? res.data : m)));
    } catch (err) {
      setPanelError(err.message || 'Failed to update status.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveNote(msg) {
    setBusyId(msg._id);
    setNoteSaved(false);
    setPanelError('');
    try {
      const noteValue = notesDraft[msg._id] ?? msg.admin_notes ?? '';
      const res = await messageService.update(msg._id, { admin_notes: noteValue });
      onMessagesChange((prev) => prev.map((m) => (m._id === msg._id ? res.data : m)));
      setNoteSaved(true);
    } catch (err) {
      setPanelError(err.message || 'Failed to save note.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id) {
    setBusyId(id);
    setPanelError('');
    try {
      await messageService.remove(id);
      onMessagesChange((prev) => prev.filter((m) => m._id !== id));
      setConfirmDeleteId(null);
      if (selectedId === id) setSelectedId(null);
    } catch (err) {
      setPanelError(err.message || 'Failed to delete message.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex max-w-full overflow-x-auto rounded-xl border border-zinc-800 bg-surface p-1">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === tab.key
                  ? 'bg-brand text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-muted">
          {visibleMessages.length} {visibleMessages.length === 1 ? 'message' : 'messages'}
        </p>
      </div>

      {panelError && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{panelError}</span>
        </div>
      )}

      {visibleMessages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-surface/60 p-8 text-center text-sm text-muted">
          {filter === 'all'
            ? 'No messages yet. Contact submissions will appear here.'
            : `No ${filter} messages.`}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-zinc-800/90 bg-surface">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800/90 bg-canvas/50 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-3">Sender</th>
                <th className="px-4 py-3">Subject &amp; Service</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {visibleMessages.map((msg) => {
                const status = msg.status || 'new';
                const senderName = msg.full_name || msg.name || 'Visitor';

                return (
                  <tr
                    key={msg._id}
                    className={`transition-colors ${
                      status === 'new' ? 'bg-brand/[0.04]' : 'hover:bg-canvas/40'
                    }`}
                  >
                    <td className="px-4 py-3.5 align-middle">
                      <button
                        type="button"
                        onClick={() => openMessage(msg)}
                        className="text-left hover:text-brand"
                      >
                        <div className="flex items-center gap-2">
                          {status === 'new' && (
                            <span
                              aria-label="New message"
                              className="h-2 w-2 shrink-0 rounded-full bg-brand"
                            />
                          )}
                          <span className="font-semibold text-white">{senderName}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-muted">{msg.email}</p>
                      </button>
                    </td>

                    <td className="px-4 py-3.5 align-middle">
                      <button
                        type="button"
                        onClick={() => openMessage(msg)}
                        className="text-left hover:text-brand"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="font-medium text-zinc-100">{msg.subject}</span>
                          {msg.admin_notes && (
                            <StickyNote
                              aria-label="Has admin note"
                              className="h-3.5 w-3.5 shrink-0 text-brand"
                            />
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-muted">
                          {msg.service || 'General Inquiry'}
                          {msg.budget ? ` · ${msg.budget}` : ''}
                        </p>
                      </button>
                    </td>

                    <td className="max-w-xs px-4 py-3.5 align-middle">
                      <button
                        type="button"
                        onClick={() => openMessage(msg)}
                        className="line-clamp-2 text-left text-xs leading-relaxed text-zinc-300 hover:text-white"
                      >
                        {msg.message}
                      </button>
                    </td>

                    <td className="px-4 py-3.5 align-middle">
                      <select
                        aria-label={`Status for ${msg.subject}`}
                        disabled={busyId === msg._id}
                        value={status}
                        onChange={(e) => handleStatusUpdate(msg, e.target.value)}
                        className={`rounded-lg border py-1 pr-9 pl-2.5 text-xs font-semibold outline-none focus:border-brand ${
                          STATUS_BADGE[status] || STATUS_BADGE.read
                        }`}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value} className="bg-surface text-white">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 align-middle text-xs text-muted">
                      {formatDate(msg.created_at)}
                    </td>

                    <td className="px-4 py-3.5 align-middle text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openMessage(msg)}
                          aria-label={`View ${msg.subject}`}
                          className="rounded-lg border border-zinc-800 bg-canvas p-1.5 text-zinc-300 transition hover:border-brand/60 hover:text-white"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>

                        <a
                          href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                          onClick={() => {
                            if (status !== 'replied') handleStatusUpdate(msg, 'replied');
                          }}
                          aria-label={`Reply to ${senderName}`}
                          className="rounded-lg border border-brand/30 bg-brand/10 p-1.5 text-orange-300 transition hover:bg-brand hover:text-white"
                        >
                          <Reply className="h-3.5 w-3.5" />
                        </a>

                        {confirmDeleteId === msg._id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              disabled={busyId === msg._id}
                              onClick={() => handleDelete(msg._id)}
                              className="rounded-lg bg-rose-600 px-2 py-1 text-xs font-semibold text-white hover:bg-rose-500"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-lg border border-zinc-700 px-2 py-1 text-xs text-zinc-300 hover:text-white"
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
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Full Message & Admin Notes Modal */}
      <ModalDialog
        isOpen={Boolean(selectedMessage)}
        label={selectedMessage ? `Message: ${selectedMessage.subject}` : 'Message details'}
        onClose={() => setSelectedId(null)}
        maxWidth="max-w-2xl"
      >
        {selectedMessage && (
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{selectedMessage.subject}</h3>
                <p className="mt-1 text-xs text-muted">
                  From{' '}
                  <span className="font-medium text-zinc-200">
                    {selectedMessage.full_name || selectedMessage.name}
                  </span>{' '}
                  &lt;{selectedMessage.email}&gt;
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close message details"
                className="rounded-lg border border-zinc-700 bg-canvas p-2 text-zinc-300 transition hover:border-brand hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-3 rounded-xl border border-zinc-800/80 bg-canvas p-3.5 text-xs sm:grid-cols-3">
              <div>
                <span className="text-zinc-500">Service</span>
                <p className="mt-0.5 font-medium text-zinc-200">
                  {selectedMessage.service || 'General Inquiry'}
                </p>
              </div>
              <div>
                <span className="text-zinc-500">Budget</span>
                <p className="mt-0.5 font-medium text-zinc-200">
                  {selectedMessage.budget || 'Not specified'}
                </p>
              </div>
              <div>
                <span className="text-zinc-500">Received</span>
                <p className="mt-0.5 font-medium text-zinc-200">
                  {formatDateTime(selectedMessage.created_at)}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800/80 bg-canvas/60 p-4">
              <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-200">
                {selectedMessage.message}
              </p>
            </div>

            <div className="space-y-2 border-t border-zinc-800 pt-4">
              <label
                htmlFor="modal-admin-notes"
                className="block text-xs font-semibold text-zinc-300"
              >
                Admin Notes
              </label>
              <textarea
                id="modal-admin-notes"
                rows="3"
                value={notesDraft[selectedMessage._id] ?? selectedMessage.admin_notes ?? ''}
                onChange={(e) => {
                  setNoteSaved(false);
                  setNotesDraft((prev) => ({ ...prev, [selectedMessage._id]: e.target.value }));
                }}
                placeholder="Add internal notes about this inquiry..."
                className="w-full rounded-xl border border-zinc-700/80 bg-canvas px-3.5 py-2.5 text-xs text-white outline-none focus:border-brand"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2 text-xs text-muted">
                  {selectedMessage.replied_at && (
                    <span>Replied: {formatDateTime(selectedMessage.replied_at)}</span>
                  )}
                  {noteSaved && <span className="text-emerald-400">Note saved</span>}
                </div>

                {panelError && (
                  <p role="alert" className="w-full text-xs font-medium text-rose-300">
                    {panelError}
                  </p>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={busyId === selectedMessage._id}
                    onClick={() => handleSaveNote(selectedMessage)}
                    className="rounded-xl border border-zinc-700 bg-canvas px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-brand hover:text-white disabled:opacity-60"
                  >
                    Save Note
                  </button>
                  <a
                    href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                      `Re: ${selectedMessage.subject}`
                    )}`}
                    onClick={() => {
                      if ((selectedMessage.status || 'new') !== 'replied') {
                        handleStatusUpdate(selectedMessage, 'replied');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-bright"
                  >
                    <Reply className="h-3.5 w-3.5" />
                    <span>Reply via Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
