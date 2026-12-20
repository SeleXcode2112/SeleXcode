import { Download } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

/**
 * Shared CV download link pointing directly to the latest active CV URL
 * so the browser opens the Save dialog immediately as soon as response headers arrive.
 */
export function DownloadCvLink({
  className = '',
  iconClassName = 'h-4 w-4 text-brand',
  label = 'Download CV',
}) {
  const { downloadUrl, filename, isExternal } = useResume();

  return (
    <a
      href={downloadUrl}
      download={isExternal ? undefined : filename}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className={className}
    >
      <Download className={iconClassName} />
      <span>{label}</span>
    </a>
  );
}
