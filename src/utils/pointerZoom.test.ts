import { describe, expect, it } from 'vitest';
import {
  computeWheelZoomScale,
  DOUBLE_CLICK_ZOOM,
  INITIAL_POINTER_ZOOM,
  MAX_POINTER_ZOOM,
  panPointerZoom,
  zoomAtPointer,
} from './pointerZoom.ts';

function viewportPointOf(
  docX: number,
  docY: number,
  state: { scale: number; tx: number; ty: number; baseScrollX: number; baseScrollY: number },
) {
  return {
    x: state.tx + state.scale * docX - state.baseScrollX,
    y: state.ty + state.scale * docY - state.baseScrollY,
  };
}

describe('pointerZoom', () => {
  it('keeps the exact speech bubble point pinned under the pointer when zooming at scroll offset', () => {
    const scrollX = 0;
    const scrollY = 2400;
    const pointerX = 360;
    const pointerY = 250;
    const bubbleDocX = pointerX + scrollX;
    const bubbleDocY = pointerY + scrollY;

    // Double-click zoom in to 2.5x
    const zoomed = zoomAtPointer(
      INITIAL_POINTER_ZOOM,
      DOUBLE_CLICK_ZOOM,
      pointerX,
      pointerY,
      1280,
      800,
      scrollX,
      scrollY,
    );
    expect(zoomed.scale).toBe(DOUBLE_CLICK_ZOOM);
    const afterZoom = viewportPointOf(bubbleDocX, bubbleDocY, zoomed);
    expect(afterZoom.x).toBeCloseTo(pointerX, 5);
    expect(afterZoom.y).toBeCloseTo(pointerY, 5);

    // Pan, then zoom further at a new pointer location — the new point stays pinned too
    const panned = panPointerZoom(zoomed, 120, -80, 1280, 800);
    const secondPointerX = 720;
    const secondPointerY = 420;
    const secondDocX = (secondPointerX + panned.baseScrollX - panned.tx) / panned.scale;
    const secondDocY = (secondPointerY + panned.baseScrollY - panned.ty) / panned.scale;

    const zoomedMore = zoomAtPointer(
      panned,
      3.8,
      secondPointerX,
      secondPointerY,
      1280,
      800,
      scrollX,
      scrollY,
    );
    const afterSecondZoom = viewportPointOf(secondDocX, secondDocY, zoomedMore);
    expect(afterSecondZoom.x).toBeCloseTo(secondPointerX, 5);
    expect(afterSecondZoom.y).toBeCloseTo(secondPointerY, 5);
  });

  it('clamps panning to the zoomed viewport slice edges and never overshoots', () => {
    const zoomed = zoomAtPointer(INITIAL_POINTER_ZOOM, 2, 640, 400, 1280, 800, 0, 1600);

    // Drag far top-left (trying to push content past top-left corner)
    const topLeft = panPointerZoom(zoomed, 5000, 5000, 1280, 800);
    expect(viewportPointOf(0, 1600, topLeft)).toEqual({ x: 0, y: 0 });

    // Drag far bottom-right (trying to pull content past bottom-right corner)
    const bottomRight = panPointerZoom(zoomed, -5000, -5000, 1280, 800);
    expect(viewportPointOf(1280, 2400, bottomRight)).toEqual({ x: 1280, y: 800 });
  });

  it('snaps cleanly back to fit below threshold and computes invertible Alt + wheel steps', () => {
    const up = computeWheelZoomScale(1, -100);
    expect(up).toBeGreaterThan(1.2);
    const back = computeWheelZoomScale(up, 100);
    expect(back).toBeCloseTo(1, 5);

    // Clamps at max scale
    expect(computeWheelZoomScale(MAX_POINTER_ZOOM, -100)).toBe(MAX_POINTER_ZOOM);

    // Zooming down below 1.04 snaps cleanly back to exact fit (1, 0, 0)
    const zoomed = zoomAtPointer(INITIAL_POINTER_ZOOM, 2.5, 500, 300, 1280, 800, 0, 800);
    const reset = zoomAtPointer(zoomed, 1.02, 500, 300, 1280, 800, 0, 800);
    expect(reset).toEqual(INITIAL_POINTER_ZOOM);
  });
});
