export const MATRIX_PRESETS = {
  wide: { minColWidth: 112, maxCols: 5, gapPx: 10, gapClass: 'gap-2.5' },
  medium: { minColWidth: 112, maxCols: 5, gapPx: 10, gapClass: 'gap-2.5' },
  compact: { minColWidth: 108, maxCols: 3, gapPx: 8, gapClass: 'gap-2' },
  sidebar: { minColWidth: 110, maxCols: 3, gapPx: 10, gapClass: 'gap-2.5' },
  ecosystem: { minColWidth: 210, maxCols: 4, gapPx: 12, gapClass: 'gap-3' },
  stats: { minColWidth: 165, maxCols: 5, gapPx: 16, gapClass: 'gap-3 sm:gap-4' },
};

/**
 * Selects the largest column count C <= fitting columns that forms a true aligned matrix:
 * 1. Exact rectangular grid (total % C === 0) without collapsing into 2 cols when a clean
 *    multi-row + 1 matrix (like 3x2 + 1 for 7, or 3x3 + 1 for 10) fits better.
 * 2. Multi-row matrix with a single full-width trailing item (total % C === 1, rows >= 2),
 *    e.g. 2x2 + 1, 3x2 + 1, 3x3 + 1, 4x4 + 1, 5x5 + 1.
 * 3. Any remaining exact/single-orphan column count down to 2 (so rows never end with 2+
 *    staggered items under wider columns).
 */
export function resolveMatrixColumns(innerWidth, total, variant = 'wide') {
  if (total <= 1) return 1;

  const preset = MATRIX_PRESETS[variant] || MATRIX_PRESETS.wide;
  const maxAllowed = Math.min(preset.maxCols, total);

  if (!innerWidth || innerWidth <= 0) {
    return Math.min(2, maxAllowed);
  }

  const fitCols = Math.max(
    1,
    Math.min(maxAllowed, Math.floor((innerWidth + preset.gapPx) / (preset.minColWidth + preset.gapPx)))
  );

  if (fitCols === 1) return 1;

  for (let c = fitCols; c >= 2; c -= 1) {
    if (total % c === 0 && (c >= 3 || total === 4 || fitCols === 2)) {
      return c;
    }
  }

  for (let c = fitCols; c >= 2; c -= 1) {
    if (total % c === 1 && Math.floor(total / c) >= 2) {
      return c;
    }
  }

  for (let c = fitCols; c >= 2; c -= 1) {
    if (total % c === 0 || total % c === 1) {
      return c;
    }
  }

  return 2;
}
