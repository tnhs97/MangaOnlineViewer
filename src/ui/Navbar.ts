/**
 * `<navbar-thumbnails>` bottom reading progress bar (with hover preview, spread tick dividers up to
 * 150 spreads, and keyboard slider navigation) plus optional screen-edge prev/next arrows. Maps pointer
 * scrubbing to spread `anchorPage` when in double-page modes.
 */
import { useStores } from '@nanostores/lit';
import { html, LitElement, nothing, unsafeCSS } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  getAppStateValue,
  getLocaleString,
  getSettingsValue,
  locale,
  navbarAppState,
  settings,
} from '../core/settings.ts';
import { getSpreadProgressMetrics, isSpreadViewMode, type SpreadLayout } from '../core/spreads.ts';
import {
  getCurrentSpreadLayout,
  getNavigationStepState,
  goToPage,
  stepPage,
} from './events/navigation.ts';
import { IconChevronLeft, IconChevronRight } from './icons/index.ts';
import styles from './styles/navbar.css?inline';

@customElement('navbar-thumbnails')
@useStores(settings, locale, navbarAppState)
export default class Navbar extends LitElement {
  static readonly styles = unsafeCSS(styles);

  @property({ type: Boolean })
  showEdgeArrows = false;

  @state()
  private previewPage?: number;

  private buildSpreadTicksBackground(layout: SpreadLayout, first: number, count: number): string {
    if (layout.spreads.length <= 1 || layout.spreads.length > 150) return 'none';
    const stops: string[] = ['transparent 0%'];
    for (let i = 0; i < layout.spreads.length - 1; i++) {
      const spread = layout.spreads[i];
      const endPage = spread.pages[spread.pages.length - 1];
      const pct = ((endPage - first + 1) / count) * 100;
      stops.push(
        `transparent calc(${pct}% - 1px)`,
        `var(--progress-divider) calc(${pct}% - 1px)`,
        `var(--progress-divider) ${pct}%`,
        `transparent ${pct}%`,
      );
    }
    stops.push('transparent 100%');
    return `linear-gradient(to right, ${stops.join(', ')})`;
  }

  private renderProgress(first: number, last: number, current: number) {
    const count = last - first + 1;
    const spreadMode = isSpreadViewMode(getSettingsValue('viewMode'));
    const spreadLayout = spreadMode ? getCurrentSpreadLayout() : null;
    const activeSpread = spreadLayout
      ? getSpreadProgressMetrics(spreadLayout, first, last, current)
      : null;

    const currentIndex = Math.max(0, Math.min(count - 1, current - first));
    const ratio = count > 1 ? currentIndex / (count - 1) : 0;
    const segmentWidth = 100 / count;
    const preview = this.previewPage ?? current;
    const previewSpread = spreadLayout
      ? getSpreadProgressMetrics(spreadLayout, first, last, preview)
      : null;

    const currentLabel = activeSpread?.label ?? String(current);
    const previewLabel = previewSpread?.label ?? String(preview);
    const fillWidth = activeSpread ? activeSpread.fillPercent : ((currentIndex + 1) / count) * 100;
    const previewLeft = previewSpread
      ? previewSpread.centerPercent
      : ((preview - first + 0.5) / count) * 100;

    const activeWidthExpr = activeSpread
      ? `max(var(--slider-height), ${activeSpread.widthPercent}%)`
      : `max(var(--slider-height), ${segmentWidth}%)`;
    const activeLeftExpr = activeSpread
      ? `clamp(0%, calc(${activeSpread.centerPercent}% - ${activeWidthExpr} / 2), calc(100% - ${activeWidthExpr}))`
      : `calc(${ratio} * (100% - ${activeWidthExpr}))`;
    const ticksStyle = spreadLayout
      ? `background: ${this.buildSpreadTicksBackground(spreadLayout, first, count)}`
      : nothing;

    const pageAt = (event: MouseEvent) => {
      const { left, width } = (event.currentTarget as HTMLElement).getBoundingClientRect();
      const index = Math.floor(((event.clientX - left) / width) * count);
      const rawPage = Math.max(first, Math.min(last, first + index));
      if (spreadLayout) {
        return getSpreadProgressMetrics(spreadLayout, first, last, rawPage)?.anchorPage ?? rawPage;
      }
      return rawPage;
    };

    return html`
      <div class="reading-progress" style="--pages: ${count}">
        <span>${currentLabel}</span>
        <div
          class="progress-track"
          role="slider"
          tabindex="0"
          aria-label=${getLocaleString('PAGE_SLIDER')}
          aria-valuemin=${first}
          aria-valuemax=${last}
          aria-valuenow=${current}
          aria-valuetext=${currentLabel}
          @pointermove=${(event: PointerEvent) => {
            this.previewPage = pageAt(event);
          }}
          @pointerleave=${() => {
            this.previewPage = undefined;
          }}
          @click=${(event: MouseEvent) => goToPage(pageAt(event))}
          @keydown=${(event: KeyboardEvent) => {
            if (spreadLayout) {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
                event.preventDefault();
                event.stopPropagation();
                this.previewPage = undefined;
                stepPage(-1);
                return;
              }
              if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
                event.preventDefault();
                event.stopPropagation();
                this.previewPage = undefined;
                stepPage(1);
                return;
              }
              if (event.key === 'Home') {
                event.preventDefault();
                event.stopPropagation();
                this.previewPage = undefined;
                goToPage(spreadLayout.spreads[0]?.anchorPage ?? first);
                return;
              }
              if (event.key === 'End') {
                event.preventDefault();
                event.stopPropagation();
                this.previewPage = undefined;
                goToPage(spreadLayout.spreads[spreadLayout.spreads.length - 1]?.anchorPage ?? last);
                return;
              }
              return;
            }
            const targets: Record<string, number> = {
              ArrowLeft: current - 1,
              ArrowDown: current - 1,
              ArrowRight: current + 1,
              ArrowUp: current + 1,
              Home: first,
              End: last,
            };
            const target = targets[event.key];
            if (target === undefined) return;
            event.preventDefault();
            event.stopPropagation();
            this.previewPage = undefined;
            goToPage(Math.max(first, Math.min(last, target)));
          }}
        >
          <div class="progress-bar">
            <div
              class="progress-fill"
              style="width: ${fillWidth}%"
            ></div>
            <div class="progress-ticks" style=${ticksStyle} aria-hidden="true"></div>
            <div
              class="progress-current"
              style="width: ${activeWidthExpr}; left: ${activeLeftExpr}"
            ></div>
          </div>
          <span
            class="progress-preview"
            aria-hidden="true"
            style="left: ${previewLeft}%"
          >${previewLabel}</span>
        </div>
        <span>${last}</span>
      </div>
    `;
  }

  render() {
    const manga = getAppStateValue('manga');
    if (!manga) return nothing;
    const first = Math.max(1, manga.begin ?? 1);
    const last = Math.max(first, manga.pages);
    const current = Math.max(first, Math.min(last, getAppStateValue('currentPage')));
    const nav = getNavigationStepState(current);
    const previous = getLocaleString('PREVIOUS_PAGE');
    const next = getLocaleString('NEXT_PAGE');
    return html`
      <nav aria-label=${getLocaleString('READER_NAVIGATION')}>
        ${
          this.showEdgeArrows
            ? html`
          <button class="edge left" type="button" ?disabled=${!nav.canPrev}
            aria-label=${previous} title=${previous} @click=${() => stepPage(-1)}>
            ${IconChevronLeft}
          </button>
          <button class="edge right" type="button" ?disabled=${!nav.canNext}
            aria-label=${next} title=${next} @click=${() => stepPage(1)}>
            ${IconChevronRight}
          </button>
        `
            : nothing
        }
        ${this.renderProgress(first, last, current)}
      </nav>
    `;
  }
}
