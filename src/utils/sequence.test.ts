import { describe, expect, it } from 'vitest';
import sequence from './sequence.ts';

describe('sequence', () => {
  it('generates inclusive 1-based ranges', () => {
    expect(sequence(5)).toEqual([1, 2, 3, 4, 5]);
    expect(sequence(5, 3)).toEqual([3, 4, 5]);
    expect(sequence(1, 1)).toEqual([1]);
  });

  it('clamps begin below 1 and returns empty for invalid ranges', () => {
    expect(sequence(3, 0)).toEqual([1, 2, 3]);
    expect(sequence(3, -2)).toEqual([1, 2, 3]);
    expect(sequence(0)).toEqual([]);
    expect(sequence(2, 5)).toEqual([]);
  });
});
