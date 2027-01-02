/**
 * Global reader action handlers: re-entrancy-guarded ZIP download start, `buttonGlobalHideImageControls`
 * (exits `zenMode` when needed to reveal controls), and sanitized redirect / history-back navigation.
 */
import { sanitizeUrl } from '@braintree/sanitize-url';
import generateZip from '../../core/download.ts';
import {
  getAppStateValue,
  getSettingsValue,
  setAppStateValue,
  setSettingsValue,
} from '../../core/settings.ts';
import { isStandalone, logScript } from '../../utils/tampermonkey.ts';

/**
 * Event handler to initiate the download of the chapter as a ZIP file.
 * It checks if a download is already in progress to prevent multiple downloads.
 */
export function buttonStartDownload() {
  if (getAppStateValue('download') === 'working') return;
  logScript('Downloading Chapter');
  generateZip().catch(err => logScript('Error downloading chapter', err));
}

/**
 * Event handler to toggle the visibility of the individual page controls globally.
 * If controls are hidden by Zen mode or `hidePageControls`, turns them back on immediately
 * (exiting Zen mode if needed) instead of requiring extra presses.
 */
export function buttonGlobalHideImageControls() {
  const controlsVisible = !getSettingsValue('hidePageControls') && !getAppStateValue('zenMode');
  if (controlsVisible) {
    setSettingsValue('hidePageControls', true);
  } else {
    if (getAppStateValue('zenMode')) {
      setAppStateValue('zenMode', false);
    }
    if (getSettingsValue('hidePageControls')) {
      setSettingsValue('hidePageControls', false);
    }
  }
}

/**
 * Event handler for clickable elements that should redirect the browser.
 * It handles normal clicks, as well as Ctrl+Click and middle-mouse clicks for opening in a new tab.
 * It also includes a special case for the 'series' link to navigate back in history.
 * @param {Event} event - The click event.
 */
export function buttonRedirectURL(event: Event) {
  const element = (event.currentTarget || event.target) as HTMLElement;
  const url = element.getAttribute('value') ?? element.getAttribute('href');
  if ((event as MouseEvent).button !== 1 && !(event as MouseEvent).ctrlKey) {
    if (url && url !== '#') {
      window.location.href = sanitizeUrl(url);
    } else if (element.id === 'series') {
      if (isStandalone()) {
        window.location.href = window.location.pathname;
      } else {
        window.history.back();
      }
    }
  }
}
