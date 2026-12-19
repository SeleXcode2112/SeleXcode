const BASE_SPAN = {
  12: 'col-span-12',
  15: 'col-span-15',
  20: 'col-span-20',
  30: 'col-span-30',
  60: 'col-span-60',
};

const SM_SPAN = {
  12: 'sm:col-span-12',
  15: 'sm:col-span-15',
  20: 'sm:col-span-20',
  30: 'sm:col-span-30',
  60: 'sm:col-span-60',
};

const MD_SPAN = {
  12: 'md:col-span-12',
  15: 'md:col-span-15',
  20: 'md:col-span-20',
  30: 'md:col-span-30',
  60: 'md:col-span-60',
};

const LG_SPAN = {
  12: 'lg:col-span-12',
  15: 'lg:col-span-15',
  20: 'lg:col-span-20',
  30: 'lg:col-span-30',
  60: 'lg:col-span-60',
};

const XL_SPAN = {
  12: 'xl:col-span-12',
  15: 'xl:col-span-15',
  20: 'xl:col-span-20',
  30: 'xl:col-span-30',
  60: 'xl:col-span-60',
};

const SHARED_GRID_BASE = 'grid grid-cols-60';

export const MATRIX_GRID_CLASS = {
  wide: `${SHARED_GRID_BASE} gap-2.5`,
  medium: `${SHARED_GRID_BASE} gap-2.5`,
  compact: `${SHARED_GRID_BASE} gap-2`,
  sidebar: `${SHARED_GRID_BASE} gap-2.5`,
};

const PRESET_COLS = {
  wide: { base: 2, sm: 3, md: 4, lg: 3, xl: 5 },
  medium: { base: 2, sm: 3, md: 4, lg: 4, xl: 5 },
  compact: { base: 2, sm: 3, md: 3, lg: 3, xl: 3 },
  sidebar: { base: 2, sm: 3, md: 3, lg: 2, xl: 3 },
};

function computeRowSpan(index, total, cols) {
  if (total <= 1) return 60;
  const rem = total % cols;
  if (rem === 0) return 60 / cols;
  const fullCount = total - rem;
  return index < fullCount ? 60 / cols : 60 / rem;
}

/**
 * Computes 60-subcolumn responsive spans so every row — including any trailing
 * partial row (e.g. 2x2 + 1, 5 + 2, 5 + 3, 5 + 4) — fills 100% width with straight edges.
 */
export function getMatrixItemSpan(index, total, variant = 'wide') {
  const cols = PRESET_COLS[variant] || PRESET_COLS.wide;
  return [
    BASE_SPAN[computeRowSpan(index, total, cols.base)],
    SM_SPAN[computeRowSpan(index, total, cols.sm)],
    MD_SPAN[computeRowSpan(index, total, cols.md)],
    LG_SPAN[computeRowSpan(index, total, cols.lg)],
    XL_SPAN[computeRowSpan(index, total, cols.xl)],
  ]
    .filter(Boolean)
    .join(' ');
}
