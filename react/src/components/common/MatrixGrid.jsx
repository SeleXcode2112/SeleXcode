import { useLayoutEffect, useRef, useState } from 'react';
import { MATRIX_PRESETS, resolveMatrixColumns } from '../../utils/matrixLayout';

function getInnerContentWidth(element) {
  if (!element) return 0;
  const styles = window.getComputedStyle(element);
  const paddingX =
    (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
  return Math.max(0, element.getBoundingClientRect().width - paddingX);
}

/**
 * True aligned CSS Grid matrix driven by measured container width.
 * All upper rows share identical vertical column boundaries; any single remainder
 * item (`total % columns === 1`) spans full width cleanly (`gridColumn: '1 / -1'`).
 */
export function MatrixGrid({
  items = [],
  variant = 'wide',
  className = '',
  renderItem,
}) {
  const containerRef = useRef(null);
  const preset = MATRIX_PRESETS[variant] || MATRIX_PRESETS.wide;

  const [columns, setColumns] = useState(() => {
    const guessWidth = typeof window !== 'undefined' ? Math.min(window.innerWidth - 64, 720) : 320;
    return resolveMatrixColumns(guessWidth, items.length, variant);
  });

  useLayoutEffect(() => {
    const node = containerRef.current;
    if (!node) return undefined;

    const syncColumns = () => {
      const innerWidth = getInnerContentWidth(node);
      const next = resolveMatrixColumns(innerWidth, items.length, variant);
      setColumns((prev) => (prev === next ? prev : next));
    };

    syncColumns();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', syncColumns);
      return () => window.removeEventListener('resize', syncColumns);
    }

    const observer = new ResizeObserver(syncColumns);
    observer.observe(node);
    return () => observer.disconnect();
  }, [items.length, variant]);

  const hasSingleOrphan = columns > 1 && items.length % columns === 1;

  return (
    <div
      ref={containerRef}
      className={`grid w-full min-w-0 ${preset.gapClass} ${className}`.trim()}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {items.map((item, index) => {
        const isLastOrphan = hasSingleOrphan && index === items.length - 1;
        return (
          <div
            key={item?._id || item?.id || item?.key || item?.name || (typeof item === 'string' ? item : index)}
            className="flex min-w-0"
            style={isLastOrphan ? { gridColumn: '1 / -1' } : undefined}
          >
            {renderItem(item, index)}
          </div>
        );
      })}
    </div>
  );
}
