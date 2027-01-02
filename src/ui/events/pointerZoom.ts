/**
 * DOM controller for GPU-composited `#Chapter` pointer zoom (`translate`/`scale` via Alt+wheel or
 * double-click 2.5x), pointer-capture drag pan (4px threshold), zoomed wheel pan, and delayed single-click
 * Zen toggle cancellation. Updates `pointerZoomPercent` only when the rounded percentage changes.
 */
import { atom } from 'nanostores';
import { appState, getAppStateValue } from '../../core/settings.ts';
import { recordActionUsage } from '../../core/usageLog.ts';
import {
  computeWheelZoomScale,
  DOUBLE_CLICK_ZOOM,
  INITIAL_POINTER_ZOOM,
  type PointerZoomState,
  panPointerZoom,
  zoomAtPointer,
} from '../../utils/pointerZoom.ts';
import { normalizeWheelDeltaY } from '../../utils/wheelTurn.ts';

const DOUBLE_CLICK_DELAY_MS = 260;
const DRAG_THRESHOLD_PX = 4;
const ZOOM_ANIMATION_MS = 170;

let state: PointerZoomState = { ...INITIAL_POINTER_ZOOM };
let animateTimer: ReturnType<typeof setTimeout> | undefined;
let zenClickTimer: ReturnType<typeof setTimeout> | undefined;
let suppressClickUntil = 0;
let lastWheelLogTime = 0;
let usedAltWheel = false;

let activeDrag: {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  moved: boolean;
  captured: boolean;
} | null = null;

/**
 * Rounded zoom percentage (100 = fit/inactive) subscribed to by the floating zoom indicator pill.
 * Updating only when the rounded percentage changes avoids Lit re-renders during 60fps drag panning.
 */
export const pointerZoomPercent = atom<number>(100);

function getChapterElement(): HTMLElement | null {
  const refEl = getAppStateValue('chapter').value;
  if (refEl?.isConnected) return refEl;
  return (
    document
      .querySelector('manga-online-viewer')
      ?.shadowRoot?.querySelector<HTMLElement>('#Chapter') ?? null
  );
}

function getViewerContainer(): HTMLElement | null {
  return (
    document
      .querySelector('manga-online-viewer')
      ?.shadowRoot?.querySelector<HTMLElement>('#MangaOnlineViewer') ?? null
  );
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function applyStateToDOM(next: PointerZoomState, animate: boolean) {
  state = next;
  const zoomed = next.scale > 1;
  const roundedPercent = zoomed ? Math.round(next.scale * 100) : 100;
  if (pointerZoomPercent.get() !== roundedPercent) {
    pointerZoomPercent.set(roundedPercent);
  }

  const chapter = getChapterElement();
  const viewer = getViewerContainer();
  if (!chapter) return;

  if (animateTimer !== undefined) {
    clearTimeout(animateTimer);
    animateTimer = undefined;
  }

  const shouldAnimate = animate && !prefersReducedMotion();
  chapter.classList.toggle('pointer-zoom-animate', shouldAnimate);
  chapter.classList.toggle('pointer-zoomed', zoomed);
  viewer?.classList.toggle('pointer-zoomed', zoomed);

  if (zoomed) {
    chapter.style.translate = `${next.tx}px ${next.ty}px`;
    chapter.style.scale = String(next.scale);
  } else {
    chapter.style.translate = '0px 0px';
    chapter.style.scale = '1';
    chapter.classList.remove('dragging');
  }

  if (shouldAnimate) {
    animateTimer = setTimeout(() => {
      animateTimer = undefined;
      getChapterElement()?.classList.remove('pointer-zoom-animate');
    }, ZOOM_ANIMATION_MS);
  }
}

export function isPointerZoomed(): boolean {
  return state.scale > 1;
}

export function getPointerZoomState(): Readonly<PointerZoomState> {
  return state;
}

export function cancelPendingZenClick(): void {
  if (zenClickTimer !== undefined) {
    clearTimeout(zenClickTimer);
    zenClickTimer = undefined;
  }
}

export function resetPointerZoom({ animate = false } = {}): boolean {
  const wasZoomed = state.scale > 1;
  activeDrag = null;
  if (!wasZoomed) {
    if (pointerZoomPercent.get() !== 100) pointerZoomPercent.set(100);
    return false;
  }
  applyStateToDOM({ ...INITIAL_POINTER_ZOOM }, animate);
  return true;
}

export function toggleDoubleClickZoom(clientX: number, clientY: number): void {
  cancelPendingZenClick();
  suppressClickUntil = performance.now() + DOUBLE_CLICK_DELAY_MS;
  if (state.scale > 1) {
    resetPointerZoom({ animate: true });
    recordActionUsage('POINTER_ZOOM', 'ui', 'double-click-reset');
    return;
  }
  const next = zoomAtPointer(
    state,
    DOUBLE_CLICK_ZOOM,
    clientX,
    clientY,
    window.innerWidth,
    window.innerHeight,
    window.scrollX,
    window.scrollY,
  );
  applyStateToDOM(next, true);
  recordActionUsage('POINTER_ZOOM', 'ui', 'double-click');
}

export function scheduleZenToggleClick(event: MouseEvent, onToggleZen: () => void): void {
  if (performance.now() < suppressClickUntil) return;
  if (event.detail >= 2) {
    cancelPendingZenClick();
    return;
  }
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (window.getSelection()?.toString()) return;

  cancelPendingZenClick();
  zenClickTimer = setTimeout(() => {
    zenClickTimer = undefined;
    onToggleZen();
  }, DOUBLE_CLICK_DELAY_MS);
}

export function handlePointerZoomDown(event: PointerEvent, isInteractive: boolean): void {
  if (event.button !== 0 || isInteractive) return;
  // PointerEvent.detail is 0 in browsers, so cancel any pending single-click Zen toggle on a 2nd press.
  if (zenClickTimer !== undefined) {
    cancelPendingZenClick();
  }
  if (!isPointerZoomed()) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  activeDrag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    lastX: event.clientX,
    lastY: event.clientY,
    moved: false,
    captured: false,
  };
}

export function handlePointerZoomMove(event: PointerEvent): void {
  if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
  const chapter = getChapterElement();
  if (!chapter) return;

  let stepX: number;
  let stepY: number;

  if (!activeDrag.moved) {
    const dx = event.clientX - activeDrag.startX;
    const dy = event.clientY - activeDrag.startY;
    if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
    activeDrag.moved = true;
    cancelPendingZenClick();
    try {
      chapter.setPointerCapture(event.pointerId);
      activeDrag.captured = true;
    } catch {
      // Ignore synthetic pointer events without an active pointer ID
    }
    chapter.classList.add('dragging');
    chapter.classList.remove('pointer-zoom-animate');
    stepX = dx;
    stepY = dy;
  } else {
    stepX = event.clientX - activeDrag.lastX;
    stepY = event.clientY - activeDrag.lastY;
  }

  activeDrag.lastX = event.clientX;
  activeDrag.lastY = event.clientY;
  event.preventDefault();
  const next = panPointerZoom(state, stepX, stepY, window.innerWidth, window.innerHeight);
  applyStateToDOM(next, false);
}

export function handlePointerZoomEnd(event?: PointerEvent): void {
  if (!activeDrag) return;
  if (event && event.pointerId !== activeDrag.pointerId) return;

  const { moved, captured, pointerId } = activeDrag;
  activeDrag = null;

  const chapter = getChapterElement();
  if (captured && chapter?.hasPointerCapture?.(pointerId)) {
    try {
      chapter.releasePointerCapture(pointerId);
    } catch {
      // Already released
    }
  }
  chapter?.classList.remove('dragging');
  if (moved) {
    suppressClickUntil = performance.now() + 250;
  }
}

/**
 * Handles `Alt + wheel` pointer-centered zooming (in all modes) and wheel panning while zoomed.
 * Returns `true` when the wheel event was consumed.
 */
export function handlePointerZoomWheel(event: WheelEvent): boolean {
  if (getAppStateValue('panel') !== 'none' || getAppStateValue('dialog')) return false;

  // Alt + wheel: continuous pointer-centered zoom (blocks Firefox/Edge Alt+wheel history navigation)
  if (event.altKey && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    event.stopPropagation();
    usedAltWheel = true;
    if (event.deltaY === 0) return true;

    const normalizedDeltaY = normalizeWheelDeltaY(
      event.deltaY,
      event.deltaMode,
      window.innerHeight,
    );
    const targetScale = computeWheelZoomScale(state.scale, normalizedDeltaY);
    const next = zoomAtPointer(
      state,
      targetScale,
      event.clientX,
      event.clientY,
      window.innerWidth,
      window.innerHeight,
      window.scrollX,
      window.scrollY,
    );
    applyStateToDOM(next, false);

    const now = performance.now();
    if (now - lastWheelLogTime > 600) {
      lastWheelLogTime = now;
      recordActionUsage('POINTER_ZOOM', 'ui', 'alt-wheel');
    }
    return true;
  }

  // Plain wheel while actively zoomed pans smoothly within the zoomed viewport
  if (state.scale > 1 && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    event.stopPropagation();
    const normY = normalizeWheelDeltaY(event.deltaY, event.deltaMode, window.innerHeight);
    const normX = normalizeWheelDeltaY(event.deltaX, event.deltaMode, window.innerWidth);
    const deltaX = event.shiftKey && normX === 0 ? -normY : -normX;
    const deltaY = event.shiftKey && normX === 0 ? 0 : -normY;
    const next = panPointerZoom(state, deltaX, deltaY, window.innerWidth, window.innerHeight);
    applyStateToDOM(next, false);
    return true;
  }

  return false;
}

let globalPointerZoomListenersAttached = false;

export function attachPointerZoomListeners(): void {
  if (globalPointerZoomListenersAttached || typeof window === 'undefined') return;
  globalPointerZoomListenersAttached = true;

  // Prevent Windows Firefox/Edge from focusing the browser menu bar after releasing Alt from Alt+wheel
  window.addEventListener('keyup', event => {
    if (event.key === 'Alt' && usedAltWheel) {
      usedAltWheel = false;
      event.preventDefault();
    }
  });

  // Escape exits active pointer zoom when no panel, dialog, or input is active
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !isPointerZoomed()) return;
    if (getAppStateValue('panel') !== 'none' || getAppStateValue('dialog')) return;
    const inEditable = event.composedPath().some(el => {
      if (!(el instanceof HTMLElement)) return false;
      return el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName);
    });
    if (inEditable) return;
    const header = document
      .querySelector('manga-online-viewer')
      ?.shadowRoot?.querySelector('reader-header');
    if (header?.hasAttribute('expanded')) return;
    event.preventDefault();
    resetPointerZoom({ animate: true });
  });

  // Reset pointer zoom if the user explicitly drags the native scrollbar away from the zoomed slice
  window.addEventListener(
    'scroll',
    () => {
      if (!isPointerZoomed()) return;
      if (
        Math.abs(window.scrollY - state.baseScrollY) > 6 ||
        Math.abs(window.scrollX - state.baseScrollX) > 6
      ) {
        resetPointerZoom({ animate: false });
      }
    },
    { passive: true },
  );

  appState.listen((_value, _oldValue, changedKey) => {
    if (changedKey === 'manga') {
      resetPointerZoom({ animate: false });
    }
  });
}
