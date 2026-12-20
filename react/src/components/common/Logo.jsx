import logoImg from '../../assets/Logo.webp?inline';
import markImg from '../../assets/SeleXcode-favicon-pack/SeleXcode-favicon.webp?inline';

const sizeClasses = {
  sm: 'h-8 w-auto',
  md: 'h-10 w-auto',
  lg: 'h-14 w-auto',
};

export function Logo({ size = 'md', variant = 'full', className = '' }) {
  const src = variant === 'mark' ? markImg : logoImg;
  const displayClass = /\bhidden\b/.test(className) ? '' : 'inline-flex';
  return (
    <span className={`logo-surface ${displayClass} w-fit items-center ${className}`.trim()}>
      <img
        src={src}
        alt="SeleXcode — Build. Innovate. Grow."
        decoding="async"
        className={`${sizeClasses[size] || sizeClasses.md} select-none object-contain`}
      />
    </span>
  );
}
