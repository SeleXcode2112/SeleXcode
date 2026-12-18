import { useRef, useState } from 'react';
import { FileText, ImagePlus, Upload, X } from 'lucide-react';

const INPUT_CLASS =
  'w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand';
const MAX_PDF_BYTES = 6 * 1024 * 1024;

function compressImageFile(file, maxWidth = 1400) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/webp', 0.86));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function ImageFieldControl({ field, value, onChange }) {
  const fileInputRef = useRef(null);
  const [processing, setProcessing] = useState(false);
  const [uploadError, setUploadError] = useState('');

  async function handleFileSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setProcessing(true);
    try {
      const dataUrl = await compressImageFile(file);
      onChange(field.name, dataUrl);
    } catch (err) {
      setUploadError(err.message || 'Image upload failed.');
    } finally {
      setProcessing(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-2">
      <span className="block text-xs font-medium text-zinc-300">
        {field.label}
        {field.required && <span className="ml-1 text-brand">*</span>}
      </span>

      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          placeholder={field.placeholder || 'Paste image URL or upload file below'}
          value={value ?? ''}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={`${INPUT_CLASS} flex-1`}
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        <button
          type="button"
          disabled={processing}
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-brand/45 bg-brand/10 px-3.5 py-2 text-xs font-semibold text-orange-300 transition hover:bg-brand/20 hover:text-white disabled:opacity-60"
        >
          <Upload className="h-3.5 w-3.5" />
          <span>{processing ? 'Optimizing...' : field.uploadLabel || 'Upload Image'}</span>
        </button>
      </div>

      {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}

      {value ? (
        <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-canvas p-2">
          <img
            src={value}
            alt="Preview"
            className={
              field.previewAspect === 'mobile'
                ? 'mx-auto aspect-[9/16] max-h-48 rounded-lg border border-zinc-800 bg-canvas-alt object-contain p-1'
                : 'max-h-40 w-full rounded-lg bg-canvas-alt object-contain'
            }
          />
          <button
            type="button"
            onClick={() => onChange(field.name, '')}
            className="mt-2 inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-rose-500/60 hover:text-rose-300"
          >
            <X className="h-3 w-3" />
            <span>Remove Image</span>
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border border-dashed border-zinc-800 bg-canvas/50 px-3.5 py-2.5 text-[11px] text-muted">
          <ImagePlus className="h-4 w-4 text-brand" />
          <span>{field.emptyHint || 'Leave blank to display the SeleXcode placeholder frame.'}</span>
        </div>
      )}
    </div>
  );
}

function PdfFieldControl({ field, onChange }) {
  const fileInputRef = useRef(null);
  const [processing, setProcessing] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadedName, setUploadedName] = useState('');

  function handlePdfSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');

    if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) {
      setUploadError('Please select a PDF file.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setUploadError('PDF must be 6 MB or smaller (or paste a hosted URL in Action Link above).');
      e.target.value = '';
      return;
    }

    setProcessing(true);
    const reader = new FileReader();
    reader.onerror = () => {
      setUploadError('Could not read selected PDF file.');
      setProcessing(false);
      e.target.value = '';
    };
    reader.onload = () => {
      onChange('href', String(reader.result));
      onChange('value', file.name);
      onChange('label', field.defaultTitle || 'Resume / CV');
      setUploadedName(file.name);
      setProcessing(false);
      e.target.value = '';
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="space-y-2 rounded-xl border border-zinc-800/80 bg-canvas/70 p-3">
      <span className="block text-xs font-medium text-zinc-300">{field.label}</span>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handlePdfSelect}
        className="hidden"
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={processing}
          className="inline-flex items-center gap-1.5 rounded-lg border border-brand/45 bg-brand/10 px-3 py-1.5 text-xs font-semibold text-orange-300 transition hover:bg-brand hover:text-white disabled:opacity-60"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>{processing ? 'Reading PDF...' : 'Upload PDF File'}</span>
        </button>
        {uploadedName && (
          <span className="truncate text-xs text-emerald-300">{uploadedName} ready</span>
        )}
      </div>
      {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}
    </div>
  );
}

/**
 * Render an input, select, textarea, checkbox, or image/pdf-uploader control from a schema field.
 */
export function AdminFormField({ field, value, onChange }) {
  if (field.type === 'image') {
    return <ImageFieldControl field={field} value={value} onChange={onChange} />;
  }

  if (field.type === 'pdf-upload') {
    return <PdfFieldControl field={field} onChange={onChange} />;
  }

  if (field.type === 'checkbox') {
    return (
      <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-zinc-800/80 bg-canvas/60 px-3.5 py-2.5 text-xs text-zinc-200 transition hover:border-brand/40">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(field.name, e.target.checked)}
          className="h-4 w-4 accent-brand"
        />
        <span>{field.label}</span>
      </label>
    );
  }

  return (
    <label className="block space-y-1.5">
      <span className="block text-xs font-medium text-zinc-300">
        {field.label}
        {field.required && <span className="ml-1 text-brand">*</span>}
      </span>

      {field.type === 'select' ? (
        <select
          value={value ?? ''}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={`${INPUT_CLASS} pr-10`}
        >
          {(field.options || []).map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-surface">
              {opt.label}
            </option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea
          rows={field.rows || 3}
          required={field.required}
          placeholder={field.placeholder}
          value={value ?? ''}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={INPUT_CLASS}
        />
      ) : (
        <input
          type={field.type || 'text'}
          required={field.required}
          placeholder={field.placeholder}
          value={value ?? ''}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={INPUT_CLASS}
        />
      )}
    </label>
  );
}
