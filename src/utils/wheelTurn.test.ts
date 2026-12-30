import { describe, expect, it } from 'vitest';
import { normalizeWheelDeltaY, WheelTurnController } from './wheelTurn.ts';

describe('wheelTurn', () => {
  it('normalizes pixel, line, and page wheel delta modes', () => {
    expect(normalizeWheelDeltaY(100, 0, 900)).toBe(100);
    expect(normalizeWheelDeltaY(3, 1, 900)).toBe(96);
    expect(normalizeWheelDeltaY(-1, 2, 900)).toBe(-900);
  });

  it('turns immediately on a single discrete mouse-wheel notch', () => {
    const controller = new WheelTurnController();
    expect(controller.process(100, 100)).toBe(1);
    // Distinct next notch after brief pause turns again
    expect(controller.process(100, 260)).toBe(1);
    // Reversing direction responds immediately
    expect(controller.process(-100, 310)).toBe(-1);
  });

  it('turns once for a high-resolution wheel burst and absorbs its inertia tail', () => {
    const controller = new WheelTurnController();
    const events = [
      { dy: 12, t: 0 },
      { dy: 14, t: 12 },
      { dy: 16, t: 24 },
      { dy: 18, t: 36 },
      { dy: 15, t: 48 },
      { dy: 12, t: 60 },
      { dy: 9, t: 72 },
      { dy: 6, t: 84 },
      { dy: 4, t: 96 },
      { dy: 2, t: 108 },
      { dy: 1, t: 120 },
    ];
    const turns = events.map(e => controller.process(e.dy, e.t)).filter(t => t !== 0);
    expect(turns).toEqual([1]);
  });

  it('absorbs a long 600ms touchpad inertia tail and allows a second deliberate flick', () => {
    const controller = new WheelTurnController();
    const inertiaTail = [
      20, 32, 38, 34, 28, 24, 20, 16, 13, 10, 8, 6, 5, 4, 3, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1,
    ];
    let turns = 0;
    let time = 0;
    for (const dy of inertiaTail) {
      if (controller.process(dy, time) === 1) turns += 1;
      time += 16;
    }
    expect(turns).toBe(1);

    // After idle gap, a new gesture turns cleanly
    expect(controller.process(35, time + 250)).toBe(1);
  });

  it('ignores tiny accidental brushes below threshold', () => {
    const controller = new WheelTurnController();
    expect(controller.process(6, 0)).toBe(0);
    expect(controller.process(6, 16)).toBe(0);
    expect(controller.process(5, 32)).toBe(0);
    // Idle gap clears the tiny accumulated delta
    expect(controller.process(10, 300)).toBe(0);
  });
});
