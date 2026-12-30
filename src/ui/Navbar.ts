import { useStores } from '@nanostores/lit';
import { html, LitElement, nothing, type PropertyValues, unsafeCSS } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { guard } from 'lit/directives/guard.js';
import { repeat } from 'lit/directives/repeat.js';
import {
  getAppStateValue,
  getLocaleString,
  imagesState,
  locale,
  navbarAppState,
  settings,
} from '../core/settings.ts';
import type { NavbarMode } from '../types/index.ts';
import sequence from '../utils/sequence.ts';
import { transformScrollToHorizontal } from './events/common.ts';
import { getNavigationStepState, goToPage, stepPage } from './events/navigation.ts';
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

  private renderProgress(first: number, last: number, current: number) {
    const count = last - first + 1;
    const currentIndex = Math.max(0, Math.min(count - 1, current - first));
    const ratio = count > 1 ? currentIndex / (count - 1) : 0;
    const segmentWidth = 100 / count;
    const preview = this.previewPage ?? current;
    const pageAt = (event: MouseEvent) => {
      const { left, width } = (event.currentTarget as HTMLElement).getBoundingClientRect();
      const index = Math.floor(((event.clientX - left) / width) * count);
      return Math.max(first, Math.min(last, first + index));
    };

    return html`
      <div class="reading-progress" style="--pages: ${count}">
        <span>${current}</span>
        <div
          class="progress-track"
          role="slider"
          tabindex="0"
          aria-label=${getLocaleString('PAGE_SLIDER')}
          aria-valuemin=${first}
          aria-valuemax=${last}
          aria-valuenow=${current}
          @pointermove=${(event: PointerEvent) => {
            this.previewPage = pageAt(event);
          }}
          @pointerleave=${() => {
            this.previewPage = undefined;
          }}
          @click=${(event: MouseEvent) => goToPage(pageAt(event))}
          @keydown=${(event: KeyboardEvent) => {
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
              style="width: ${((currentIndex + 1) / count) * 100}%"
            ></div>
            <div class="progress-ticks" aria-hidden="true"></div>
            <div
              class="progress-current"
              style="width: max(var(--slider-height), ${segmentWidth}%); left: calc(${ratio} * (100% - max(var(--slider-height), ${segmentWidth}%)))"
            ></div>
          </div>
          <span
            class="progress-preview"
            aria-hidden="true"
            style="left: ${((preview - first + 0.5) / count) * 100}%"
          >${preview}</span>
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
