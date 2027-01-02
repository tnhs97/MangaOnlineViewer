/**
 * Pure projection of chapter pages and spreads into `GalleryItem[]` cards for `<gallery-overview>`.
 * Orders `visualSlots` left-to-right for on-screen rendering (`[slot1, slot0]` in RTL `Manga`,
 * `[slot0, slot1]` in LTR `Book`) without mutating source page numbers.
 */
import type { ViewMode } from '../types/index.ts';
import sequence from '../utils/sequence.ts';
import { formatSpreadLabel, isSpreadViewMode, type SpreadLayout } from './spreads.ts';

export type GalleryItem = {
  /** Stable identifier for keying rendered cards. */
  id: string;
  /** Primary real source page number to navigate to when selected. */
  anchorPage: number;
  /** Real source page numbers contained in this card, in reading order. */
  pages: number[];
  /** Human-readable label shown under the card (e.g. `1-2`, `5`, `17-18`). */
  label: string;
  /** True when the viewer is in a spread mode (`Book` or `Manga`). */
  isSpread: boolean;
  /** True when this spread is a single standalone wide/manual page. */
  isStandalone: boolean;
  /** True when a virtual blank slot occupies one half of this paired spread. */
  hasBlank: boolean;
  /**
   * Slots arranged in exact on-screen left-to-right visual order:
   * - Standalone spread or single-page mode: `[page]`
   * - Book (LTR) pair: `[slot0, slot1]`
   * - Manga (RTL) pair: `[slot1, slot0]`
   */
  visualSlots: Array<number | null>;
};

export function buildGalleryItems({
  begin,
  pages,
  viewMode,
  spreadLayout,
}: {
  begin: number;
  pages: number;
  viewMode: ViewMode;
  spreadLayout?: SpreadLayout | null;
}): GalleryItem[] {
  if (isSpreadViewMode(viewMode) && spreadLayout) {
    const isManga = viewMode === 'Manga';
    return spreadLayout.spreads.map(spread => {
      const [firstSlot, secondSlot = null] = spread.slots;
      const visualSlots: Array<number | null> = spread.isStandalone
        ? [firstSlot]
        : isManga
          ? [secondSlot, firstSlot]
          : [firstSlot, secondSlot];
      return {
        id: spread.isStandalone
          ? `spread-W${spread.anchorPage}`
          : `spread-${firstSlot ?? '_'}-${secondSlot ?? '_'}`,
        anchorPage: spread.anchorPage,
        pages: spread.pages,
        label: formatSpreadLabel(spread),
        isSpread: true,
        isStandalone: spread.isStandalone,
        hasBlank: !spread.isStandalone && (firstSlot === null || secondSlot === null),
        visualSlots,
      };
    });
  }

  return sequence(pages, begin).map(page => ({
    id: `page-${page}`,
    anchorPage: page,
    pages: [page],
    label: String(page),
    isSpread: false,
    isStandalone: false,
    hasBlank: false,
    visualSlots: [page],
  }));
}

export function findGalleryItemIndexForPage(
  items: readonly GalleryItem[],
  currentPage: number,
): number {
  if (items.length === 0) return -1;
  const exact = items.findIndex(item => item.pages.includes(currentPage));
  if (exact >= 0) return exact;
  return currentPage < items[0].anchorPage ? 0 : items.length - 1;
}
