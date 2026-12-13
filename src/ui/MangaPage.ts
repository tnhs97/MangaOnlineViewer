import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { guard } from 'lit/directives/guard.js';
import { ref } from 'lit/directives/ref.js';
import { repeat } from 'lit/directives/repeat.js';
import { type StyleInfo, styleMap } from 'lit-html/directives/style-map.js';
import {
  changeImage,
  getAppStateValue,
  getLocaleString,
  getPageRef,
  getSettingsValue,
  isBookmarked,
} from '../core/settings.ts';
import type { Page } from '../types/index.ts';
import sequence from '../utils/sequence.ts';
import { buttonBookmark } from './events/bookmarks.ts';
import {
  buttonHidePage,
  buttonReloadPage,
  imageLoadError,
  imageLoaded,
} from './events/individual.ts';
import {
  buttonRestoreZoom,
  buttonZoomHeight,
  buttonZoomIn,
  buttonZoomOut,
  buttonZoomWidth,
} from './events/size.ts';
import {
  IconArrowAutofitHeight,
  IconArrowAutofitWidth,
  IconBookmark,
  IconBookmarkOff,
  IconEye,
  IconEyeOff,
  IconRefresh,
  IconSpacingHorizontal,
  IconZoomCancel,
  IconZoomIn,
  IconZoomOut,
} from './icons/index.ts';

function toggleDoublePage(event: Event) {
  const index = parseInt((event.currentTarget as HTMLButtonElement).value, 10);
  changeImage(index, image => ({ doublePage: !image.doublePage }));
}

/**
 * Calculates the inline styles for a manga page's image based on pre-read view settings.
 */
function getImageStyle(
  image: Page | undefined,
  isBookOrManga: boolean,
  isGallery: boolean,
  isFluid: boolean,
  minZoom: number,
  viewportHeight: number,
): StyleInfo {
  return {
    width: image?.width ? `${image.width}px` : 'auto',
    height: image?.height ? `${image.height}px` : 'auto',
    'max-height': isFluid ? `${viewportHeight}px` : undefined,
    'min-width': !isBookOrManga && !isGallery ? `${minZoom}vw` : undefined,
  };
}

/**
 * Generates the complete list of manga pages as a Lit `TemplateResult`.
 * Uses `repeat()` + per-page `guard()` so updating a single page (e.g., when an image finishes loading)
 * skips re-evaluating templates, directives, and DOM patches for all unchanged pages in O(1),
 * and eliminates the previous O(N^2) double-page scan and render-time state mutations.
 *
 * @param {number} times - The total number of pages in the manga.
 * @param {number} begin - The starting page number.
 * @returns A keyed Lit directive rendering each page incrementally.
 */
const listPages = (times: number, begin: number) => {
  const images = getAppStateValue('images');
  const manga = getAppStateValue('manga');
  const viewMode = getSettingsValue('viewMode');
  const minZoom = getSettingsValue('minZoom');
  const localeId = getSettingsValue('locale');
  const bookmarked = !!isBookmarked();
  const isBookMode = viewMode === 'Book';
  const isBookOrManga = isBookMode || viewMode === 'Manga';
  const isGallery = viewMode === 'Gallery';
  const isFluid = viewMode.startsWith('Fluid');
  const viewportHeight = isFluid ? window.innerHeight : 0;

  const effectiveBegin = Math.max(1, begin);
  const startPage = Math.max(effectiveBegin, Math.min(times, manga?.startPage ?? effectiveBegin));

  // Hoist locale strings once per render instead of N * 10 lookups
  const labels = {
    bookmark: getLocaleString('BOOKMARK'),
    zoomIn: getLocaleString('ZOOM_IN'),
    zoomReset: getLocaleString('ZOOM_RESET'),
    zoomOut: getLocaleString('ZOOM_OUT'),
    zoomHeight: getLocaleString('ZOOM_HEIGHT'),
    zoomWidth: getLocaleString('ZOOM_WIDTH'),
    doublePage: getLocaleString('DOUBLE_PAGE'),
    hide: getLocaleString('HIDE'),
    reload: getLocaleString('RELOAD'),
    end: getLocaleString('END'),
  };

  // Single O(N) pass to compute Book/Manga left/right parity instead of O(N^2) backward scan
  const pageIndices = sequence(times, begin);
  let singlePageCount = 0;
  const pageMeta = pageIndices.map(index => {
    const page = images?.[index];
    const isDblPage = page?.doublePage ?? false;
    let isLeftPage = false;
    let isRightPage = false;
    if (isDblPage) {
      singlePageCount = 0;
    } else {
      isLeftPage = isBookMode ? singlePageCount % 2 === 0 : singlePageCount % 2 === 1;
      isRightPage = isBookMode ? singlePageCount % 2 === 1 : singlePageCount % 2 === 0;
      singlePageCount += 1;
    }
    return { index, page, isDblPage, isLeftPage, isRightPage };
  });

  return repeat(
    pageMeta,
    item => item.index,
    ({ index, page, isDblPage, isLeftPage, isRightPage }) => {
      // Strictly defer only below-the-fold pages so initial above-the-fold LCP is never delayed
      const isDeferred = index > startPage + 1;
      const isPriorityPage = index === startPage;

      return guard(
        [
          page,
          viewMode,
          minZoom,
          bookmarked,
          isDblPage,
          isLeftPage,
          isRightPage,
          isDeferred,
          isPriorityPage,
          viewportHeight,
          localeId,
          times,
        ],
        () => html`
          <div
            id="Page${index}"
            class="${classMap({
              MangaPage: true,
              deferred: isDeferred,
              hide: !!page?.hide,
              DoublePage: isDblPage,
              LeftPage: isLeftPage && !isDblPage,
              RightPage: isRightPage && !isDblPage,
            })}"
          >
            <div class="PageFunctions">
              <button
                class="Bookmark PageButton"
                title="${labels.bookmark}"
                @click=${buttonBookmark}
                value="${index}"
              >
                ${bookmarked ? IconBookmarkOff : IconBookmark}
              </button>
              <button
                class="ZoomIn PageButton"
                title="${labels.zoomIn}"
                @click=${buttonZoomIn}
                value="${index}"
              >
                ${IconZoomIn}
              </button>
              <button
                class="ZoomRestore PageButton"
                title="${labels.zoomReset}"
                @click=${buttonRestoreZoom}
                value="${index}"
              >
                ${IconZoomCancel}
              </button>
              <button
                class="ZoomOut PageButton"
                title="${labels.zoomOut}"
                @click=${buttonZoomOut}
                value="${index}"
              >
                ${IconZoomOut}
              </button>
              <button
                class="ZoomHeight PageButton"
                title="${labels.zoomHeight}"
                @click=${buttonZoomHeight}
                value="${index}"
              >
                ${IconArrowAutofitHeight}
              </button>
              ${
                !isBookOrManga
                  ? html`
                  <button
                    class="ZoomWidth PageButton"
                    title="${labels.zoomWidth}"
                    @click=${buttonZoomWidth}
                    value="${index}"
                  >
                    ${IconArrowAutofitWidth}
                  </button>`
                  : html`
                <button
                  class="DoublePage PageButton"
                  title="${labels.doublePage}"
                  @click=${toggleDoublePage}
                  value="${index}"
                >
                  ${IconSpacingHorizontal}
                </button>`
              }
              <button
                class="Hide PageButton"
                title="${labels.hide}"
                @click=${buttonHidePage}
                value="${index}"
              >
                ${page?.hide ? IconEye : IconEyeOff}
              </button>
              <button
                class="Reload PageButton"
                title="${labels.reload}"
                @click=${buttonReloadPage}
                value="${index}"
              >
                ${IconRefresh}
              </button>
              <span class="PageIndex">${index}</span>
            </div>
            <div class="PageContent">
              <img
                id="PageImg${index}"
                alt="Page ${index}"
                decoding="async"
                fetchpriority=${isPriorityPage ? 'high' : nothing}
                class="${classMap({
                  PageImg: true,
                  imgBroken: page?.status === 'error',
                })}"
                src=${page?.src ?? nothing}
                style="${styleMap(
                  getImageStyle(page, isBookOrManga, isGallery, isFluid, minZoom, viewportHeight),
                )}"
                @load=${imageLoaded}
                @error=${imageLoadError}
                ${ref(page?.ref ?? getPageRef(index))}
              />
            </div>
          </div>
          <div class="separator">
            [ ${index === times ? labels.end : `${index} / ${times}`} ]
          </div>
        `,
      );
    },
  );
};
export default listPages;
