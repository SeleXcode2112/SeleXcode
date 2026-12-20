import { useMemo, useRef, useState } from 'react';
import { AlertCircle, Check, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { TiltCard } from '../common/TiltCard';
import { AdminFormField } from './AdminFormFields';

/**
 * Reusable CRUD workspace panel supporting Add, Edit, Search, and Safe Delete for a resource.
 */
export function ResourceManagerPanel({ config, items, onItemsChange }) {
  const [formValues, setFormValues] = useState(config.defaultValues);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedback, setFeedback] = useState('');
  const [formError, setFormError] = useState('');
  const [listError, setListError] = useState('');
  const formRef = useRef(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sorted = [...items].sort((a, b) => {
      const orderDiff = (Number(a.order) || 0) - (Number(b.order) || 0);
      if (orderDiff !== 0) return orderDiff;
      return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
    });
    if (!q) return sorted;

    return sorted.filter((item) => {
      const text = (config.searchFields || [])
        .map((key) => (Array.isArray(item[key]) ? item[key].join(' ') : item[key]))
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [items, searchQuery, config.searchFields]);

  function handleFieldChange(name, value) {
    setFormError('');
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  function startEdit(item) {
    setEditingId(item._id);
    setFormValues(config.toFormValues(item));
    setConfirmDeleteId(null);
    setFeedback('');
    setFormError('');
    setListError('');
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function cancelEdit() {
    setEditingId(null);
    setFormValues(config.defaultValues);
    setFormError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback('');
    setFormError('');

    for (const field of config.fields) {
      if (field.showWhen && !field.showWhen(formValues)) continue;
      const raw = formValues[field.name];
      const text = typeof raw === 'string' ? raw.trim() : raw;
      if (field.required && (text === '' || text === undefined || text === null)) {
        setFormError(`Please enter ${field.label}.`);
        return;
      }
      if (field.type === 'url' && typeof raw === 'string' && raw.trim() && !/^https?:\/\/.+/i.test(raw.trim())) {
        setFormError(`Please enter a valid URL for ${field.label} starting with https:// or http://.`);
        return;
      }
    }

    setSaving(true);

    try {
      const payload = config.toPayload(formValues);
      if (editingId) {
        const res = await config.service.update(editingId, payload);
        onItemsChange((prev) => prev.map((item) => (item._id === editingId ? res.data : item)));
        setFeedback(`${config.singular} updated successfully.`);
        setEditingId(null);
      } else {
        const res = await config.service.create(payload);
        onItemsChange((prev) => [res.data, ...prev]);
        setFeedback(`${config.singular} added successfully.`);
      }
      setFormValues(config.defaultValues);
    } catch (err) {
      setFormError(err.message || `Failed to save ${config.singular.toLowerCase()}.`);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    setDeletingId(id);
    setFeedback('');
    setListError('');
    try {
      await config.service.remove(id);
      onItemsChange((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) {
        cancelEdit();
      }
      setConfirmDeleteId(null);
      setFeedback(`${config.singular} deleted.`);
    } catch (err) {
      setListError(err.message || `Failed to delete ${config.singular.toLowerCase()}.`);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-12">
      {/* Add / Edit Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className={`space-y-4 self-start rounded-2xl border bg-surface p-6 transition-colors duration-200 lg:sticky lg:top-20 lg:col-span-5 ${
          editingId ? 'border-brand/60 shadow-lg shadow-brand/10' : 'border-zinc-800/90 hover:border-brand/40'
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            {editingId ? (
              <Pencil className="h-4 w-4 text-brand" />
            ) : (
              <Plus className="h-4 w-4 text-brand" />
            )}
            <span>{editingId ? `Edit ${config.singular}` : `Add ${config.singular}`}</span>
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-canvas px-2.5 py-1 text-xs font-medium text-zinc-300 transition hover:border-zinc-500 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
              <span>Cancel</span>
            </button>
          )}
        </div>

        {feedback && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-300"
          >
            <Check className="h-4 w-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        <div className="space-y-3.5">
          {config.fields.map((field) => {
            if (field.showWhen && !field.showWhen(formValues)) return null;
            return (
              <AdminFormField
                key={field.name}
                field={field}
                value={formValues[field.name]}
                onChange={handleFieldChange}
              />
            );
          })}
        </div>

        {formError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-xl bg-brand py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright disabled:opacity-60"
          >
            {saving
              ? 'Saving...'
              : editingId
                ? `Update ${config.singular}`
                : `Save ${config.singular}`}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="rounded-xl border border-zinc-700 bg-canvas px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500 hover:text-white"
            >
              Reset
            </button>
          )}
        </div>
      </form>

      {/* Live Items List */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Showing {filteredItems.length} of {items.length} {config.label}
          </p>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Filter ${config.label.toLowerCase()}...`}
              aria-label={`Filter ${config.label}`}
              className="w-full rounded-xl border border-zinc-800 bg-surface py-2 pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 outline-none focus:border-brand"
            />
          </div>
        </div>

        {listError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{listError}</span>
          </div>
        )}

        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-800 bg-surface/60 p-10 text-center text-sm text-muted">
            {searchQuery.trim()
              ? `No ${config.label.toLowerCase()} match "${searchQuery.trim()}".`
              : config.emptyHint}
          </div>
        ) : (
          filteredItems.map((item) => {
            const summary = config.getCardSummary(item);
            const isEditing = editingId === item._id;
            const isConfirmingDelete = confirmDeleteId === item._id;

            return (
              <TiltCard
                key={item._id}
                maxTilt={3}
                className={`rounded-2xl border p-5 ${
                  isEditing ? 'border-brand/60 bg-surface' : 'border-zinc-800/90 bg-surface'
                }`}
              >
                <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {summary.badge && (
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                          {summary.badge}
                        </span>
                      )}
                      {summary.secondaryBadge && (
                        <span className="rounded-full border border-zinc-700/80 bg-canvas px-2.5 py-0.5 text-[10px] font-medium text-zinc-300">
                          {summary.secondaryBadge}
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 flex items-center gap-3">
                      {summary.avatarUrl && (
                        <img
                          src={summary.avatarUrl}
                          alt={summary.title}
                          className="h-10 w-10 shrink-0 rounded-full border border-brand/40 object-cover"
                        />
                      )}
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-white">{summary.title}</h3>
                        {summary.metaLine && (
                          <p className="mt-0.5 text-xs font-medium text-zinc-400">
                            {summary.metaLine}
                          </p>
                        )}
                      </div>
                    </div>

                    {summary.subtitle && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                        {summary.subtitle}
                      </p>
                    )}

                    {summary.chips?.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {summary.chips.slice(0, 6).map((chip) => (
                          <span
                            key={chip}
                            className="rounded-md border border-zinc-800 bg-canvas px-2 py-0.5 text-[11px] text-zinc-300"
                          >
                            {chip}
                          </span>
                        ))}
                        {summary.chips.length > 6 && (
                          <span className="rounded-md border border-zinc-800 bg-canvas px-2 py-0.5 text-[11px] text-muted">
                            +{summary.chips.length - 6} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      aria-label={`Edit ${summary.title}`}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                        isEditing
                          ? 'border-brand bg-brand/15 text-orange-300'
                          : 'border-zinc-700/80 bg-canvas text-zinc-200 hover:border-brand/60 hover:text-white'
                      }`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>

                    {isConfirmingDelete ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={deletingId === item._id}
                          onClick={() => handleDelete(item._id)}
                          className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-500 disabled:opacity-60"
                        >
                          {deletingId === item._id ? '...' : 'Confirm'}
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
                        onClick={() => setConfirmDeleteId(item._id)}
                        aria-label={`Delete ${summary.title}`}
                        className="rounded-lg border border-zinc-800 bg-canvas p-2 text-zinc-400 transition hover:border-rose-500/60 hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </TiltCard>
            );
          })
        )}
      </div>
    </div>
  );
}
