import { Download } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

/**
 * Shared CV download button/chip always resolving to the latest active CV.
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
