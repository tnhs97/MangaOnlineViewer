/**
 * Owns memoized `getCurrentSpreadLayout()`, `getNavigationStepState()`, `goToPage()`, `stepPage()`,
 * `toggleShiftPairing()`, `scrollToPageElement()`, and `restoreStartPage()`. Handles Fluid scrolling,
 * spread row alignment with post-paint `content-visibility` realignment, and input-cancelled start restore.
 */
import {
  appState,
  getAppStateValue,
  getPageRef,
  getSettingsValue,
  setAppStateValue,
} from '../../core/settings.ts';
import {
  buildSpreadLayout,
  findSpreadForPage,
  getSpreadStepTarget,
  isSpreadViewMode,
  type Spread,
  type SpreadLayout,
  toggleSpreadShiftForPage,
} from '../../core/spreads.ts';
import type { IManga, Page } from '../../types/index.ts';
import { resetPointerZoom } from './pointerZoom.ts';

let cachedSpreadLayout: {
  manga: IManga | undefined;
  images: Record<number, Page> | undefined;
  shiftPages: number[];
  layout: SpreadLayout | null;
} = {
  manga: undefined,
  images: undefined,
  shiftPages: [],
  layout: null,
};

/**
 * Returns the memoized shared spread layout for the active chapter.
 */
export function getCurrentSpreadLayout(): SpreadLayout | null {
  const manga = getAppStateValue('manga');
  const images = getAppStateValue('images');
  const shiftPages = getAppStateValue('spreadShiftPages');
  if (
    cachedSpreadLayout.manga === manga &&
    cachedSpreadLayout.images === images &&
    cachedSpreadLayout.shiftPages === shiftPages
  ) {
    return cachedSpreadLayout.layout;
  }
  const layout = manga
    ? buildSpreadLayout({
        begin: manga.begin ?? 1,
        pages: manga.pages,
        images,
        blankBefore: shiftPages,
      })
    : null;
  cachedSpreadLayout = { manga, images, shiftPages, layout };
  return layout;
}

export type NavigationStepState = {
  canPrev: boolean;
  canNext: boolean;
  prevTarget: number | null;
  nextTarget: number | null;
  currentSpread: Spread | null;
  layout: SpreadLayout | null;
};

/**
 * Resolves previous/next targets and button availability using the shared spread list
 * in Book/Manga modes or single-page stepping in all other modes.
 */
export function getNavigationStepState(page?: number): NavigationStepState {
  const manga = getAppStateValue('manga');
  if (!manga) {
    return {
      canPrev: false,
      canNext: false,
      prevTarget: null,
      nextTarget: null,
      currentSpread: null,
      layout: null,
    };
  }
  const first = Math.max(1, manga.begin ?? 1);
  const last = Math.max(first, manga.pages);
  const rawCurrent = page ?? getAppStateValue('currentPage');
  const current = Math.max(first, Math.min(last, rawCurrent > 0 ? rawCurrent : first));

  if (isSpreadViewMode(getSettingsValue('viewMode'))) {
    const layout = getCurrentSpreadLayout();
    if (!layout || layout.spreads.length === 0) {
      return {
        canPrev: false,
        canNext: false,
        prevTarget: null,
        nextTarget: null,
        currentSpread: null,
        layout,
      };
    }
    const prevTarget = getSpreadStepTarget(layout, current, -1);
    const nextTarget = getSpreadStepTarget(layout, current, 1);
    return {
      canPrev: prevTarget !== null,
      canNext: nextTarget !== null,
      prevTarget,
      nextTarget,
      currentSpread: findSpreadForPage(layout, current),
      layout,
    };
  }

  const prevTarget = current > first ? current - 1 : null;
  const nextTarget = current < last ? current + 1 : null;
  return {
    canPrev: prevTarget !== null,
    canNext: nextTarget !== null,
    prevTarget,
    nextTarget,
    currentSpread: null,
    layout: null,
  };
}

let pendingLayoutAnchorPage: number | undefined;

export function setPendingLayoutAnchorPage(page: number) {
  pendingLayoutAnchorPage = page;
}

export function consumePendingLayoutAnchorPage(): number | undefined {
  const page = pendingLayoutAnchorPage;
  pendingLayoutAnchorPage = undefined;
  return page;
}

/**
 * Inserts or removes a virtual blank before the current spread's pair in Book/Manga modes,
 * preserving the visible source page.
 */
export function toggleShiftPairing(targetPage?: number): boolean {
  if (!isSpreadViewMode(getSettingsValue('viewMode'))) return false;
  const manga = getAppStateValue('manga');
  const layout = getCurrentSpreadLayout();
  if (!manga || !layout || layout.spreads.length === 0) return false;

  const first = Math.max(1, manga.begin ?? 1);
  const last = Math.max(first, manga.pages);
  const rawPage = targetPage ?? getAppStateValue('currentPage');
  const anchorPage = Math.max(first, Math.min(last, rawPage > 0 ? rawPage : first));

  const currentShiftPages = getAppStateValue('spreadShiftPages');
  const nextShiftPages = toggleSpreadShiftForPage(layout, currentShiftPages, anchorPage);
  if (
    nextShiftPages.length === currentShiftPages.length &&
    nextShiftPages.every((value, idx) => value === currentShiftPages[idx])
  ) {
    return false;
  }

  resetPointerZoom({ animate: false });
  setPendingLayoutAnchorPage(anchorPage);
  setAppStateValue('spreadShiftPages', nextShiftPages);
  return true;
}

function getLiveChapterContainer(): HTMLElement | null {
  const refEl = getAppStateValue('chapter').value;
  if (refEl?.isConnected) return refEl;
  return (
    document
      .querySelector('manga-online-viewer')
      ?.shadowRoot?.querySelector<HTMLElement>('#Chapter') ?? null
  );
}

/**
 * Scrolls the view to a specific element.
 * The scrolling behavior adapts based on the current view mode:
 * - In 'Fluid' modes, it scrolls the internal `#Chapter` container.
 * - In 'Book' / 'Manga' modes, it aligns vertically to the spread row while keeping horizontal offset at 0
 *   so jumping to the second page of a pair reveals the complete pair.
 * - In other modes, it scrolls the main window.
 * @param {HTMLElement | undefined | null} ele - The element to scroll into view.
 */
function scrollToElement(ele: HTMLElement | undefined | null) {
  if (!ele) return;
  const viewMode = getSettingsValue('viewMode');
  if (viewMode.startsWith('Fluid')) {
    const container = getLiveChapterContainer();
    if (container) {
      const rect = ele.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      container.scrollBy({
        left: rect.left - containerRect.left,
        top: rect.top - containerRect.top,
        behavior: 'instant',
      });
    }
  } else if (isSpreadViewMode(viewMode)) {
    const rowEl = ele.closest<HTMLElement>('.MangaPage') ?? ele;
    const rect = rowEl.getBoundingClientRect();
    window.scrollTo({
      top: Math.max(0, rect.top + window.scrollY),
      left: 0,
      behavior: 'instant',
    });
  } else {
    const rect = ele.getBoundingClientRect();
    window.scrollTo({
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
      behavior: 'instant',
    });
  }
}

let clearScrollTimer: ReturnType<typeof setTimeout> | undefined;

export function getLivePageElement(page: number): HTMLElement | null {
  const spreadMode = isSpreadViewMode(getSettingsValue('viewMode'));
  const refEle = getAppStateValue('images')?.[page]?.ref?.value ?? getPageRef(page).value;
  if (refEle?.isConnected) {
    if (spreadMode) {
      const container = refEle.closest<HTMLElement>('.MangaPage');
      if (container?.isConnected) return container;
    }
    // If the <img> has a src assigned but hasn't decoded yet, its own height may temporarily be 0;
    // fall back to its .MangaPage container so vertical/horizontal scroll coordinates stay valid.
    if (refEle.getBoundingClientRect().height > 0) return refEle;
    const container = refEle.closest<HTMLElement>('.MangaPage');
    if (container?.isConnected) return container;
    return refEle;
  }
  const shadow = document.querySelector('manga-online-viewer')?.shadowRoot;
  if (spreadMode) {
    const container = shadow?.querySelector<HTMLElement>(`#Page${page}`) ?? null;
    if (container?.isConnected) return container;
  }
  const img = shadow?.querySelector<HTMLElement>(`#PageImg${page}`) ?? null;
  if (img?.isConnected && img.getBoundingClientRect().height > 0) return img;
  return shadow?.querySelector<HTMLElement>(`#Page${page}`) ?? img;
}

export function scrollToPageElement(page: number, attempts = 12) {
  resetPointerZoom({ animate: false });
  if (page <= 0) {
    window.scrollTo(0, 0);
  } else {
    const ele = getLivePageElement(page);
    if (ele && ele.getBoundingClientRect().height > 0) {
      scrollToElement(ele);
      // Re-align after paint if content-visibility:auto unlocks and resizes offscreen spreads above the target
      if (isSpreadViewMode(getSettingsValue('viewMode'))) {
        const realignIfDrifted = (remainingFrames: number) => {
          requestAnimationFrame(() => {
            if (getAppStateValue('scrollToPage') !== page) return;
            const liveEle = getLivePageElement(page);
            if (liveEle && Math.abs(liveEle.getBoundingClientRect().top) > 2) {
              scrollToElement(liveEle);
            }
            if (remainingFrames > 1) {
              realignIfDrifted(remainingFrames - 1);
            }
          });
        };
        realignIfDrifted(3);
      }
    } else if (attempts > 0) {
      requestAnimationFrame(() => scrollToPageElement(page, attempts - 1));
      return;
    } else if (ele) {
      scrollToElement(ele);
    }
  }
  clearTimeout(clearScrollTimer);
  clearScrollTimer = setTimeout(() => setAppStateValue('scrollToPage', undefined), 250);
}

/**
 * Restores the initial scroll position for a URL-fragment/startPage load (e.g., `#9`),
 * guarding against browser native scroll restoration or late host-page `load` resets
 * while immediately yielding if the user manually scrolls or interacts.
 */
export function restoreStartPage(page: number) {
  if (page <= 1) return;

  try {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  } catch {
    // Ignore restricted history contexts
  }

  let userInteracted = false;
  const interactionEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
  const markInteracted = () => {
    userInteracted = true;
    cleanupListeners();
  };
  const cleanupListeners = () => {
    for (const evt of interactionEvents) {
      window.removeEventListener(evt, markInteracted);
    }
  };
  for (const evt of interactionEvents) {
    window.addEventListener(evt, markInteracted, { passive: true, once: true });
  }

  const ensureAligned = () => {
    if (userInteracted) return;
    const ele = getLivePageElement(page);
    if (!ele) {
      scrollToPageElement(page);
      return;
    }
    const viewMode = getSettingsValue('viewMode');
    const isHorizontal = viewMode.startsWith('Fluid');
    const rect = ele.getBoundingClientRect();
    const isOffTarget = isHorizontal
      ? rect.right <= 0 || rect.left >= window.innerWidth
      : Math.abs(rect.top) > window.innerHeight * 0.5;
    if (isOffTarget) {
      setAppStateValue('scrollToPage', page);
      scrollToPageElement(page);
    }
  };

  scrollToPageElement(page);

  if (document.readyState !== 'complete') {
    window.addEventListener(
      'load',
      () => {
        requestAnimationFrame(ensureAligned);
      },
      { once: true },
    );
  }

  // Re-verify once after initial layout & any browser scroll restoration settle
  setTimeout(() => {
    ensureAligned();
    cleanupListeners();
  }, 350);
}

/**
 * Listens for changes to the `scrollToPage` app state value.
 * When `scrollToPage` is set (and not undefined initially), it scrolls to the specified page.
 */
appState.listen((value, _oldValue, changedKey) => {
  if (changedKey === 'scrollToPage' && value.scrollToPage !== undefined) {
    scrollToPageElement(value.scrollToPage);
  }
});

/**
 * Navigates directly to a specific page number, clamped to the loaded chapter range.
 * Updates `currentPage` so unloaded pages around the target are queued immediately.
 * @param {number} target - The 1-based page number to jump to.
 */
export function goToPage(target: number) {
  const manga = getAppStateValue('manga');
  if (!manga || !Number.isFinite(target)) return;
  resetPointerZoom({ animate: false });
  const begin = Math.max(1, manga.begin ?? 1);
  const page = Math.max(begin, Math.min(manga.pages, Math.trunc(target)));
  setAppStateValue('currentPage', page);
  setAppStateValue('scrollToPage', page);
}

/**
 * Steps backward (`-1`) or forward (`1`) by one visible spread in Book/Manga modes
 * or by one page in other modes.
 */
export function stepPage(direction: 1 | -1): boolean {
  const { prevTarget, nextTarget } = getNavigationStepState();
  const target = direction === 1 ? nextTarget : prevTarget;
  if (target === null) return false;
  goToPage(target);
  return true;
}
