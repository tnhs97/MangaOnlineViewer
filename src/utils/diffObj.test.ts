import { describe, expect, it } from 'vitest';
import diffObj from './diffObj.ts';

describe('diffObj', () => {
  it('returns an empty object when objects are identical', () => {
    const base = { a: 1, nested: { x: true, list: ['a', 'b'] } };
    expect(diffObj({ a: 1, nested: { x: true, list: ['a', 'b'] } }, base)).toEqual({});
  });

  it('returns only changed top-level, nested, and array fields', () => {
    const base = {
      theme: '#29487D',
      zoomValue: 100,
      keybinds: {
        SCROLL_UP: ['W'],
        TOGGLE_SIDEBAR: ['M'],
      },
    };
    const changed = {
      theme: '#112233',
      zoomValue: 100,
      keybinds: {
        SCROLL_UP: ['W'],
        TOGGLE_SIDEBAR: ['K'],
      },
    };
    expect(diffObj(changed, base)).toEqual({
      theme: '#112233',
      keybinds: {
        TOGGLE_SIDEBAR: ['K'],
      },
    });
  });
});
