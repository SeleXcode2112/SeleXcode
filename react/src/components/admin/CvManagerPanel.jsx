import { useRef, useState } from 'react';
import { Check, Download, FileText, RotateCcw, Upload } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { TiltCard } from '../common/TiltCard';

const MAX_PDF_BYTES = 6 * 1024 * 1024;
const INPUT_CLASS =
  'w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand';

export function CvManagerPanel({ onError }) {
  const { url, filename, isCustom, updatedAt, updateCv, resetCv } = useResume();
  const [urlInput, setUrlInput] = useState(isCustom && !url.startsWith('data:') ? url : '');
  const [filenameInput, setFilenameInput] = useState(filename || 'Solomon-Tareke-CV.pdf');
  const [pendingDataUrl, setPendingDataUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const fileInputRef = useRef(null);

  function handlePdfSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    onError('');
    setFeedback('');

    if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) {
      onError('Please select a PDF file.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      onError('PDF file must be 6 MB or smaller (or paste a hosted PDF link instead).');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      onError('Could not read the selected PDF file.');
      e.target.value = '';
    };
    reader.onload = () => {
      setPendingDataUrl(String(reader.result));
      setUrlInput('');
      setFilenameInput(file.name);
      e.target.value = '';
    };
    reader.readAsDataURL(file);
  }

  async function handleSave(e) {
    e.preventDefault();
    onError('');
    setFeedback('');

    const targetUrl = pendingDataUrl || urlInput.trim();
    if (!targetUrl) {
      onError('Upload a PDF file or enter a hosted CV URL before saving.');
      return;
    }

    setSaving(true);
    try {
      const saved = await updateCv({
        url: targetUrl,
        filename: filenameInput.trim() || 'Solomon-Tareke-CV.pdf',
      });
      setPendingDataUrl('');
      setUrlInput(saved?.url && !saved.url.startsWith('data:') ? saved.url : '');
      setFeedback('Old CV removed and new Resume / CV saved.');
    } catch (err) {
      onError(err.message || 'Failed to update CV.');
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    onError('');
    setFeedback('');
    setResetting(true);
    try {
      const next = await resetCv();
      setPendingDataUrl('');
      setUrlInput('');
      setFilenameInput(next?.filename || 'Solomon-Tareke-CV.pdf');
      setFeedback('Restored default static CV file.');
    } catch (err) {
      onError(err.message || 'Failed to restore default CV.');
    } finally {
      setResetting(false);
    }
  }

  const isExternal = /^https?:\/\//i.test(url || '');

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-2xl border border-zinc-800/90 bg-surface p-6 lg:col-span-6"
      >
        <div className="flex items-center gap-2 border-b border-zinc-800/80 pb-3">
          <FileText className="h-4 w-4 text-brand" />
          <h2 className="text-lg font-bold text-white">Update Resume / CV</h2>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          onChange={handlePdfSelect}
          className="hidden"
        />

        <div className="space-y-2">
          <span className="block text-xs font-medium text-zinc-300">
            Option 1 — Upload PDF File (max 6 MB)
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-brand/45 bg-brand/10 px-4 py-2 text-xs font-semibold text-orange-300 transition hover:bg-brand hover:text-white"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Choose PDF</span>
            </button>
            {pendingDataUrl && (
              <span className="text-xs font-medium text-emerald-300">
                Selected: {filenameInput}
              </span>
            )}
          </div>
        </div>

        <label className="block space-y-1.5">
          <span className="block text-xs font-medium text-zinc-300">
            Option 2 — Or Paste Hosted PDF URL
          </span>
          <input
            type="url"
            value={urlInput}
            onChange={(e) => {
              setUrlInput(e.target.value);
              if (e.target.value.trim()) setPendingDataUrl('');
            }}
            placeholder="https://example.com/Solomon-Tareke-CV.pdf"
            className={INPUT_CLASS}
          />
        </label>

        <label className="block space-y-1.5">
          <span className="block text-xs font-medium text-zinc-300">Download Filename</span>
          <input
            type="text"
            value={filenameInput}
            onChange={(e) => setFilenameInput(e.target.value)}
            placeholder="Solomon-Tareke-CV.pdf"
            className={INPUT_CLASS}
          />
        </label>

        {feedback && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-300"
          >
            <Check className="h-4 w-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save CV'}
          </button>
          {isCustom && (
            <button
              type="button"
              onClick={handleReset}
              disabled={resetting}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-canvas px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-rose-500/60 hover:text-rose-300 disabled:opacity-60"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{resetting ? 'Restoring...' : 'Restore Default'}</span>
            </button>
          )}
        </div>
      </form>

      <TiltCard
        maxTilt={3}
        className="self-start rounded-2xl border border-zinc-800/90 bg-surface p-6 lg:col-span-6"
      >
        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-brand/35 bg-brand/10 px-2.5 py-0.5 text-[11px] font-semibold text-orange-300">
              {isCustom ? 'Custom Active CV' : 'Default Repository CV'}
            </span>
            {updatedAt && (
              <span className="text-[11px] text-muted">
                Updated {new Date(updatedAt).toLocaleDateString()}
              </span>
            )}
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">{filename}</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Every Download CV button across your portfolio automatically serves this file.
            </p>
          </div>

          <a
            href={url}
            download={isExternal ? undefined : filename}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-2 rounded-xl border border-brand/40 bg-brand/10 px-4 py-2 text-xs font-semibold text-orange-300 transition hover:bg-brand hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download / Test Current CV</span>
          </a>
        </div>
      </TiltCard>
    </div>
  );
}
