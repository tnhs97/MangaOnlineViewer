import _ from 'lodash';
import {
  appState,
  getAppStateValue,
  getPageRef,
  getSettingsValue,
  setAppStateValue,
} from '../../core/settings.ts';
import type { Page } from '../../types/index.ts';

let cachedShadowRoot: ShadowRoot | null = null;

function getViewerShadowRoot(): ShadowRoot | null {
  if (cachedShadowRoot?.host.isConnected) return cachedShadowRoot;
  cachedShadowRoot = document.querySelector('manga-online-viewer')?.shadowRoot ?? null;
  return cachedShadowRoot;
}

function getPageElement(
  index: number,
  pages: Record<number, Page> | undefined,
): HTMLElement | null {
  const refImage = pages?.[index]?.ref?.value ?? getPageRef(index).value;
  if (refImage?.isConnected) return refImage;
  const fallback = getViewerShadowRoot()?.querySelector<HTMLElement>(`#PageImg${index}`) ?? null;
  return fallback?.isConnected ? fallback : null;
}

function getLeadingEdge(el: HTMLElement, isHorizontal: boolean, isRTL: boolean): number {
  const rect = el.getBoundingClientRect();
  if (isHorizontal) {
    return isRTL ? rect.right : rect.left;
  }
  return rect.top;
}

/**
 * Computes which page is currently considered "active" in the viewport.
 * Uses O(log N) binary search for monotonic layouts (WebComic, Vertical, Book, Manga, FluidLTR, FluidRTL)
 * instead of reading getBoundingClientRect() on every page, falling back to linear scan only for Gallery.
 * @internal
 * @returns {number | null} The current page number, or `null` if it cannot be determined.
 */
function computeCurrentPage(): number | null {
  const manga = getAppStateValue('manga');
  const pages = getAppStateValue('images');
  if (!manga && !pages) return null;

  const begin = manga?.begin ?? 1;
  const total = manga?.pages ?? 0;
  if (total < begin) return null;

  const viewMode = getSettingsValue('viewMode');
  const isHorizontal = viewMode === 'FluidLTR' || viewMode === 'FluidRTL';
  const isRTL = viewMode === 'FluidRTL';
  const viewportCenter = isHorizontal ? window.innerWidth / 2 : window.innerHeight / 2;

  // Monotonic layouts: O(log N) binary search (~8 layout reads for 256 pages instead of 256)
  if (viewMode !== 'Gallery') {
    if (isRTL) {
      // In FluidRTL, rect.right decreases monotonically as index increases.
      // Find the smallest index whose edge <= viewportCenter (which has the largest edge <= center).
      let lo = begin;
      let hi = total;
      let found = -1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        const el = getPageElement(mid, pages);
        if (!el) {
          lo = mid + 1;
          continue;
        }
        const edge = getLeadingEdge(el, true, true);
        if (edge <= viewportCenter) {
          found = mid;
          hi = mid - 1;
        } else {
          lo = mid + 1;
        }
      }
      return found === -1 ? begin : found;
    }

    // In WebComic, Vertical, Book, Manga, FluidLTR: edge is non-decreasing with index.
    // Find the largest index whose edge <= viewportCenter.
    let lo = begin;
    let hi = total;
    let found = -1;
    let foundEdge = -Infinity;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const el = getPageElement(mid, pages);
      if (!el) {
        hi = mid - 1;
        continue;
      }
      const edge = getLeadingEdge(el, isHorizontal, false);
      if (edge <= viewportCenter) {
        found = mid;
        foundEdge = edge;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }

    if (found === -1) return begin;

    // In Book/Manga 2-column rows, two adjacent pages share the same top edge; match the first page of the row.
    if (viewMode === 'Book' || viewMode === 'Manga') {
      while (found > begin) {
        const prevEl = getPageElement(found - 1, pages);
        if (!prevEl) break;
        if (Math.abs(getLeadingEdge(prevEl, false, false) - foundEdge) <= 0.5) {
          found -= 1;
        } else {
          break;
        }
      }
    }

    return found;
  }

  // Gallery (wrapped multi-column flex): linear scan
  let best: { index: number; edge: number } | null = null;
  for (let index = begin; index <= total; index++) {
    const image = getPageElement(index, pages);
    if (!image) continue;
    const edge = getLeadingEdge(image, false, false);
    if (edge <= viewportCenter) {
      if (!best || edge > best.edge) {
        best = { index, edge };
      }
    }
  }

  return best ? best.index : begin;
}

/**
 * Calculates the current page and updates the global application state if it has changed.
 * @internal
 */
function syncBrowserUrl(page: number) {
  const manga = getAppStateValue('manga');
  if (!manga?.getPageUrl || page < (manga.begin ?? 1) || page > manga.pages) return;
  const nextUrl = manga.getPageUrl(page);
  if (!nextUrl) return;
  try {
    const resolved = new URL(nextUrl, window.location.href);
    if (resolved.origin !== window.location.origin) return;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    const target = `${resolved.pathname}${resolved.search}${resolved.hash}`;
    if (current !== target) {
      window.history.replaceState(window.history.state, '', target);
    }
  } catch {
    // Ignore invalid URL or restricted history contexts
  }
}

const debouncedSyncBrowserUrl = _.debounce(syncBrowserUrl, 150);

appState.listen((value, _oldValue, changedKey) => {
  if (changedKey === 'currentPage' && value.currentPage > 0) {
    debouncedSyncBrowserUrl(value.currentPage);
  }
});

let rafScheduled = false;

function updateCurrentPage() {
  rafScheduled = false;
  if (getAppStateValue('scrollToPage') !== undefined) return;
  const page = computeCurrentPage();
  if (page == null) return;
  if (getAppStateValue('currentPage') !== page) {
    setAppStateValue('currentPage', page);
  }
}

/**
 * Attaches the necessary scroll and resize listeners to trigger the current page calculation.
 * @internal
 */
function attachListeners() {
  const handler = _.throttle(() => {
    if (!rafScheduled) {
      rafScheduled = true;
      requestAnimationFrame(updateCurrentPage);
    }
  }, 100);

  window.addEventListener('scroll', handler, { passive: true });
  window.addEventListener('resize', handler, { passive: true });
  getAppStateValue('chapter').value?.addEventListener('scroll', handler, {
    passive: true,
  });

  requestAnimationFrame(updateCurrentPage);
}

/**
 * Initializes the current page tracking functionality.
 * It waits until the main application has rendered and then attaches the necessary event listeners.
 */
export default function trackCurrentPage() {
  if (!getAppStateValue('chapter').value) {
    requestAnimationFrame(trackCurrentPage);
    return;
  }
  attachListeners();
}
