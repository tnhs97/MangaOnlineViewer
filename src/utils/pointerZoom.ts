/**
 * Pure pointer-centered zoom and pan math (`zoomAtPointer`, `panPointerZoom`, `clampPointerPan`,
 * `computeWheelZoomScale`) anchoring viewport pointer coordinates across scroll offsets and snapping
 * scales below `1.04` cleanly back to `1`.
 */
export type PointerZoomState = {
  scale: number;
  tx: number;
  ty: number;
  baseScrollX: number;
  baseScrollY: number;
};

export const INITIAL_POINTER_ZOOM: PointerZoomState = {
  scale: 1,
  tx: 0,
  ty: 0,
  baseScrollX: 0,
  baseScrollY: 0,
};

export const MIN_POINTER_ZOOM = 1;
export const MAX_POINTER_ZOOM = 5;
export const DOUBLE_CLICK_ZOOM = 2.5;
export const SNAP_TO_FIT_THRESHOLD = 1.04;

/**
 * Clamps translation `(tx, ty)` so the zoomed viewport slice `[baseScroll, baseScroll + viewport]`
 * stays reachable edge-to-edge without exposing empty space past its edges.
 */
export function clampPointerPan(
  scale: number,
  tx: number,
  ty: number,
  viewportWidth: number,
  viewportHeight: number,
  baseScrollX: number,
  baseScrollY: number,
): { tx: number; ty: number } {
  if (scale <= MIN_POINTER_ZOOM) {
    return { tx: 0, ty: 0 };
  }
  const minTx = -(scale - 1) * (baseScrollX + viewportWidth);
  const maxTx = -(scale - 1) * baseScrollX;
  const minTy = -(scale - 1) * (baseScrollY + viewportHeight);
  const maxTy = -(scale - 1) * baseScrollY;
  return {
    tx: Math.max(minTx, Math.min(maxTx, tx)),
    ty: Math.max(minTy, Math.min(maxTy, ty)),
  };
}

/**
 * Computes the next zoom transform keeping the content point currently under
 * viewport coordinates `(pointerX, pointerY)` pinned to that exact pointer position.
 */
export function zoomAtPointer(
  state: PointerZoomState,
  targetScale: number,
  pointerX: number,
  pointerY: number,
  viewportWidth: number,
  viewportHeight: number,
  currentScrollX: number,
  currentScrollY: number,
): PointerZoomState {
  const clampedScale = Math.max(MIN_POINTER_ZOOM, Math.min(MAX_POINTER_ZOOM, targetScale));
  if (clampedScale < SNAP_TO_FIT_THRESHOLD) {
    return { ...INITIAL_POINTER_ZOOM };
  }

  const isActive = state.scale > MIN_POINTER_ZOOM;
  const baseScrollX = isActive ? state.baseScrollX : currentScrollX;
  const baseScrollY = isActive ? state.baseScrollY : currentScrollY;
  const prevScale = isActive ? state.scale : 1;
  const prevTx = isActive ? state.tx : 0;
  const prevTy = isActive ? state.ty : 0;

  const docPointerX = pointerX + baseScrollX;
  const docPointerY = pointerY + baseScrollY;
  const ratio = clampedScale / prevScale;
  const rawTx = docPointerX - ratio * (docPointerX - prevTx);
  const rawTy = docPointerY - ratio * (docPointerY - prevTy);

  const clamped = clampPointerPan(
    clampedScale,
    rawTx,
    rawTy,
    viewportWidth,
    viewportHeight,
    baseScrollX,
    baseScrollY,
  );

  return {
    scale: clampedScale,
    tx: clamped.tx,
    ty: clamped.ty,
    baseScrollX,
    baseScrollY,
  };
}

/**
 * Pans an active pointer-zoomed state by screen delta `(deltaX, deltaY)`.
 */
export function panPointerZoom(
  state: PointerZoomState,
  deltaX: number,
  deltaY: number,
  viewportWidth: number,
  viewportHeight: number,
): PointerZoomState {
  if (state.scale <= MIN_POINTER_ZOOM) return state;
  const clamped = clampPointerPan(
    state.scale,
    state.tx + deltaX,
    state.ty + deltaY,
    viewportWidth,
    viewportHeight,
    state.baseScrollX,
    state.baseScrollY,
  );
  if (clamped.tx === state.tx && clamped.ty === state.ty) return state;
  return {
    ...state,
    tx: clamped.tx,
    ty: clamped.ty,
  };
}

/**
 * Computes the multiplicative scale change for an Alt + wheel delta (normalized to pixels).
 */
export function computeWheelZoomScale(currentScale: number, normalizedDeltaY: number): number {
  const clampedDelta = Math.max(-220, Math.min(220, normalizedDeltaY));
  const factor = Math.exp(-clampedDelta * 0.0022);
  return Math.max(MIN_POINTER_ZOOM, Math.min(MAX_POINTER_ZOOM, currentScale * factor));
}
