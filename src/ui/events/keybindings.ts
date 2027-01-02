/**
 * Clears conflicting host key/load handlers and registers throttled (100ms leading) `hotkeys-js` bindings.
 * Ignores editable targets, `keybindingsEditor`, non-gallery actions while `gallery` is open, and
 * `SHIFT_PAIRING` outside spread modes while recording shortcut usage.
 */
import { sanitizeUrl } from '@braintree/sanitize-url';
import hotkeys from 'hotkeys-js';
import _ from 'lodash';
import {
  changeAppStateValue,
  getAppStateValue,
  getSettingsValue,
  setAppStateValue,
} from '../../core/settings.ts';
import { isSpreadViewMode } from '../../core/spreads.ts';
import { recordActionUsage } from '../../core/usageLog.ts';
import type { ViewMode } from '../../types/index.ts';
import { isStandalone, logScript } from '../../utils/tampermonkey.ts';
import { toggleAutoScroll } from './autoscroll.ts';
import { buttonGlobalHideImageControls } from './globals.ts';
import { getCurrentSpreadLayout, goToPage, stepPage, toggleShiftPairing } from './navigation.ts';
import { changeAutoScrollSpeed } from './options.ts';
import { toggleGalleryOverview } from './panels.ts';
import { resetPointerZoom } from './pointerZoom.ts';
import { updateViewMode } from './viewmode.ts';
import { changeGlobalZoom, changeZoomByStep } from './zoom.ts';

/**
 * Handles the logic for scrolling the page up or down.
 * The behavior changes based on the current view and zoom modes to provide an intuitive experience.
 * @internal
 * @param {1 | -1} sign - The direction of the scroll (-1 for up, 1 for down).
 */
function scrollFluid(sign: 1 | -1) {
  resetPointerZoom({ animate: false });
  const viewMode = getSettingsValue('viewMode');
  const scrollDirection = viewMode === 'FluidRTL' ? -1 : 1;
  getAppStateValue('chapter').value?.scrollBy({
    left: 0.8 * window.innerWidth * sign * scrollDirection,
    behavior: 'smooth',
  });
}

function scrollPage(sign: 1 | -1) {
  const currentPage = getAppStateValue('currentPage');
  const target = currentPage + sign;
  if (target < 0) {
    setAppStateValue('scrollToPage', 0);
  } else if (target > (getAppStateValue('manga')?.pages ?? 1)) {
    // Do nothing if at the end
  } else {
    setAppStateValue('scrollToPage', target);
  }
}

function scrollVertical(sign: 1 | -1) {
  resetPointerZoom({ animate: false });
  window.scrollBy({
    top: 0.8 * window.innerHeight * sign,
    behavior: 'smooth',
  });
}

function isRTLReadingMode(viewMode: ViewMode): boolean {
  return viewMode === 'Manga' || viewMode === 'FluidRTL';
}

function turnHorizontal(side: 'left' | 'right') {
  const viewMode = getSettingsValue('viewMode');
  const zoomMode = getSettingsValue('zoomMode');
  const direction: 1 | -1 = isRTLReadingMode(viewMode)
    ? side === 'left'
      ? 1
      : -1
    : side === 'right'
      ? 1
      : -1;

  if (isSpreadViewMode(viewMode)) {
    stepPage(direction);
  } else if (viewMode.startsWith('Fluid')) {
    scrollFluid(direction);
  } else if (zoomMode === 'height') {
    stepPage(direction);
  } else {
    scrollVertical(direction);
  }
}

function goToBoundaryPage(edge: 'first' | 'last') {
  const manga = getAppStateValue('manga');
  if (!manga) return;
  const first = Math.max(1, manga.begin ?? 1);
  const last = Math.max(first, manga.pages);
  if (isSpreadViewMode(getSettingsValue('viewMode'))) {
    const layout = getCurrentSpreadLayout();
    const targetSpread =
      edge === 'first' ? layout?.spreads[0] : layout?.spreads[layout.spreads.length - 1];
    goToPage(targetSpread?.anchorPage ?? (edge === 'first' ? first : last));
  } else {
    goToPage(edge === 'first' ? first : last);
  }
}

function doScrolling(sign: 1 | -1) {
  const viewMode = getSettingsValue('viewMode');
  const zoomMode = getSettingsValue('zoomMode');
  logScript('Scrolling view', viewMode, 'zoom', zoomMode, 'sign', sign);
  if (isSpreadViewMode(viewMode) && zoomMode === 'height') {
    stepPage(sign);
  } else if (viewMode.startsWith('Fluid')) {
    scrollFluid(sign);
  } else if (zoomMode === 'height') {
    scrollPage(sign);
  } else {
    scrollVertical(sign);
  }
}

/**
 * Redirects the browser to a given URL.
 * If the URL is null, undefined, or '#', it navigates back in the browser history.
 */
function returnToChapterList() {
  const url = getAppStateValue('manga')?.series;
  if (url && url !== '#') {
    window.location.href = sanitizeUrl(url);
  } else {
    if (isStandalone()) {
      window.location.href = window.location.pathname;
    } else {
      window.history.back();
    }
  }
}

/**
 * A mapping of keybinding identifiers to their corresponding action functions.
 * @internal
 */
const actions: Record<string, () => void> = {
  SCROLL_UP() {
    doScrolling(-1);
  },
  SCROLL_DOWN() {
    doScrolling(1);
  },
  TURN_LEFT() {
    turnHorizontal('left');
  },
  TURN_RIGHT() {
    turnHorizontal('right');
  },
  FIRST_PAGE() {
    goToBoundaryPage('first');
  },
  LAST_PAGE() {
    goToBoundaryPage('last');
  },
  RETURN_CHAPTER_LIST() {
    returnToChapterList();
  },
  ENLARGE() {
    changeZoomByStep(1)();
  },
  REDUCE() {
    changeZoomByStep(-1)();
  },
  RESTORE() {
    changeGlobalZoom('percent', 100)();
  },
  FIT_WIDTH() {
    changeGlobalZoom('width')();
  },
  FIT_HEIGHT() {
    changeGlobalZoom('height')();
  },
  SETTINGS() {
    changeAppStateValue('panel', p => (p === 'none' ? 'settings' : 'none'));
  },
  VIEW_MODE_WEBCOMIC() {
    updateViewMode('WebComic')();
  },
  VIEW_MODE_VERTICAL() {
    updateViewMode('Vertical')();
  },
  VIEW_MODE_LEFT() {
    updateViewMode('FluidLTR')();
  },
  VIEW_MODE_RIGHT() {
    updateViewMode('FluidRTL')();
  },
  VIEW_MODE_GALLERY() {
    toggleGalleryOverview();
  },
  SCROLL_START() {
    toggleAutoScroll();
  },
  INCREASE_SPEED() {
    changeAutoScrollSpeed(1);
  },
  DECREASE_SPEED() {
    changeAutoScrollSpeed(-1);
  },
  TOGGLE_CONTROLS() {
    buttonGlobalHideImageControls();
  },
  TOGGLE_SIDEBAR() {
    if (getAppStateValue('panel') === 'none') {
      window.dispatchEvent(new CustomEvent('mov-toggle-sidebar'));
    }
  },
  GO_TO_PAGE() {
    window.dispatchEvent(new CustomEvent('mov-focus-goto-page'));
  },
  SHIFT_PAIRING() {
    toggleShiftPairing();
  },
};

function isEditableEventTarget(event: KeyboardEvent): boolean {
  return event.composedPath().some(el => {
    if (!(el instanceof HTMLElement)) return false;
    if (el.isContentEditable) return true;
    return ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName);
  });
}

function formatEventKey(event: KeyboardEvent): string {
  const mods: string[] = [];
  if (event.ctrlKey) mods.push('Ctrl');
  if (event.altKey) mods.push('Alt');
  if (event.shiftKey && event.key.length > 1) mods.push('Shift');
  if (event.metaKey) mods.push('Meta');
  const base =
    event.key === ' ' ? 'Space' : event.key.length === 1 ? event.key.toLowerCase() : event.key;
  return mods.length > 0 ? `${mods.join('+')}+${base}` : base;
}

/**
 * Initializes the keybinding system.
 * It first unbinds all existing hotkeys to prevent conflicts, then re-binds them
 * based on the current user settings. Each keybinding is throttled to prevent rapid firing.
 */
function keybindings() {
  document.onkeydown = null;
  document.onkeyup = null;
  window.onkeydown = null;
  window.onkeyup = null;
  window.onload = null;
  document.body.onload = null;
  hotkeys.unbind();
  _.keys(getSettingsValue('keybinds')).forEach(key => {
    const keys = getSettingsValue('keybinds')[key]?.join(',') ?? '';
    if (!keys || !actions[key]) return;
    const runAction = _.throttle(
      (pressedKey: string) => {
        recordActionUsage(key, 'keyboard', pressedKey);
        actions[key]();
      },
      100,
      { leading: true, trailing: false },
    );
    hotkeys(keys, event => {
      if (getAppStateValue('panel') === 'keybindingsEditor') return;
      if (isEditableEventTarget(event)) return;
      if (getAppStateValue('panel') === 'gallery' && key !== 'VIEW_MODE_GALLERY') return;
      if (key === 'SHIFT_PAIRING' && !isSpreadViewMode(getSettingsValue('viewMode'))) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      event.stopPropagation();
      runAction(formatEventKey(event));
    });
  });
}

export default keybindings;
