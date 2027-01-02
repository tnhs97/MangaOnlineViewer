/**
 * Rate-limited async task queue enforcing `maxConcurrency` and `minDelay` per `LoadSpeed` (or custom
 * `manga.timer`). Uses O(1) head-pointer compaction and catches task errors so queued work never stalls.
 */
import type { LoadSpeed } from '../types/index.ts';

type Task = () => Promise<void>;

export class WorkerPool {
  private queue: Task[] = [];
  private head = 0;
  private activeCount = 0;
  private lastRunTime = 0;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private maxConcurrency: number;
  private minDelay: number;

  constructor(speed: LoadSpeed, customDelay?: number) {
    const config = {
      Safe: { concurrency: 5, delay: 1000 },
      Standard: { concurrency: 5, delay: 500 },
      Faster: { concurrency: 10, delay: 500 },
      Extreme: { concurrency: 10, delay: 250 },
      All: { concurrency: 20, delay: 50 },
    }[speed];
    this.maxConcurrency = config.concurrency;
    this.minDelay = customDelay ?? config.delay;
  }

  add(task: Task) {
    this.queue.push(task);
    this.pump();
  }

  private dequeue(): Task | undefined {
    if (this.head >= this.queue.length) return undefined;
    const task = this.queue[this.head];
    this.head += 1;
    if (this.head > 64 && this.head * 2 >= this.queue.length) {
      this.queue = this.queue.slice(this.head);
      this.head = 0;
    }
    return task;
  }

  private pump() {
    while (this.activeCount < this.maxConcurrency && this.head < this.queue.length) {
      const now = Date.now();
      const timeSinceLastRun = now - this.lastRunTime;
      if (this.minDelay > 0 && timeSinceLastRun < this.minDelay) {
        if (this.timer === undefined) {
          this.timer = setTimeout(() => {
            this.timer = undefined;
            this.pump();
          }, this.minDelay - timeSinceLastRun);
        }
        return;
      }

      const task = this.dequeue();
      if (!task) return;
      this.activeCount += 1;
      this.lastRunTime = now;
      this.runTask(task);
    }
  }

  private async runTask(task: Task) {
    try {
      await task();
    } catch {
      // Task failures should not cause unhandled rejections or stall queued work.
    } finally {
      this.activeCount -= 1;
      this.pump();
    }
  }
}
