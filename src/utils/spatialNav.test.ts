import { describe, expect, it } from 'vitest';
import { findSpatialCandidateIndex, type SpatialRect } from './spatialNav.ts';

function rect(x: number, y: number, w = 100, h = 80): SpatialRect {
  return { left: x, top: y, right: x + w, bottom: y + h };
}

describe('findSpatialCandidateIndex', () => {
  const grid = [
    rect(0, 0), // 0: row 0, col 0
    rect(120, 0), // 1: row 0, col 1
    rect(240, 0), // 2: row 0, col 2
    rect(0, 100), // 3: row 1, col 0
    rect(120, 100), // 4: row 1, col 1
    rect(240, 100), // 5: row 1, col 2
  ];

  it('navigates all four directions in a regular grid', () => {
    const fromCenter = grid.map((r, i) => (i === 4 ? null : r));
    expect(findSpatialCandidateIndex(grid[4], fromCenter, 'left')).toBe(3);
    expect(findSpatialCandidateIndex(grid[4], fromCenter, 'right')).toBe(5);
    expect(findSpatialCandidateIndex(grid[4], fromCenter, 'up')).toBe(1);
    expect(findSpatialCandidateIndex(grid[4], fromCenter, 'down')).toBe(null);

    const fromTopCenter = grid.map((r, i) => (i === 1 ? null : r));
    expect(findSpatialCandidateIndex(grid[1], fromTopCenter, 'down')).toBe(4);
    expect(findSpatialCandidateIndex(grid[1], fromTopCenter, 'up')).toBe(null);
  });

  it('prefers perpendicular-overlapping candidates over closer unaligned ones', () => {
    const current = rect(0, 0, 100, 80);
    const closerUnaligned = rect(110, 95, 100, 80);
    const fartherAligned = rect(160, 0, 100, 80);
    expect(findSpatialCandidateIndex(current, [closerUnaligned, fartherAligned], 'right')).toBe(1);
  });

  it('uses weighted fallback on a partial last row', () => {
    const current = rect(240, 0, 100, 80);
    const partialRowCol0 = rect(0, 100, 100, 80);
    const partialRowCol1 = rect(120, 100, 100, 80);
    expect(findSpatialCandidateIndex(current, [partialRowCol0, partialRowCol1], 'down')).toBe(1);
  });

  it('returns null at boundaries so native scrolling can proceed', () => {
    const fromTopLeft = grid.map((r, i) => (i === 0 ? null : r));
    expect(findSpatialCandidateIndex(grid[0], fromTopLeft, 'left')).toBe(null);
    expect(findSpatialCandidateIndex(grid[0], fromTopLeft, 'up')).toBe(null);
  });
});
