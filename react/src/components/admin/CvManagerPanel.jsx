import { useRef, useState } from 'react';
import { AlertCircle, Check, FileText, RotateCcw, Upload } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { DownloadCvLink } from '../common/DownloadCvLink';
import { TiltCard } from '../common/TiltCard';

const MAX_PDF_BYTES = 6 * 1024 * 1024;
const INPUT_CLASS =
  'w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand';

export function CvManagerPanel() {
  const { url, filename, isCustom, updatedAt, updateCv, updateCvFile, resetCv } = useResume();
  const [urlInput, setUrlInput] = useState(isCustom && !url.startsWith('data:') ? url : '');
  const [filenameInput, setFilenameInput] = useState(filename || 'Solomon-Tareke-CV.pdf');
  const [pendingFile, setPendingFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [panelError, setPanelError] = useState('');
  const fileInputRef = useRef(null);

  function handlePdfSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPanelError('');
    setFeedback('');

    if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) {
      setPanelError('Please select a PDF file.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setPanelError('PDF file must be 6 MB or smaller (or paste a hosted PDF link instead).');
      e.target.value = '';
      return;
    }

    setPendingFile(file);
    setUrlInput('');
    setFilenameInput(file.name);
    setUploadProgress(0);
    e.target.value = '';
  }

  async function handleSave(e) {
    e.preventDefault();
    setPanelError('');
    setFeedback('');

    const targetUrl = urlInput.trim();
    if (!pendingFile && !targetUrl) {
      setPanelError('Please upload a PDF file or enter a hosted CV link before saving.');
      return;
    }
    if (!pendingFile && !/^https?:\/\/.+/i.test(targetUrl)) {
      setPanelError('Please enter a valid CV link starting with https:// or http://.');
      return;
    }

    setSaving(true);
    setUploadProgress(0);
    try {
      const targetName = filenameInput.trim() || 'Solomon-Tareke-CV.pdf';
      if (pendingFile) {
        await updateCvFile(pendingFile, targetName, setUploadProgress);
        setPendingFile(null);
        setUrlInput('');
      } else {
        const saved = await updateCv({
          url: targetUrl,
          filename: targetName,
        });
        setUrlInput(saved?.url && !saved.url.startsWith('data:') ? saved.url : '');
      }
      setFeedback('Old CV removed and new Resume / CV saved.');
    } catch (err) {
      setPanelError(err.message || 'Failed to update CV.');
    } finally {
      setSaving(false);
      setUploadProgress(0);
    }
  }

  async function handleReset() {
    setPanelError('');
    setFeedback('');
    setResetting(true);
    try {
      const next = await resetCv();
      setPendingFile(null);
      setUrlInput('');
      setFilenameInput(next?.filename || 'Solomon-Tareke-CV.pdf');
      setFeedback('Restored default static CV file.');
    } catch (err) {
      setPanelError(err.message || 'Failed to restore default CV.');
    } finally {
      setResetting(false);
    }
  }

  const selectedSizeKb = pendingFile ? Math.round(pendingFile.size / 1024) : 0;

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-2xl border border-zinc-800/90 bg-surface p-6 lg:col-span-7"
      >
        <div>
          <h2 className="text-lg font-bold text-white">Update Resume / CV</h2>
          <p className="mt-1 text-xs text-muted">
            Upload your latest PDF directly (binary transfer, no base64 bloat) or paste a hosted
            PDF link. Updating automatically deletes the previous CV across every Download CV button.
          </p>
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
            {pendingFile && (
              <span className="text-xs font-medium text-emerald-300">
                Selected: {filenameInput} (
                {selectedSizeKb >= 1024
                  ? `${(selectedSizeKb / 1024).toFixed(1)} MB`
                  : `${selectedSizeKb} KB`}
                )
                {selectedSizeKb > 1000
                  ? ' — Tip: smaller PDFs (< 500 KB) upload & download much faster'
                  : ''}
              </span>
            )}
          </div>
        </div>

        <label className="block space-y-1.5">
          <span className="block text-xs font-medium text-zinc-300">
            Option 2 — Or Paste Hosted PDF URL (Fastest Instant Link)
          </span>
          <input
            type="url"
            value={urlInput}
            onChange={(e) => {
              setUrlInput(e.target.value);
              if (e.target.value.trim()) setPendingFile(null);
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

        {saving && pendingFile && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-zinc-300">
              <span>{uploadProgress < 100 ? 'Uploading PDF...' : 'Saving to database...'}</span>
              <span className="font-semibold text-orange-400">{uploadProgress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full bg-brand transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {panelError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{panelError}</span>
          </div>
        )}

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
            {saving
              ? pendingFile
                ? uploadProgress < 100
                  ? `Uploading (${uploadProgress}%)...`
                  : 'Saving...'
                : 'Saving...'
              : 'Save CV'}
          </button>

          {isCustom && (
            <button
              type="button"
              disabled={resetting}
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-brand/55 hover:text-white disabled:opacity-60"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{resetting ? 'Restoring...' : 'Restore Default'}</span>
            </button>
          )}
        </div>
      </form>

      <TiltCard maxTilt={3} className="rounded-2xl border border-zinc-800/90 bg-surface p-6 lg:col-span-5">
        <div className="relative z-10 flex h-full flex-col justify-between gap-5">
          <div>
            <div className="inline-flex rounded-xl border border-brand/30 bg-brand/10 p-2.5 text-brand">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">Currently Active CV</h3>
            <p className="mt-1 text-xs text-muted">
              Every Download CV button across the site points to this file:
            </p>

            <div className="mt-4 space-y-2 rounded-xl border border-zinc-800/80 bg-canvas p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted">Source</span>
                <span className="font-semibold text-orange-300">
                  {isCustom ? 'Custom Uploaded CV' : 'Default Static File'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted">Filename</span>
                <span className="truncate font-medium text-white">{filename}</span>
              </div>
              {updatedAt && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted">Updated</span>
                  <span className="text-zinc-300">{new Date(updatedAt).toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </div>

          <DownloadCvLink
            label="Test Download Latest CV"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
          />
        </div>
      </TiltCard>
    </div>
  );
}
