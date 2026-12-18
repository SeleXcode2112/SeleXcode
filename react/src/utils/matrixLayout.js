const BASE_ORPHAN_SPAN = { 2: 'col-span-2' };
const SM_SPAN = { 1: 'sm:col-span-1', 3: 'sm:col-span-3' };
const MD_SPAN = { 1: 'md:col-span-1', 4: 'md:col-span-4' };
const LG_SPAN = { 1: 'lg:col-span-1', 3: 'lg:col-span-3', 4: 'lg:col-span-4' };
const XL_SPAN = { 1: 'xl:col-span-1', 3: 'xl:col-span-3', 5: 'xl:col-span-5' };

export const MATRIX_GRID_CLASS = {
  wide: 'grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-5',
  medium: 'grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5',
  compact: 'grid grid-cols-2 gap-2 sm:grid-cols-3',
  sidebar: 'grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3',
};

const PRESET_COLS = {
  wide: { base: 2, sm: 3, md: 4, lg: 3, xl: 5 },
  medium: { base: 2, sm: 3, md: 4, lg: 4, xl: 5 },
  compact: { base: 2, sm: 3 },
  sidebar: { base: 2, sm: 3, lg: 2, xl: 3 },
};

/**
 * Returns responsive col-span classes for the final item when a row has a lone orphan,
 * keeping matrices balanced (e.g. 2x2 + 1, 3x3 + 1, 4x4 + 1, 5x5 + 1) across devices.
 */
export function getMatrixItemSpan(index, total, variant = 'wide') {
  if (total <= 1 || index !== total - 1) return '';

  const cols = PRESET_COLS[variant] || PRESET_COLS.wide;
  const classes = [];

  if (total % cols.base === 1 && BASE_ORPHAN_SPAN[cols.base]) {
    classes.push(BASE_ORPHAN_SPAN[cols.base]);
  }
  if (cols.sm) {
    classes.push(total % cols.sm === 1 ? SM_SPAN[cols.sm] : SM_SPAN[1]);
  }
  if (cols.md) {
    classes.push(total % cols.md === 1 ? MD_SPAN[cols.md] : MD_SPAN[1]);
  }
  if (cols.lg) {
    if (cols.lg === 2) {
      classes.push(total % 2 === 1 ? 'lg:col-span-2' : LG_SPAN[1]);
    } else {
      classes.push(total % cols.lg === 1 ? LG_SPAN[cols.lg] : LG_SPAN[1]);
    }
  }
  if (cols.xl) {
    classes.push(total % cols.xl === 1 ? XL_SPAN[cols.xl] : XL_SPAN[1]);
  }

  return classes.filter(Boolean).join(' ');
}
