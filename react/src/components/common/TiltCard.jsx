import { useEffect, useRef, useState } from 'react';

/**
 * Interactive card container with subtle pointer-driven 3D tilt and ambient spotlight.
 */
export function TiltCard({ children, className = '', maxTilt = 4 }) {
  const cardRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [style, setStyle] = useState({});

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  function handleMouseMove(e) {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`,
      '--spot-x': `${(x * 100).toFixed(1)}%`,
      '--spot-y': `${(y * 100).toFixed(1)}%`,
    });
  }

  function handleMouseLeave() {
    setStyle({});
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`group relative transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(234, 88, 12, 0.12), transparent 60%)',
        }}
      />
      {children}
    </div>
  );
}
