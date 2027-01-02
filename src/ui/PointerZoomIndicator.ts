/**
 * `<pointer-zoom-indicator>` floating pill showing the active pointer-zoom percentage (>100%) and
 * click-to-reset button with an `aria-live="polite"` status region. Subscribes only to
 * `pointerZoomPercent` and `locale` to avoid re-rendering during pan.
 */
import { useStores } from '@nanostores/lit';
import { css, html, LitElement, nothing } from 'lit';
import { customElement } from 'lit/decorators.js';
import { getLocaleString, locale } from '../core/settings.ts';
import { recordActionUsage } from '../core/usageLog.ts';
import { pointerZoomPercent, resetPointerZoom } from './events/pointerZoom.ts';

/**
 * Lightweight floating zoom reset badge rendered only while pointer zoom is active (> 100%).
 * Subscribes only to `pointerZoomPercent` so continuous wheel zooming never re-renders `#Chapter`.
 */
@customElement('pointer-zoom-indicator')
@useStores(pointerZoomPercent, locale)
export class PointerZoomIndicator extends LitElement {
  static readonly styles = css`
    :host {
      display: contents;
    }

    .sr-only {
      position: fixed;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      border: 0;
    }

    #PointerZoomReset {
      position: fixed;
      right: 16px;
      bottom: 52px;
      z-index: 946;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 32px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid var(--theme-border-color, rgba(255, 255, 255, 0.14));
      background: var(--theme-surface-glass, rgba(23, 26, 33, 0.88));
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: var(--theme-text-color, #e6e8ee);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
      font:
        600 13px / 1 Inter,
        system-ui,
        sans-serif;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      transition:
        background-color 140ms ease,
        color 140ms ease,
        border-color 140ms ease,
        transform 120ms ease;
    }

    #PointerZoomReset:hover {
      background: var(--mov-color-fill-loud);
      color: var(--mov-color-on-loud);
      border-color: transparent;
    }

    #PointerZoomReset:active {
      transform: scale(0.95);
    }

    #PointerZoomReset:focus-visible {
      outline: 2px solid var(--mov-color-fill-loud);
      outline-offset: 2px;
    }

    .zoom-close {
      font-size: 15px;
      line-height: 1;
      opacity: 0.85;
    }
  `;

  private wasZoomed = false;

  private readonly handleReset = () => {
    if (resetPointerZoom({ animate: true })) {
      recordActionUsage('POINTER_ZOOM', 'ui', 'badge-reset');
    }
  };

  render() {
    const percent = pointerZoomPercent.get();
    const zoomed = percent > 100;
    const resetLabel = getLocaleString('ZOOM_RESET');
    const zoomLabel = getLocaleString('ZOOM');

    let announcement = '';
    if (zoomed) {
      this.wasZoomed = true;
      announcement = `${zoomLabel} ${percent}%`;
    } else if (this.wasZoomed) {
      this.wasZoomed = false;
      announcement = resetLabel;
    }

    return html`
      <span class="sr-only" aria-live="polite">${announcement}</span>
      ${
        zoomed
          ? html`
              <button
                id="PointerZoomReset"
                type="button"
                title="${resetLabel} (Esc)"
                aria-label="${resetLabel} (${percent}%)"
                @click=${this.handleReset}
              >
                <span class="zoom-value">${percent}%</span>
                <span class="zoom-close" aria-hidden="true">×</span>
              </button>
            `
          : nothing
      }
    `;
  }
}
