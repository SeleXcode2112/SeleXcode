import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

/**
 * Shared CV download button/chip used across all nav pages and footer,
 * resolving to the single latest CV with preloaded blob:// Save dialog speed.
 */
export function DownloadCvLink({
  className = '',
  iconClassName = 'h-4 w-4 text-brand',
  label = 'Download CV',
}) {
  const { downloadUrl, blobUrl, filename, isExternal, loading, ensureDownloadedBlobUrl } =
    useResume();
  const [preparing, setPreparing] = useState(false);

  async function handleClick(e) {
    if (!loading && (isExternal || blobUrl)) return;

    e.preventDefault();
    if (preparing) return;
    setPreparing(true);
    try {
      const result = await ensureDownloadedBlobUrl();
      if (result.isExternal) {
        window.open(result.fallbackUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      const trigger = document.createElement('a');
      trigger.href = result.blobUrl || result.fallbackUrl;
      trigger.download = result.filename;
      document.body.appendChild(trigger);
      trigger.click();
      document.body.removeChild(trigger);
    } finally {
      setPreparing(false);
    }
  }

  return (
    <a
      href={blobUrl || downloadUrl}
      download={isExternal ? undefined : filename}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      onMouseEnter={() => ensureDownloadedBlobUrl()}
      onFocus={() => ensureDownloadedBlobUrl()}
      onClick={handleClick}
      className={className}
    >
      {preparing ? (
        <Loader2 className={`${iconClassName} animate-spin`} />
      ) : (
        <Download className={iconClassName} />
      )}
      <span>{preparing ? 'Preparing CV...' : label}</span>
    </a>
  );
}
