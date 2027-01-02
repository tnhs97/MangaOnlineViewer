import { describe, expect, it } from 'vitest';
import { buildGalleryItems, findGalleryItemIndexForPage } from './gallery.ts';
import { buildSpreadLayout } from './spreads.ts';

describe('gallery', () => {
  it('builds RTL visual slots in Manga mode with unshifted pairs and standalone wide pages', () => {
    const spreadLayout = buildSpreadLayout({
      begin: 1,
      pages: 8,
      images: {
        5: { naturalWidth: 1800, naturalHeight: 1400 },
      },
    });

    const items = buildGalleryItems({
      begin: 1,
      pages: 8,
      viewMode: 'Manga',
      spreadLayout,
    });

    expect(items.map(item => item.label)).toEqual(['1-2', '3-4', '5', '6-7', '8']);
    expect(items[0]).toMatchObject({
      anchorPage: 1,
      pages: [1, 2],
      isSpread: true,
      isStandalone: false,
      hasBlank: false,
      visualSlots: [2, 1],
    });
    expect(items[2]).toMatchObject({
      anchorPage: 5,
      pages: [5],
      isSpread: true,
      isStandalone: true,
      hasBlank: false,
      visualSlots: [5],
    });
    expect(items[4]).toMatchObject({
      anchorPage: 8,
      pages: [8],
      isSpread: true,
      isStandalone: false,
      hasBlank: true,
      visualSlots: [null, 8],
    });
  });

  it('preserves virtual blank shift slots in Manga RTL visual order', () => {
    const spreadLayout = buildSpreadLayout({
      begin: 1,
      pages: 6,
      images: {
        5: { naturalWidth: 1800, naturalHeight: 1400 },
      },
      blankBefore: [1],
    });

    const items = buildGalleryItems({
      begin: 1,
      pages: 6,
      viewMode: 'Manga',
      spreadLayout,
    });

    expect(items.map(item => item.label)).toEqual(['1', '2-3', '4', '5', '6']);
    // Reading order [null, 1] -> RTL screen order [1, null] (page 1 left, blank right)
    expect(items[0].visualSlots).toEqual([1, null]);
    expect(items[0].hasBlank).toBe(true);
    // Reading order [2, 3] -> RTL screen order [3, 2]
    expect(items[1].visualSlots).toEqual([3, 2]);
    // Reading order [4, null] -> RTL screen order [null, 4] (blank left, page 4 right)
    expect(items[2].visualSlots).toEqual([null, 4]);
    expect(items[2].hasBlank).toBe(true);
  });

  it('builds LTR visual slots in Book mode', () => {
    const spreadLayout = buildSpreadLayout({
      begin: 1,
      pages: 5,
      blankBefore: [1],
    });

    const items = buildGalleryItems({
      begin: 1,
      pages: 5,
      viewMode: 'Book',
      spreadLayout,
    });

    expect(items.map(item => item.label)).toEqual(['1', '2-3', '4-5']);
    expect(items[0].visualSlots).toEqual([null, 1]);
    expect(items[1].visualSlots).toEqual([2, 3]);
    expect(items[2].visualSlots).toEqual([4, 5]);
  });

  it('builds single-page items in WebComic mode and handles begin > 1', () => {
    const items = buildGalleryItems({
      begin: 3,
      pages: 5,
      viewMode: 'WebComic',
    });

    expect(items).toEqual([
      {
        id: 'page-3',
        anchorPage: 3,
        pages: [3],
        label: '3',
        isSpread: false,
        isStandalone: false,
        hasBlank: false,
        visualSlots: [3],
      },
      {
        id: 'page-4',
        anchorPage: 4,
        pages: [4],
        label: '4',
        isSpread: false,
        isStandalone: false,
        hasBlank: false,
        visualSlots: [4],
      },
      {
        id: 'page-5',
        anchorPage: 5,
        pages: [5],
        label: '5',
        isSpread: false,
        isStandalone: false,
        hasBlank: false,
        visualSlots: [5],
      },
    ]);
  });

  it('handles single-page chapters and maps currentPage with boundary clamping', () => {
    const spreadLayout = buildSpreadLayout({ begin: 1, pages: 1 });
    const single = buildGalleryItems({ begin: 1, pages: 1, viewMode: 'Manga', spreadLayout });
    expect(single).toHaveLength(1);
    expect(single[0].label).toBe('1');
    expect(findGalleryItemIndexForPage(single, 1)).toBe(0);
    expect(findGalleryItemIndexForPage(single, 0)).toBe(0);
    expect(findGalleryItemIndexForPage(single, 9)).toBe(0);
    expect(findGalleryItemIndexForPage([], 1)).toBe(-1);

    const multiLayout = buildSpreadLayout({ begin: 4, pages: 7 });
    const multi = buildGalleryItems({
      begin: 4,
      pages: 7,
      viewMode: 'Book',
      spreadLayout: multiLayout,
    });
    expect(findGalleryItemIndexForPage(multi, 2)).toBe(0);
    expect(findGalleryItemIndexForPage(multi, 5)).toBe(0);
    expect(findGalleryItemIndexForPage(multi, 7)).toBe(1);
    expect(findGalleryItemIndexForPage(multi, 20)).toBe(1);
  });
});
