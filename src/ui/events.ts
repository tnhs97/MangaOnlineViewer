/**
 * One-time global reader event bootstrap (`eventsInitialized` guard after `waitForManga()`) wiring
 * keybindings, pointer-zoom listeners, 200ms debounced resize zoom recalculation, autoscroll, and
 * current-page tracking.
 */
import _ from 'lodash';
import { getEffectiveDevice, setAppStateValue, waitForManga } from '../core/settings.ts';
import autoscroll from './events/autoscroll.ts';
import trackCurrentPage from './events/currentpage.ts';
import keybindings from './events/keybindings.ts';
import { attachPointerZoomListeners } from './events/pointerZoom.ts';
import { applyZoom } from './events/zoom.ts';

/**
 * Event handler for window resize and orientation change events.
 * It recalculates the zoom to ensure the content fits the new window dimensions.
 */
export const updateOnResize = _.debounce(() => {
  setAppStateValue('device', getEffectiveDevice());
  applyZoom();
}, 200);

let eventsInitialized = false;

/**
 * Initializes all global event listeners for the application.
 * This function sets up keyboard shortcuts,
 * auto-scrolling, current page tracking, and responsive device detection on resize.
 */
async function events() {
  await waitForManga();
  // Guard against duplicate global listeners when cleanUpElement clones <manga-online-viewer>
  if (eventsInitialized) return;
  eventsInitialized = true;
  keybindings();
  attachPointerZoomListeners();
  window.addEventListener('resize', updateOnResize, { passive: true });
  window.addEventListener('orientationchange', updateOnResize, { passive: true });
  autoscroll();
  trackCurrentPage();
}

export default events;
