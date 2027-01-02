/**
 * Pure double-page spread layout engine pairing portrait pages and isolating landscape or manually
 * flagged (`doublePage` overrides auto `naturalWidth > naturalHeight`) spreads. Virtual blanks
 * (`blankBefore`) never alter source page numbers; `signature` changes trigger scroll re-anchoring.
 */
import type { Page, ViewMode } from '../types/index.ts';
import sequence from '../utils/sequence.ts';

export type SpreadSlot = number | null;

export type Spread = {
  /** Zero-based index in the chapter's ordered spread list. */
  index: number;
  /** True when a single wide or manually-marked page occupies the full spread. */
  isStandalone: boolean;
  /**
   * Reading-order slots for this spread.
   * - Standalone wide spread: `[page]`
   * - Paired or half-spread: `[firstSlot, secondSlot]` where `null` is a virtual blank.
   */
  slots: [number] | [SpreadSlot, SpreadSlot];
  /** Real source page numbers contained in this spread, in reading order. */
  pages: number[];
  /** Primary source page used as the spread's navigation anchor. */
  anchorPage: number;
  /** True when a virtual blank precedes the real page in this spread. */
  hasLeadingBlank: boolean;
};

export type PageSpreadPlacement = {
  spreadIndex: number;
  slotIndex: 0 | 1;
  isStandalone: boolean;
};

export type SpreadLayout = {
  spreads: Spread[];
  byPage: Map<number, PageSpreadPlacement>;
  signature: string;
};

export type SpreadPageInfo = Pick<Page, 'doublePage' | 'naturalWidth' | 'naturalHeight'>;

export function isSpreadViewMode(viewMode: ViewMode): boolean {
  return viewMode === 'Book' || viewMode === 'Manga';
}

export function isAutoWidePage(page?: Pick<Page, 'naturalWidth' | 'naturalHeight'>): boolean {
  return (
    typeof page?.naturalWidth === 'number' &&
    typeof page?.naturalHeight === 'number' &&
    page.naturalWidth > 0 &&
    page.naturalHeight > 0 &&
    page.naturalWidth > page.naturalHeight
  );
}

/**
 * Resolves whether a page should occupy a standalone full spread.
 * Explicit per-page manual overrides (`doublePage`) always win over automatic dimension detection.
 */
export function isWidePage(page?: SpreadPageInfo): boolean {
  return page?.doublePage ?? isAutoWidePage(page);
}

/**
 * Builds the single ordered list of spreads for a chapter from real source page numbers,
 * decoded image dimensions, manual wide-page overrides, and virtual blank shift markers.
 * Blank slots are purely virtual and never alter source page numbers.
 */
export function buildSpreadLayout({
  begin,
  pages,
  images,
  blankBefore,
}: {
  begin: number;
  pages: number;
  images?: Record<number, SpreadPageInfo>;
  blankBefore?: ReadonlySet<number> | readonly number[];
}): SpreadLayout {
  const pageNumbers = sequence(pages, begin);
  const blankSet = blankBefore instanceof Set ? blankBefore : new Set<number>(blankBefore ?? []);
  const spreads: Spread[] = [];
  const byPage = new Map<number, PageSpreadPlacement>();

  let pending: number | null = null;

  const pushSpread = (
    slots: [number] | [SpreadSlot, SpreadSlot],
    isStandalone: boolean,
    hasLeadingBlank: boolean,
  ) => {
    const spreadIndex = spreads.length;
    const spreadPages: number[] = [];
    for (let i = 0; i < slots.length; i++) {
      const pageNum = slots[i];
      if (pageNum !== null) {
        spreadPages.push(pageNum);
        byPage.set(pageNum, {
          spreadIndex,
          slotIndex: i as 0 | 1,
          isStandalone,
        });
      }
    }
    spreads.push({
      index: spreadIndex,
      isStandalone,
      slots,
      pages: spreadPages,
      anchorPage: spreadPages[0],
      hasLeadingBlank,
    });
  };

  const flushPending = () => {
    if (pending !== null) {
      pushSpread([pending, null], false, false);
      pending = null;
    }
  };

  for (const pageNum of pageNumbers) {
    if (isWidePage(images?.[pageNum])) {
      flushPending();
      pushSpread([pageNum], true, false);
      continue;
    }

    if (blankSet.has(pageNum)) {
      flushPending();
      pushSpread([null, pageNum], false, true);
      continue;
    }

    if (pending === null) {
      pending = pageNum;
    } else {
      pushSpread([pending, pageNum], false, false);
      pending = null;
    }
  }
  flushPending();

  const signature = spreads
    .map(spread =>
      spread.isStandalone
        ? `W${spread.anchorPage}`
        : `${spread.slots[0] ?? '_'}:${spread.slots[1] ?? '_'}`,
    )
    .join('|');

  return { spreads, byPage, signature };
}

export function findSpreadIndexForPage(layout: SpreadLayout, page: number): number {
  if (layout.spreads.length === 0) return -1;
  const placement = layout.byPage.get(page);
  if (placement) return placement.spreadIndex;
  const firstPage = layout.spreads[0].anchorPage;
  return page < firstPage ? 0 : layout.spreads.length - 1;
}

export function findSpreadForPage(layout: SpreadLayout, page: number): Spread | null {
  const index = findSpreadIndexForPage(layout, page);
  return index >= 0 ? layout.spreads[index] : null;
}

export function getSpreadStepTarget(
  layout: SpreadLayout,
  currentPage: number,
  direction: 1 | -1,
): number | null {
  const index = findSpreadIndexForPage(layout, currentPage);
  if (index < 0) return null;
  const nextIndex = index + direction;
  if (nextIndex < 0 || nextIndex >= layout.spreads.length) return null;
  return layout.spreads[nextIndex].anchorPage;
}

export function canStepSpread(
  layout: SpreadLayout,
  currentPage: number,
  direction: 1 | -1,
): boolean {
  return getSpreadStepTarget(layout, currentPage, direction) !== null;
}

export function formatSpreadLabel(spread: Pick<Spread, 'pages'>): string {
  if (spread.pages.length === 0) return '';
  if (spread.pages.length === 1) return String(spread.pages[0]);
  return `${spread.pages[0]}-${spread.pages[spread.pages.length - 1]}`;
}

export type SpreadProgressMetrics = {
  label: string;
  anchorPage: number;
  startIndex: number;
  endIndex: number;
  spanPages: number;
  fillPercent: number;
  widthPercent: number;
  centerPercent: number;
};

/**
 * Computes real-page-proportional progress bar geometry and formatted label (e.g. `17-18` or `5`)
 * for the spread containing `page`.
 */
export function getSpreadProgressMetrics(
  layout: SpreadLayout,
  first: number,
  last: number,
  page: number,
): SpreadProgressMetrics | null {
  const spread = findSpreadForPage(layout, page);
  if (!spread || spread.pages.length === 0) return null;
  const count = Math.max(1, last - first + 1);
  const startPage = spread.pages[0];
  const endPage = spread.pages[spread.pages.length - 1];
  const startIndex = Math.max(0, Math.min(count - 1, startPage - first));
  const endIndex = Math.max(startIndex, Math.min(count - 1, endPage - first));
  const spanPages = endIndex - startIndex + 1;
  return {
    label: formatSpreadLabel(spread),
    anchorPage: spread.anchorPage,
    startIndex,
    endIndex,
    spanPages,
    fillPercent: ((endIndex + 1) / count) * 100,
    widthPercent: (spanPages / count) * 100,
    centerPercent: ((startIndex + endIndex + 1) / (2 * count)) * 100,
  };
}

/**
 * Inserts or removes a virtual blank immediately before the current spread's first source page,
 * shifting subsequent portrait pairs until the next standalone spread.
 */
export function toggleSpreadShiftForPage(
  layout: SpreadLayout,
  blankBefore: readonly number[],
  currentPage: number,
): number[] {
  const spread = findSpreadForPage(layout, currentPage);
  if (!spread || spread.isStandalone) return [...blankBefore];
  const anchor = spread.anchorPage;
  const next = new Set(blankBefore);
  if (spread.hasLeadingBlank) {
    next.delete(anchor);
  } else {
    next.add(anchor);
  }
  return Array.from(next).sort((a, b) => a - b);
}
