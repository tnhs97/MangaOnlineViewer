import { describe, expect, it, vi } from 'vitest';
import { WorkerPool } from './WorkerPool.ts';

describe('WorkerPool', () => {
  it('respects maxConcurrency and runs tasks in FIFO order', async () => {
    const pool = new WorkerPool('Safe', 0); // concurrency = 5, delay = 0
    let active = 0;
    let peak = 0;
    const order: number[] = [];

    const promises: Promise<void>[] = [];
    for (let i = 1; i <= 12; i++) {
      promises.push(
        new Promise<void>(resolve => {
          pool.add(async () => {
            active += 1;
            peak = Math.max(peak, active);
            order.push(i);
            await new Promise(r => setTimeout(r, 5));
            active -= 1;
            resolve();
          });
        }),
      );
    }

    await Promise.all(promises);
    expect(peak).toBeLessThanOrEqual(5);
    expect(order).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });

  it('continues draining queued tasks even if a task throws', async () => {
    const pool = new WorkerPool('Safe', 0);
    let completed = 0;

    const done = new Promise<void>(resolve => {
      pool.add(async () => {
        throw new Error('boom');
      });
      pool.add(async () => {
        completed += 1;
        resolve();
      });
    });

    await done;
    expect(completed).toBe(1);
  });

  it('paces task starts according to customDelay', async () => {
    vi.useFakeTimers();
    try {
      const pool = new WorkerPool('Standard', 100);
      const started: number[] = [];

      pool.add(async () => {
        started.push(1);
      });
      pool.add(async () => {
        started.push(2);
      });

      expect(started).toEqual([1]);
      await vi.advanceTimersByTimeAsync(99);
      expect(started).toEqual([1]);
      await vi.advanceTimersByTimeAsync(1);
      expect(started).toEqual([1, 2]);
    } finally {
      vi.useRealTimers();
    }
  });
});
