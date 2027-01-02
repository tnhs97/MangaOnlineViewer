/**
 * Pure 2D directional focus selector (`findSpatialCandidateIndex`) using edge adjacency (`tolerance = 2`),
 * preferring perpendicular-axis overlap and falling back to weighted distance (`gap + 2 * perpOffset`).
 */
export type SpatialDirection = 'up' | 'down' | 'left' | 'right';

export type SpatialRect = {
  left: number;
  right: number;
  top: number;
  bottom: number;
};

/**
 * Selects the best visual focus target in `direction` from live bounding geometries.
 * Uses edge-based filtering, prefers candidates overlapping on the perpendicular axis,
 * and falls back to weighted distance (`gap + 2 * perpendicularCenterOffset`) when none overlap.
 */
export function findSpatialCandidateIndex(
  currentRect: SpatialRect,
  candidateRects: readonly (SpatialRect | null)[],
  direction: SpatialDirection,
  tolerance = 2,
): number | null {
  const curCenterX = (currentRect.left + currentRect.right) / 2;
  const curCenterY = (currentRect.top + currentRect.bottom) / 2;
  const isHorizontal = direction === 'left' || direction === 'right';

  let bestAligned: { index: number; gap: number; perpOffset: number } | null = null;
  let bestFallback: { index: number; score: number } | null = null;

  for (let i = 0; i < candidateRects.length; i++) {
    const rect = candidateRects[i];
    if (!rect) continue;

    let inDirection = false;
    let gap = 0;
    if (direction === 'right') {
      inDirection = rect.left >= currentRect.right - tolerance;
      gap = Math.max(0, rect.left - currentRect.right);
    } else if (direction === 'left') {
      inDirection = rect.right <= currentRect.left + tolerance;
      gap = Math.max(0, currentRect.left - rect.right);
    } else if (direction === 'down') {
      inDirection = rect.top >= currentRect.bottom - tolerance;
      gap = Math.max(0, rect.top - currentRect.bottom);
    } else {
      inDirection = rect.bottom <= currentRect.top + tolerance;
      gap = Math.max(0, currentRect.top - rect.bottom);
    }

    if (!inDirection) continue;

    const candCenterX = (rect.left + rect.right) / 2;
    const candCenterY = (rect.top + rect.bottom) / 2;
    const perpOffset = isHorizontal
      ? Math.abs(candCenterY - curCenterY)
      : Math.abs(candCenterX - curCenterX);
    const overlapsPerp = isHorizontal
      ? rect.bottom > currentRect.top + tolerance && rect.top < currentRect.bottom - tolerance
      : rect.right > currentRect.left + tolerance && rect.left < currentRect.right - tolerance;

    if (overlapsPerp) {
      if (
        !bestAligned ||
        gap < bestAligned.gap - 0.5 ||
        (Math.abs(gap - bestAligned.gap) <= 0.5 && perpOffset < bestAligned.perpOffset)
      ) {
        bestAligned = { index: i, gap, perpOffset };
      }
    } else {
      const score = gap + 2 * perpOffset;
      if (!bestFallback || score < bestFallback.score) {
        bestFallback = { index: i, score };
      }
    }
  }

  return bestAligned?.index ?? bestFallback?.index ?? null;
}
