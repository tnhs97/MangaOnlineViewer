/**
 * `#Chapter` `<main>` template wiring view-mode classes, pointer-zoom drag/wheel/double-click handlers,
 * middle-click `toggleShiftPairing` (suppressing browser autoscroll), delayed single-click Zen toggle,
 * and horizontal/spread wheel delegation.
 */
import { html } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ref } from 'lit/directives/ref.js';
import { getAppStateValue, getSettingsValue } from '../core/settings.ts';
import { isSpreadViewMode } from '../core/spreads.ts';
import { recordActionUsage } from '../core/usageLog.ts';
import type { IManga } from '../types/index.ts';
import {
  transformScrollToHorizontal,
  transformScrollToHorizontalReverse,
} from './events/common.ts';
import { toggleShiftPairing } from './events/navigation.ts';
import {
  handlePointerZoomDown,
  handlePointerZoomEnd,
  handlePointerZoomMove,
  handlePointerZoomWheel,
  isPointerZoomed,
  scheduleZenToggleClick,
  toggleDoubleClickZoom,
} from './events/pointerZoom.ts';
import { handleSpreadWheel } from './events/wheelTurn.ts';
import listPages from './MangaPage.ts';

const INTERACTIVE_SELECTOR =
  'button, a, input, select, textarea, [contenteditable="true"], .PageFunctions';

let handledMiddleDown = false;
let middleDownTargetPage: number | undefined;

function isInteractiveTarget(target: EventTarget | null): boolean {
  return target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));
}

function isArtworkTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target.closest(INTERACTIVE_SELECTOR)) return false;
  return Boolean(target.closest('.PageImg, .PageContent, .MangaPage')) || target.id === 'Chapter';
}

function getArtworkMiddleClickTarget(target: EventTarget | null): {
  eligible: boolean;
  page?: number;
} {
  if (!isSpreadViewMode(getSettingsValue('viewMode'))) return { eligible: false };
  if (getAppStateValue('panel') !== 'none' || getAppStateValue('dialog')) {
    return { eligible: false };
  }
  if (!(target instanceof Element)) return { eligible: false };
  if (target.closest(INTERACTIVE_SELECTOR)) return { eligible: false };
  const pageContainer = target.closest<HTMLElement>('.MangaPage');
  if (pageContainer) {
    const parsed = Number.parseInt(pageContainer.id.replace('Page', ''), 10);
    return { eligible: true, page: Number.isFinite(parsed) ? parsed : undefined };
  }
  if (target.id === 'Chapter') {
    return { eligible: true, page: undefined };
  }
  return { eligible: false };
}

/**
 * Renders the main reader area where manga pages are displayed.
 * This component is responsible for laying out the pages according to the selected view mode
 * and applying appropriate scrolling, pointer-centered zooming, and drag-to-pan behavior.
 *
 * @param {IManga} manga - The manga object containing the page count and starting page number.
 * @returns A Lit `TemplateResult` representing the reader's main container.
 */
const Reader = (manga: IManga, onToggleZen?: () => void) => html`
  <main
    id="Chapter"
    ${ref(getAppStateValue('chapter'))}
    class="${classMap({
      fitWidthIfOversize: getSettingsValue('fitWidthIfOversize'),
      [getSettingsValue('viewMode')]: true,
      separator: getSettingsValue('viewMode') === 'Vertical',
      'pointer-zoomed': isPointerZoomed(),
    })}"
    @pointerdown=${(e: PointerEvent) => {
      handlePointerZoomDown(e, isInteractiveTarget(e.target));
    }}
    @pointermove=${(e: PointerEvent) => {
      handlePointerZoomMove(e);
    }}
    @pointerup=${(e: PointerEvent) => {
      handlePointerZoomEnd(e);
    }}
    @pointercancel=${(e: PointerEvent) => {
      handlePointerZoomEnd(e);
    }}
    @lostpointercapture=${(e: PointerEvent) => {
      handlePointerZoomEnd(e);
    }}
    @dragstart=${(e: DragEvent) => {
      if (isPointerZoomed()) e.preventDefault();
    }}
    @mousedown=${(e: MouseEvent) => {
      if (e.button !== 1 || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) {
        handledMiddleDown = false;
        middleDownTargetPage = undefined;
        return;
      }
      const hit = getArtworkMiddleClickTarget(e.target);
      if (!hit.eligible) {
        handledMiddleDown = false;
        middleDownTargetPage = undefined;
        return;
      }
      // Prevent browser autoscroll circle on Windows Firefox/Edge when handling middle-click.
      e.preventDefault();
      handledMiddleDown = true;
      middleDownTargetPage = hit.page;
    }}
    @auxclick=${(e: MouseEvent) => {
      if (e.button !== 1 || !handledMiddleDown) return;
      const downPage = middleDownTargetPage;
      handledMiddleDown = false;
      middleDownTargetPage = undefined;
      if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
      const hit = getArtworkMiddleClickTarget(e.target);
      if (!hit.eligible) return;
      e.preventDefault();
      e.stopPropagation();
      if (toggleShiftPairing(hit.page ?? downPage)) {
        recordActionUsage('SHIFT_PAIRING', 'ui', 'middle-click');
      }
    }}
    @dblclick=${(e: MouseEvent) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey) return;
      if (getAppStateValue('panel') !== 'none' || getAppStateValue('dialog')) return;
      if (!isArtworkTarget(e.target)) return;
      e.preventDefault();
      toggleDoubleClickZoom(e.clientX, e.clientY);
    }}
    @click=${(e: MouseEvent) => {
      if (e.button !== 0 || !onToggleZen) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest(INTERACTIVE_SELECTOR)) return;
      if (target.classList.contains('PageImg') || target.id === 'Chapter') {
        scheduleZenToggleClick(e, onToggleZen);
      }
    }}
    @wheel=${(e: WheelEvent) => {
      if (handlePointerZoomWheel(e)) return;
      const viewMode = getSettingsValue('viewMode');
      if (viewMode === 'FluidLTR') transformScrollToHorizontal(e);
      else if (viewMode === 'FluidRTL') transformScrollToHorizontalReverse(e);
      else handleSpreadWheel(e);
    }}
  >
    ${listPages(manga.pages, manga.begin ?? 0)}
  </main>
`;
export default Reader;
