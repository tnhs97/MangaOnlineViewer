/**
 * Global zoom engine (`calculatePageZoom`, `applyZoom`, `changeGlobalZoom`, `changeZoomByStep`, and
 * rAF-coalesced `changeZoom`). Flushes pending image patches before bulk dimension writes and re-aligns
 * `currentPage` in Fit Height mode.
 */
import {
  flushPendingImageChanges,
  getAppStateValue,
  getPageRef,
  getSettingsValue,
  refreshSettings,
  saveSettingsValue,
  setAppStateValue,
  setSettingsValue,
} from '../../core/settings.ts';
import type { Page, ZoomMode } from '../../types/index.ts';
import { logScript } from '../../utils/tampermonkey.ts';
import { scrollToPageElement } from './navigation.ts';
import { resetPointerZoom } from './pointerZoom.ts';

export function calculatePageZoom(
  page: Page,
  mode: ZoomMode = getSettingsValue('zoomMode'),
  value = getSettingsValue('zoomValue'),
  viewportWidth = window.innerWidth,
  viewportHeight = window.innerHeight,
) {
  if (mode === 'width') {
    // Fit width
    page.width = viewportWidth;
    page.height = undefined;
  } else if (mode === 'height') {
    // Fit height
    page.width = undefined;
    page.height = viewportHeight;
  } else if (mode === 'percent') {
    const width = page.naturalWidth ?? page.ref?.value?.naturalWidth;
    page.width = width ? width * (value / 100) : undefined;
    page.height = undefined;
  }
  return page;
}

/**
 * Applies a new zoom level to the viewer. This function updates the application's reactive state,
 * which in turn causes the images to re-render with the new zoom settings.
 * @param {ZoomMode} [mode=getSettingsValue('zoomMode')] - The zoom mode to apply ('percent', 'width', or 'height').
 * @param {number} [value=getSettingsValue('zoomValue')] - The zoom value (e.g., a percentage).
 */
export function applyZoom(
  mode: ZoomMode = getSettingsValue('zoomMode'),
  value = getSettingsValue('zoomValue'),
) {
  resetPointerZoom({ animate: false });
  logScript('Zoom', mode, value);
  flushPendingImageChanges();
  setSettingsValue('zoomMode', mode);
  setSettingsValue('zoomValue', value);
  if (mode === 'height') {
    setAppStateValue('scrollToPage', getAppStateValue('currentPage'));
  } else {
    // Revert to the user's saved preferences when leaving fluid mode
    refreshSettings('header');
  }
  const images = getAppStateValue('images');
  const manga = getAppStateValue('manga');
  const begin = manga?.begin ?? 1;
  const pages = manga?.pages ?? 1;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const newImages: Record<number, Page> = {};
  let anyChanged = !images;

  for (let i = begin; i <= pages; i++) {
    const existing = images?.[i];
    const next = calculatePageZoom(
      { ref: existing?.ref ?? getPageRef(i), ...existing },
      mode,
      value,
      viewportWidth,
      viewportHeight,
    );
    if (
      existing &&
      existing.width === next.width &&
      existing.height === next.height &&
      existing.ref === next.ref
    ) {
      newImages[i] = existing;
    } else {
      newImages[i] = next;
      anyChanged = true;
    }
  }
  if (anyChanged) {
    setAppStateValue('images', newImages);
  }
  if (mode === 'height') {
    const targetPage = getAppStateValue('currentPage');
    if (targetPage > 0) {
      requestAnimationFrame(() => scrollToPageElement(targetPage));
    }
  }
}

/**
 * Returns an event handler function that changes the global zoom settings.
 * @param {ZoomMode} mode - The zoom mode to set.
 * @param {number} [value=getSettingsValue('zoomValue')] - The zoom value to set.
 * @returns {() => void} An event handler function.
 */
export function changeGlobalZoom(mode: ZoomMode, value = getSettingsValue('zoomValue')) {
  return () => {
    applyZoom(mode, value);
  };
}

/**
 * Returns an event handler function that changes the zoom by a predefined step.
 * @param {number} [sign=1] - The direction of the zoom change (1 for zoom in, -1 for zoom out).
 * @returns {() => void} An event handler function.
 */
export function changeZoomByStep(sign = 1) {
  return () => {
    const ratio = getSettingsValue('zoomValue') + sign * getSettingsValue('zoomStep');
    if (ratio > 0 && ratio < 500) applyZoom('percent', ratio);
  };
}

/**
 * Event handler to change and persist the default zoom mode from a settings panel.
 * @param {Event} event - The change event from the input control.
 */
export function changeDefaultZoomMode(event: Event) {
  const target = (event.currentTarget as HTMLInputElement).value as ZoomMode;
  saveSettingsValue('zoomMode', target);
}

/**
 * Event handler to change and persist the default zoom value from a settings panel.
 * @param {Event} event - The change event from the range input.
 */
export function changeDefaultZoomValue(event: CustomEvent) {
  const target = event.detail.value;
  const value = typeof target === 'string' ? parseInt(target, 10) : target;
  saveSettingsValue('zoomValue', value);
  applyZoom('percent', value);
}

let pendingZoomValue: number | null = null;
let zoomRafId = 0;

/**
 * Event handler for the main zoom slider in the header to change the current zoom percentage.
 * Coalesces rapid slider drag events to one update per animation frame.
 * @param {Event} event - The input event from the range slider.
 */
export function changeZoom(event: CustomEvent) {
  const target = event.detail.value;
  pendingZoomValue = typeof target === 'string' ? parseInt(target, 10) : target;
  if (!zoomRafId) {
    zoomRafId = requestAnimationFrame(() => {
      zoomRafId = 0;
      if (pendingZoomValue !== null) {
        const value = pendingZoomValue;
        pendingZoomValue = null;
        applyZoom('percent', value);
      }
    });
  }
}
