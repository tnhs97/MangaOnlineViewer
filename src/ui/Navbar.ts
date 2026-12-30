import { useStores } from '@nanostores/lit';
import { html, LitElement, nothing, type PropertyValues, unsafeCSS } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { guard } from 'lit/directives/guard.js';
import { repeat } from 'lit/directives/repeat.js';
import {
  getAppStateValue,
  getLocaleString,
  getSettingsValue,
  imagesState,
  locale,
  navbarAppState,
  settings,
} from '../core/settings.ts';
import { getSpreadProgressMetrics, isSpreadViewMode, type SpreadLayout } from '../core/spreads.ts';
import type { NavbarMode } from '../types/index.ts';
import sequence from '../utils/sequence.ts';
import { transformScrollToHorizontal } from './events/common.ts';
import {
  getCurrentSpreadLayout,
  getNavigationStepState,
  goToPage,
  stepPage,
} from './events/navigation.ts';
import { IconChevronLeft, IconChevronRight, IconPhoto, IconPhotoOff } from './icons/index.ts';
import styles from './styles/navbar.css?inline';

@customElement('navbar-thumbnails')
@useStores(settings, locale, navbarAppState)
export default class Navbar extends LitElement {
  static readonly styles = unsafeCSS(styles);

  @property({ type: String })
  mode: NavbarMode = 'bottom';

  @property({ type: Boolean })
  showEdgeArrows = false;

  @property({ type: Boolean })
  thumbnailsOpen = false;

  @state()
  private previewPage?: number;

  @query('#Thumbnails')
  private thumbnailStrip?: HTMLElement;

  private activeThumbnail?: Element;
  private unsubscribeImages?: () => void;

  connectedCallback() {
    super.connectedCallback();
    // Only re-render Navbar on image updates when thumbnails are actually open
    this.unsubscribeImages = imagesState.listen(() => {
      if (this.thumbnailsOpen && this.mode !== 'disabled') {
        this.requestUpdate();
      }
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeImages?.();
    this.unsubscribeImages = undefined;
  }

  protected updated(changed: PropertyValues<this>) {
    const strip = this.thumbnailStrip;
    const active = strip?.querySelector('[aria-current="page"]') ?? undefined;
    const positionChanged = changed.has('mode');
    if (strip && active && (this.activeThumbnail !== active || positionChanged)) {
      const stripRect = strip.getBoundingClientRect();
      const thumbnailRect = active.getBoundingClientRect();
      if (this.mode === 'bottom') {
        strip.scrollLeft +=
          (thumbnailRect.left + thumbnailRect.right - stripRect.left - stripRect.right) / 2;
      } else {
        strip.scrollTop +=
          (thumbnailRect.top + thumbnailRect.bottom - stripRect.top - stripRect.bottom) / 2;
      }
    }
    this.activeThumbnail = active;
  }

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

  private renderThumbnails(first: number, last: number, current: number) {
    const images = getAppStateValue('images');
    const goToPageLabel = getLocaleString('GO_TO_PAGE');
    return html`
      <div
        id="Thumbnails"
        class=${this.mode}
        role="group"
        aria-label=${getLocaleString('THUMBNAILS')}
        @wheel=${this.mode === 'bottom' ? transformScrollToHorizontal : null}
      >
        ${repeat(
          sequence(last, first),
          page => page,
          page => {
            const image = images?.[page];
            const isCurrent = page === current;
            const src = image?.src;
            const status = image?.status;
            return guard([src, status, isCurrent, goToPageLabel], () => {
              const label = `${goToPageLabel} ${page}`;
              return html`
                <button
                  class="thumbnail"
                  type="button"
                  aria-label=${label}
                  title=${label}
                  aria-current=${isCurrent ? 'page' : nothing}
                  @click=${() => goToPage(page)}
                >
                  ${
                    src && status !== 'error'
                      ? html`<img
                          src=${src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          fetchpriority="low"
                        />`
                      : status === 'error'
                        ? IconPhotoOff
                        : IconPhoto
                  }
                  <span>${page}</span>
                </button>
              `;
            });
          },
        )}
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
    const thumbnailsEnabled = this.mode !== 'disabled';
    const thumbnailsVisible = thumbnailsEnabled && this.thumbnailsOpen;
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
        ${thumbnailsVisible ? this.renderThumbnails(first, last, current) : nothing}
        ${this.renderProgress(first, last, current)}
      </nav>
    `;
  }
}
