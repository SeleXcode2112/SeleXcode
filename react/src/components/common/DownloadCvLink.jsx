import { Download } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

/**
 * Shared CV download button/chip backed by ResumeContext with static fallback.
 */
export function DownloadCvLink({
  className = '',
  iconClassName = 'h-4 w-4 text-brand',
  label = 'Download CV',
}) {
  const { url, filename } = useResume();
  const isExternal = /^https?:\/\//i.test(url || '');

  return (
    <a
      href={url}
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
