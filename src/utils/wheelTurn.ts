/**
 * Pure wheel normalization (`normalizeWheelDeltaY` across pixel/line/page modes) and `WheelTurnController`
 * state machine filtering high-resolution wheel and trackpad inertia tails into single spread turns.
 */
export function normalizeWheelDeltaY(
  deltaY: number,
  deltaMode: number,
  viewportHeight: number,
): number {
  if (deltaMode === 1) return deltaY * 32;
  if (deltaMode === 2) return deltaY * Math.max(viewportHeight, 400);
  return deltaY;
}

export type WheelTurnOptions = {
  thresholdPx?: number;
  minTurnIntervalMs?: number;
  streamGapMs?: number;
  idleResetMs?: number;
};

/**
 * Turns continuous or discrete mouse-wheel / trackpad streams into single deliberate
 * spread turns without double-turning on high-resolution wheels or inertia tails.
 */
export class WheelTurnController {
  private readonly thresholdPx: number;
  private readonly minTurnIntervalMs: number;
  private readonly streamGapMs: number;
  private readonly idleResetMs: number;

  private accumulator = 0;
  private lastEventTime = -Infinity;
  private lastTurnTime = -Infinity;
  private lockedDirection: 1 | -1 | 0 = 0;
  private lastAbsDelta = 0;
  private sawDecay = false;

  constructor({
    thresholdPx = 30,
    minTurnIntervalMs = 140,
    streamGapMs = 90,
    idleResetMs = 200,
  }: WheelTurnOptions = {}) {
    this.thresholdPx = thresholdPx;
    this.minTurnIntervalMs = minTurnIntervalMs;
    this.streamGapMs = streamGapMs;
    this.idleResetMs = idleResetMs;
  }

  reset() {
    this.accumulator = 0;
    this.lockedDirection = 0;
    this.lastAbsDelta = 0;
    this.sawDecay = false;
  }

  process(deltaY: number, timestamp: number): 1 | -1 | 0 {
    if (!Number.isFinite(deltaY) || deltaY === 0) return 0;

    const direction: 1 | -1 = deltaY > 0 ? 1 : -1;
    const absDelta = Math.abs(deltaY);
    const gap = timestamp - this.lastEventTime;
    const sinceTurn = timestamp - this.lastTurnTime;
    this.lastEventTime = timestamp;

    if (gap >= this.idleResetMs) {
      this.reset();
    }

    if (this.lockedDirection !== 0 && direction !== this.lockedDirection) {
      this.reset();
    }

    if (this.lockedDirection === direction) {
      if (absDelta < this.lastAbsDelta * 0.85) {
        this.sawDecay = true;
      }

      const isDiscreteNextNotch = gap >= this.streamGapMs && sinceTurn >= this.minTurnIntervalMs;
      const isNewFlickDuringInertia =
        this.sawDecay &&
        sinceTurn >= 220 &&
        absDelta >= Math.max(this.thresholdPx * 1.4, this.lastAbsDelta * 2.5);

      this.lastAbsDelta = absDelta;

      if (!isDiscreteNextNotch && !isNewFlickDuringInertia) {
        return 0;
      }

      this.accumulator = 0;
      this.lockedDirection = 0;
      this.sawDecay = false;
    }

    if (this.accumulator !== 0 && Math.sign(this.accumulator) !== direction) {
      this.accumulator = 0;
    }

    this.accumulator += deltaY;
    this.lastAbsDelta = absDelta;

    if (Math.abs(this.accumulator) >= this.thresholdPx) {
      this.accumulator = 0;
      this.lockedDirection = direction;
      this.lastTurnTime = timestamp;
      this.sawDecay = false;
      return direction;
    }

    return 0;
  }
}
