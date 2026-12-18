import { Download } from 'lucide-react';
import { useContactInfo } from '../../context/ContactInfoContext';

/**
 * Shared CV download button/chip backed by live ContactInfo summary with static fallback.
 */
export function DownloadCvLink({
  className = '',
  iconClassName = 'h-4 w-4 text-brand',
  label = 'Download CV',
}) {
  const { summary } = useContactInfo();
  const isExternal = /^https?:\/\//i.test(summary.cvUrl || '');

  return (
    <a
      href={summary.cvUrl}
      download={isExternal ? undefined : summary.cvFilename}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className={className}
    >
      <Download className={iconClassName} />
      <span>{label}</span>
    </a>
  );
}
