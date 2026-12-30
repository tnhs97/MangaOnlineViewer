import { describe, expect, it } from 'vitest';
import {
  buildSpreadLayout,
  canStepSpread,
  findSpreadForPage,
  formatSpreadLabel,
  getSpreadProgressMetrics,
  getSpreadStepTarget,
  isAutoWidePage,
  isWidePage,
  type SpreadPageInfo,
  toggleSpreadShiftForPage,
} from './spreads.ts';

function makeEightPageChapter(): Record<number, SpreadPageInfo> {
  const portrait: SpreadPageInfo = { naturalWidth: 900, naturalHeight: 1400 };
  const landscape: SpreadPageInfo = { naturalWidth: 1800, naturalHeight: 1400 };
  return {
    1: { ...portrait },
    2: { ...portrait },
    3: { ...portrait },
    4: { ...portrait },
    5: { ...landscape },
    6: { ...portrait },
    7: { ...portrait },
    8: { ...portrait },
  };
}

describe('spreads', () => {
  it('groups portraits into pairs and isolates landscape spreads', () => {
    const layout = buildSpreadLayout({
      begin: 1,
      pages: 8,
      images: makeEightPageChapter(),
    });

    expect(layout.spreads.map(s => s.slots)).toEqual([[1, 2], [3, 4], [5], [6, 7], [8, null]]);
    expect(layout.spreads.map(s => s.pages)).toEqual([[1, 2], [3, 4], [5], [6, 7], [8]]);
    expect(layout.spreads[2].isStandalone).toBe(true);
    expect(layout.spreads[0].isStandalone).toBe(false);
  });

  it('shifts pairing at the start until the next standalone spread and cleanly reverses it', () => {
    const images = makeEightPageChapter();
    const initial = buildSpreadLayout({ begin: 1, pages: 8, images });

    const shiftedMarkers = toggleSpreadShiftForPage(initial, [], 1);
    expect(shiftedMarkers).toEqual([1]);

    const shifted = buildSpreadLayout({
      begin: 1,
      pages: 8,
      images,
      blankBefore: shiftedMarkers,
    });
    expect(shifted.spreads.map(s => s.slots)).toEqual([
      [null, 1],
      [2, 3],
      [4, null],
      [5],
      [6, 7],
      [8, null],
    ]);
    expect(shifted.spreads[0].hasLeadingBlank).toBe(true);
    expect(shifted.spreads[0].pages).toEqual([1]);
    expect(shifted.spreads[2].hasLeadingBlank).toBe(false);
    expect(shifted.spreads[2].pages).toEqual([4]);

    // Undoing from [blank, 1] restores original pairing
    const undoneMarkers = toggleSpreadShiftForPage(shifted, shiftedMarkers, 1);
    expect(undoneMarkers).toEqual([]);
    const restored = buildSpreadLayout({
      begin: 1,
      pages: 8,
      images,
      blankBefore: undoneMarkers,
    });
    expect(restored.spreads.map(s => s.slots)).toEqual(initial.spreads.map(s => s.slots));
  });

  it('steps symmetrically forward and backward through spreads without repeating a row', () => {
    const layout = buildSpreadLayout({
      begin: 1,
      pages: 8,
      images: makeEightPageChapter(),
    });

    const forward: number[] = [1];
    let cur = 1;
    while (true) {
      const next = getSpreadStepTarget(layout, cur, 1);
      if (next === null) break;
      forward.push(next);
      cur = next;
    }
    expect(forward).toEqual([1, 3, 5, 6, 8]);

    const backward: number[] = [cur];
    while (true) {
      const prev = getSpreadStepTarget(layout, cur, -1);
      if (prev === null) break;
      backward.push(prev);
      cur = prev;
    }
    expect(backward).toEqual([8, 6, 5, 3, 1]);
  });

  it('steps cleanly from the second page of a pair and enforces spread boundaries', () => {
    const layout = buildSpreadLayout({
      begin: 1,
      pages: 8,
      images: makeEightPageChapter(),
    });

    // Jumping to 7 reveals [6, 7]; next turn shows 8, previous turn shows 5 (never repeats 6)
    expect(findSpreadForPage(layout, 7)?.pages).toEqual([6, 7]);
    expect(getSpreadStepTarget(layout, 7, 1)).toBe(8);
    expect(getSpreadStepTarget(layout, 7, -1)).toBe(5);

    // At the first spread [1, 2], even when currentPage is 2, stepping backward is unavailable
    expect(canStepSpread(layout, 1, -1)).toBe(false);
    expect(canStepSpread(layout, 2, -1)).toBe(false);
    expect(canStepSpread(layout, 2, 1)).toBe(true);

    // On a 7-page chapter ending with [6, 7], next is unavailable even when currentPage is 6
    const sevenPageLayout = buildSpreadLayout({
      begin: 1,
      pages: 7,
      images: makeEightPageChapter(),
    });
    expect(canStepSpread(sevenPageLayout, 6, 1)).toBe(false);
    expect(canStepSpread(sevenPageLayout, 7, 1)).toBe(false);
  });

  it('keeps manual per-page doublePage overrides above automatic dimension detection', () => {
    const landscapeAuto: SpreadPageInfo = { naturalWidth: 1800, naturalHeight: 1400 };
    const landscapeForcedSingle: SpreadPageInfo = {
      naturalWidth: 1800,
      naturalHeight: 1400,
      doublePage: false,
    };
    const portraitForcedWide: SpreadPageInfo = {
      naturalWidth: 900,
      naturalHeight: 1400,
      doublePage: true,
    };

    expect(isAutoWidePage(landscapeAuto)).toBe(true);
    expect(isWidePage(landscapeAuto)).toBe(true);
    expect(isWidePage(landscapeForcedSingle)).toBe(false);
    expect(isWidePage(portraitForcedWide)).toBe(true);

    const images = makeEightPageChapter();
    images[5] = landscapeForcedSingle;
    images[2] = portraitForcedWide;

    const layout = buildSpreadLayout({ begin: 1, pages: 8, images });
    expect(layout.spreads.map(s => s.slots)).toEqual([[1, null], [2], [3, 4], [5, 6], [7, 8]]);
  });

  it('reclassifies page 5 cleanly when its landscape dimensions arrive late', () => {
    const images = makeEightPageChapter();
    // Before page 5 finishes decoding, its dimensions are unknown
    images[5] = {};
    const before = buildSpreadLayout({ begin: 1, pages: 8, images });
    expect(before.spreads.map(s => s.slots)).toEqual([
      [1, 2],
      [3, 4],
      [5, 6],
      [7, 8],
    ]);

    // Late dimensions arrive for page 5
    images[5] = { naturalWidth: 1800, naturalHeight: 1400 };
    const after = buildSpreadLayout({ begin: 1, pages: 8, images });
    expect(after.spreads.map(s => s.slots)).toEqual([[1, 2], [3, 4], [5], [6, 7], [8, null]]);
    expect(after.signature).not.toBe(before.signature);
  });

  it('handles standalone no-op shift, single-page chapters, and chapters starting after page 1', () => {
    const images = makeEightPageChapter();
    const layout = buildSpreadLayout({ begin: 1, pages: 8, images });

    // Shifting on standalone spread [5] is a no-op
    expect(toggleSpreadShiftForPage(layout, [], 5)).toEqual([]);

    // Single-page chapter
    const single = buildSpreadLayout({
      begin: 1,
      pages: 1,
      images: { 1: { naturalWidth: 800, naturalHeight: 1200 } },
    });
    expect(single.spreads.map(s => s.slots)).toEqual([[1, null]]);
    expect(canStepSpread(single, 1, -1)).toBe(false);
    expect(canStepSpread(single, 1, 1)).toBe(false);

    // Chapter starting at page 3
    const partial = buildSpreadLayout({ begin: 3, pages: 8, images });
    expect(partial.spreads.map(s => s.slots)).toEqual([[3, 4], [5], [6, 7], [8, null]]);
    expect(getSpreadStepTarget(partial, 3, -1)).toBeNull();
    expect(getSpreadStepTarget(partial, 3, 1)).toBe(5);
  });

  it('formats spread labels and progress metrics for paired, standalone, and shifted spreads', () => {
    const images = makeEightPageChapter();
    const layout = buildSpreadLayout({ begin: 1, pages: 8, images });

    expect(layout.spreads.map(formatSpreadLabel)).toEqual(['1-2', '3-4', '5', '6-7', '8']);

    // Paired spread [6, 7] referenced via either page 6 or 7
    const spread67 = getSpreadProgressMetrics(layout, 1, 8, 7);
    expect(spread67).toEqual({
      label: '6-7',
      anchorPage: 6,
      startIndex: 5,
      endIndex: 6,
      spanPages: 2,
      fillPercent: 87.5,
      widthPercent: 25,
      centerPercent: 75,
    });

    // Standalone wide page [5]
    const spread5 = getSpreadProgressMetrics(layout, 1, 8, 5);
    expect(spread5).toEqual({
      label: '5',
      anchorPage: 5,
      startIndex: 4,
      endIndex: 4,
      spanPages: 1,
      fillPercent: 62.5,
      widthPercent: 12.5,
      centerPercent: 56.25,
    });

    // Shifted chapter: [blank, 1], [2, 3], [4, blank], [5], [6, 7], [8]
    const shifted = buildSpreadLayout({ begin: 1, pages: 8, images, blankBefore: [1] });
    expect(shifted.spreads.map(formatSpreadLabel)).toEqual(['1', '2-3', '4', '5', '6-7', '8']);
    expect(getSpreadProgressMetrics(shifted, 1, 8, 1)?.label).toBe('1');
    expect(getSpreadProgressMetrics(shifted, 1, 8, 2)?.label).toBe('2-3');

    // Larger chapter pair like 17-18
    const thirty = buildSpreadLayout({ begin: 1, pages: 30 });
    expect(getSpreadProgressMetrics(thirty, 1, 30, 17)?.label).toBe('17-18');
    expect(getSpreadProgressMetrics(thirty, 1, 30, 18)?.label).toBe('17-18');
  });
});
