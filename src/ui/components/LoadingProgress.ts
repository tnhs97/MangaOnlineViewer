/**
 * `<loading-progress>` fixed 4px top Shadow DOM progress bar subscribing exclusively to `loadProgress`
 * (visible while `0 < progress < 1`).
 */
import { useStores } from '@nanostores/lit';
import { css, html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';
import { loadProgress } from '../../core/settings.ts';

/**
 * Lightweight top-of-viewport loading progress bar replacing external NProgress.
 * Renders inside Shadow DOM so no global styles or DOM nodes leak onto the host page.
 */
@customElement('loading-progress')
@useStores(loadProgress)
export class LoadingProgress extends LitElement {
  static readonly styles = css`
    :host {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      z-index: 1031;
      pointer-events: none;
    }

    .bar {
      width: 100%;
      height: 100%;
      background: var(--theme-primary-color, #29d);
      transform-origin: left center;
      transition:
        transform 200ms ease,
        opacity 300ms ease 250ms;
    }

    .bar.hidden {
      opacity: 0;
    }
  `;

  render() {
    const progress = loadProgress.get();
    const visible = progress > 0 && progress < 1;
    return html`
      <div
        class="bar ${visible ? '' : 'hidden'}"
        style="transform: scaleX(${progress})"
      ></div>
    `;
  }
}
