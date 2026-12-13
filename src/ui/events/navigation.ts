import {
  appState,
  getAppStateValue,
  getPageRef,
  getSettingsValue,
  setAppStateValue,
} from '../../core/settings.ts';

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

function getLivePageElement(page: number): HTMLElement | null {
  const refEle = getAppStateValue('images')?.[page]?.ref?.value ?? getPageRef(page).value;
  if (refEle?.isConnected) {
    // If the <img> has a src assigned but hasn't decoded yet, its own height may temporarily be 0;
    // fall back to its .MangaPage container so vertical/horizontal scroll coordinates stay valid.
    if (refEle.getBoundingClientRect().height > 0) return refEle;
    const container = refEle.closest<HTMLElement>('.MangaPage');
    if (container?.isConnected) return container;
    return refEle;
  }
  const shadow = document.querySelector('manga-online-viewer')?.shadowRoot;
  const img = shadow?.querySelector<HTMLElement>(`#PageImg${page}`) ?? null;
  if (img?.isConnected && img.getBoundingClientRect().height > 0) return img;
  return shadow?.querySelector<HTMLElement>(`#Page${page}`) ?? img;
}

export function scrollToPageElement(page: number, attempts = 12) {
  if (page <= 0) {
    window.scrollTo(0, 0);
  } else {
    const ele = getLivePageElement(page);
    if (ele && ele.getBoundingClientRect().height > 0) {
      scrollToElement(ele);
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
  const begin = manga.begin ?? 1;
  const page = Math.max(begin, Math.min(manga.pages, Math.trunc(target)));
  setAppStateValue('currentPage', page);
  setAppStateValue('scrollToPage', page);
}
