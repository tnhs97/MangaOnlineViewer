import {
  appState,
  getAppStateValue,
  getPageRef,
  getSettingsValue,
  setAppStateValue,
} from '../../core/settings.ts';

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
    const container = getAppStateValue('chapter').value;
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
  if (refEle?.isConnected) return refEle;
  return (
    document
      .querySelector('manga-online-viewer')
      ?.shadowRoot?.querySelector<HTMLElement>(`#PageImg${page}`) ?? null
  );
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
