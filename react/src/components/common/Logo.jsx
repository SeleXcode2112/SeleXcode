import logoImg from '../../assets/Logo.png';
import markImg from '../../assets/SeleXcode-favicon-pack/SeleXcode-favicon.png';

const sizeClasses = {
  sm: 'h-8 w-auto',
  md: 'h-10 w-auto',
  lg: 'h-14 w-auto',
};

export function Logo({ size = 'md', variant = 'full', className = '' }) {
  const src = variant === 'mark' ? markImg : logoImg;
  return (
    <span className="logo-surface inline-flex items-center">
      <img
        src={src}
        alt="SeleXcode — Build. Innovate. Grow."
        className={`${sizeClasses[size] || sizeClasses.md} select-none object-contain ${className}`}
      />
    </span>
  );
}
