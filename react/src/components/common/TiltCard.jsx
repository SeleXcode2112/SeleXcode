import { useEffect, useRef } from 'react';

/**
 * Interactive card container with pointer-driven 3D tilt and spotlight.
 * Updates DOM transforms inside requestAnimationFrame to avoid React re-renders on pointer move.
 */
export function TiltCard({ children, className = '', maxTilt = 5 }) {
  const cardRef = useRef(null);
  const frameRef = useRef(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      reducedMotionRef.current = mq.matches;
    };
    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  function handleMouseMove(e) {
    if (reducedMotionRef.current || !cardRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const node = cardRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - y) * maxTilt * 2;

      node.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`;
      node.style.setProperty('--spot-x', `${(x * 100).toFixed(1)}%`);
      node.style.setProperty('--spot-y', `${(y * 100).toFixed(1)}%`);
    });
  }

  function handleMouseLeave() {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    const node = cardRef.current;
    if (!node) return;
    node.style.transform = '';
    node.style.removeProperty('--spot-x');
    node.style.removeProperty('--spot-y');
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group card-interactive relative min-w-0 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(460px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(234, 88, 12, 0.16), transparent 62%)',
        }}
      />
      {children}
    </div>
  );
}
