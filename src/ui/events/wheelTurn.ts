/**
 * `handleSpreadWheel` intercepts unmodified vertical wheel events in `Book`/`Manga` at Fit Height
 * (when not panning an oversized spread) and routes normalized deltas through `WheelTurnController`.
 */
import { getAppStateValue, getSettingsValue } from '../../core/settings.ts';
import { isSpreadViewMode } from '../../core/spreads.ts';
import { recordActionUsage } from '../../core/usageLog.ts';
import { normalizeWheelDeltaY, WheelTurnController } from '../../utils/wheelTurn.ts';
import { getLivePageElement, stepPage } from './navigation.ts';

const spreadWheelController = new WheelTurnController();

export function resetSpreadWheelController() {
  spreadWheelController.reset();
}

function canPanWithinCurrentSpread(deltaY: number): boolean {
  const currentPage = getAppStateValue('currentPage');
  if (currentPage <= 0) return false;
  const el = getLivePageElement(currentPage);
  if (!el) return false;
  const rect = el.getBoundingClientRect();
  if (rect.height <= window.innerHeight + 4) return false;
  if (deltaY > 0 && rect.bottom > window.innerHeight + 2) return true;
  if (deltaY < 0 && rect.top < -2) return true;
  return false;
}

/**
 * Handles wheel-based spread turning in Book and Manga modes at Fit Height.
 * Leaves WebComic, Vertical, Gallery, Fluid modes, modified wheel gestures, and zoomed panning untouched.
 */
export function handleSpreadWheel(event: WheelEvent): boolean {
  if (!isSpreadViewMode(getSettingsValue('viewMode'))) return false;
  if (getSettingsValue('zoomMode') !== 'height') return false;
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return false;
  if (event.deltaY === 0 || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return false;
  if (getAppStateValue('panel') !== 'none' || getAppStateValue('dialog')) return false;

  const normalizedDeltaY = normalizeWheelDeltaY(event.deltaY, event.deltaMode, window.innerHeight);
  if (canPanWithinCurrentSpread(normalizedDeltaY)) {
    spreadWheelController.reset();
    return false;
  }

  event.preventDefault();
  const timestamp = event.timeStamp > 0 ? event.timeStamp : performance.now();
  const turn = spreadWheelController.process(normalizedDeltaY, timestamp);
  if (turn !== 0) {
    if (stepPage(turn)) {
      recordActionUsage('WHEEL_TURN', 'ui', turn > 0 ? 'wheel-down' : 'wheel-up');
    }
  }
  return true;
}
