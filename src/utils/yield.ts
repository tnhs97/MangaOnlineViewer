/**
 * Cooperative main-thread yield helper preferring `window.scheduler.yield()` with `setTimeout(..., 0)`
 * fallback.
 */
type SchedulerWithYield = {
  yield: () => Promise<void>;
};

/**
 * Yields control back to the browser main thread so pending user inputs and repaints
 * can run without being blocked by long synchronous loops.
 * Uses `scheduler.yield()` when supported, falling back to `setTimeout(..., 0)`.
 */
export async function yieldToMain(): Promise<void> {
  const win = typeof window !== 'undefined' ? window : undefined;
  if (
    win &&
    'scheduler' in win &&
    win.scheduler &&
    typeof (win.scheduler as SchedulerWithYield).yield === 'function'
  ) {
    return (win.scheduler as SchedulerWithYield).yield();
  }
  return new Promise(resolve => setTimeout(resolve, 0));
}
