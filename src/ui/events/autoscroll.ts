/**
 * @file This module contains the logic for the auto-scrolling feature.
 * It provides functions to start, stop, and intelligently pause/resume scrolling
 * based on user interaction (e.g., manual scrolling via the mouse wheel).
 */

import _ from 'lodash';
import { getAppStateValue, getSettingsValue, setAppStateValue } from '../../core/settings.ts';
import { logScript } from '../../utils/tampermonkey.ts';

/**
 * The core scrolling animation loop.
 * It checks the current view mode to determine the scroll direction (vertical or horizontal)
 * and scrolls the appropriate container by the amount specified in the settings.
 * The loop continues via `requestAnimationFrame` as long as `scrollActive` is true.
 * @internal
 */
function scroll() {
  if (!getAppStateValue('autoScroll')) return;

  const viewMode = getSettingsValue('viewMode');
  const scrollStep = getSettingsValue('scrollHeight');
  const chapterElement = getAppStateValue('chapter').value;

  if (viewMode.startsWith('Fluid')) {
    if (!chapterElement) return;
    const isRTL = viewMode === 'FluidRTL';
    const scrollDirection = isRTL ? -1 : 1;
    // Read layout geometry before mutating scroll position to avoid read-after-write layout thrash
    const atEnd = isRTL
      ? Math.abs(chapterElement.scrollLeft) + chapterElement.clientWidth >=
        chapterElement.scrollWidth - 2
      : chapterElement.scrollLeft + chapterElement.clientWidth >= chapterElement.scrollWidth - 2;
    if (atEnd) {
      setAppStateValue('autoScroll', false);
      logScript('Finished auto scroll');
      return;
    }
    chapterElement.scrollBy({
      top: 0,
      left: scrollStep * scrollDirection,
      behavior: 'instant',
    });
  } else {
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight;
    if (atBottom) {
      setAppStateValue('autoScroll', false);
      logScript('Finished auto scroll');
      return;
    }
    window.scrollBy({
      top: scrollStep,
      left: 0,
      behavior: 'instant',
    });
  }

  if (getAppStateValue('autoScroll')) {
    requestAnimationFrame(scroll);
  }
}

/**
 * Toggles the auto-scroll feature on or off.
 * It updates the UI state of the control button and starts or stops the `scroll` animation loop.
 */
export function toggleAutoScroll() {
  if (getAppStateValue('autoScroll')) {
    setAppStateValue('autoScroll', false);
    logScript('Stopped auto scroll');
  } else {
    setAppStateValue('autoScroll', true);
    requestAnimationFrame(scroll);
    logScript('Start auto scroll');
  }
}

let resume = false;
const debounceAutoScroll = _.debounce(() => {
  toggleAutoScroll();
  resume = false;
}, 500);

/**
 * Handles manual scroll events (e.g., from a mouse wheel) to intelligently pause and resume auto-scrolling.
 * If auto-scroll is active, it pauses it. It then uses a debounce function to resume scrolling after the user stops.
 */
export function manualScroll() {
  if (!resume && getAppStateValue('autoScroll')) {
    toggleAutoScroll();
    resume = true;
  }
  if (resume && !getAppStateValue('autoScroll')) {
    debounceAutoScroll();
  }
}

/**
 * Initializes the auto-scroll feature by attaching a passive throttled event listener for the `wheel` event.
 */
function autoscroll() {
  window.addEventListener('wheel', _.throttle(manualScroll, 500), { passive: true });
}

export default autoscroll;
