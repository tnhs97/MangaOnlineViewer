import { useStores } from '@nanostores/lit';
import { html, LitElement, nothing, type PropertyValues, unsafeCSS } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { guard } from 'lit/directives/guard.js';
import { live } from 'lit/directives/live.js';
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
import type { NavbarMode } from '../types/index.ts';
import sequence from '../utils/sequence.ts';
import { transformScrollToHorizontal } from './events/common.ts';
import { goToPage } from './events/navigation.ts';
import {
  IconCategory,
  IconChevronLeft,
  IconChevronRight,
  IconPhoto,
  IconPhotoOff,
} from './icons/index.ts';
import styles from './styles/navbar.css?inline';

@customElement('navbar-thumbnails')
@useStores(settings, locale, navbarAppState)
export default class Navbar extends LitElement {
  static readonly styles = unsafeCSS(styles);

  @property({ type: String })
  mode: NavbarMode = 'bottom';

  @property({ type: Boolean })
  showSlider = false;

  @property({ type: Boolean })
  showEdgeArrows = false;

  @property({ type: Boolean })
  thumbnailsOpen = false;

  @property({ type: Boolean, reflect: true })
  zenMode = false;

  @state()
  private pageInputValue: string | null = null;

  @query('#PageNumber')
  private pageInput?: HTMLInputElement;

  @query('#Thumbnails')
  private thumbnailStrip?: HTMLElement;

  private activeThumbnail?: Element;
  private observedDock?: Element;
  private unsubscribeImages?: () => void;

  // Reserve the actual dock height so the final page can scroll clear of it.
  private readonly dockObserver = new ResizeObserver(([entry]) => {
    this.style.height = `${entry.borderBoxSize[0].blockSize}px`;
  });

  private readonly focusPageInput = () => {
    this.pageInput?.focus();
    this.pageInput?.select();
  };

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('mov-focus-goto-page', this.focusPageInput);
    // Only re-render Navbar on image updates when thumbnails are actually open
    this.unsubscribeImages = imagesState.listen(() => {
      if (this.thumbnailsOpen && this.mode !== 'disabled') {
        this.requestUpdate();
      }
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.dockObserver.disconnect();
    this.observedDock = undefined;
    this.unsubscribeImages?.();
    this.unsubscribeImages = undefined;
    window.removeEventListener('mov-focus-goto-page', this.focusPageInput);
  }

  protected updated(changed: PropertyValues<this>) {
    const dock = this.renderRoot.querySelector('.dock');
    if (dock && dock !== this.observedDock) {
      if (this.observedDock) this.dockObserver.unobserve(this.observedDock);
      this.dockObserver.observe(dock);
      this.observedDock = dock;
    }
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

  private handlePageInput(event: InputEvent) {
    this.pageInputValue = (event.currentTarget as HTMLInputElement).value;
  }

  private resetPageInput() {
    this.pageInputValue = null;
    this.requestUpdate();
  }

  private handlePageKeydown(event: KeyboardEvent) {
    event.stopPropagation();
    if (event.key === 'Escape') this.pageInput?.blur();
  }

  private submitPage(event: SubmitEvent) {
    event.preventDefault();
    const value = this.pageInput?.value.trim();
    if (value && /^\d+$/.test(value)) goToPage(Number(value));
    this.pageInput?.blur();
  }

  private changePageFromSlider(event: Event) {
    goToPage((event.currentTarget as HTMLInputElement).valueAsNumber);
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
    const first = manga.begin ?? 1;
    const last = Math.max(first, manga.pages);
    const current = Math.max(first, Math.min(last, getAppStateValue('currentPage')));
    const thumbnailsEnabled = this.mode !== 'disabled';
    const thumbnailsVisible = thumbnailsEnabled && this.thumbnailsOpen;
    const previous = getLocaleString('PREVIOUS_PAGE');
    const next = getLocaleString('NEXT_PAGE');
    const jump = getLocaleString('GO_TO_PAGE');
    const shortcut = getSettingsValue('keybinds').GO_TO_PAGE?.join(' / ');
    const thumbnailLabel = getLocaleString('THUMBNAILS');
    const progress = ((current - first + 1) / (last - first + 1)) * 100;

    return html`
      <nav aria-label=${getLocaleString('READER_NAVIGATION')}>
        ${
          this.showEdgeArrows
            ? html`
          <button class="edge left" type="button" ?disabled=${current <= first}
            aria-label=${previous} title=${previous} @click=${() => goToPage(current - 1)}>
            ${IconChevronLeft}
          </button>
          <button class="edge right" type="button" ?disabled=${current >= last}
            aria-label=${next} title=${next} @click=${() => goToPage(current + 1)}>
            ${IconChevronRight}
          </button>
        `
            : nothing
        }
        ${thumbnailsVisible && this.mode !== 'bottom' ? this.renderThumbnails(first, last, current) : nothing}
        <div class="dock">
          <form @submit=${this.submitPage}>
            <button class="step" type="button" ?disabled=${current <= first}
              aria-label=${previous} title=${previous} @click=${() => goToPage(current - 1)}>
              ${IconChevronLeft}
            </button>
            <label class="counter">
              <input
                id="PageNumber"
                type="text"
                inputmode="numeric"
                .value=${live(this.pageInputValue ?? String(current))}
                aria-label=${jump}
                title=${shortcut ? `${jump} (${shortcut})` : jump}
                @focus=${(event: FocusEvent) => (event.currentTarget as HTMLInputElement).select()}
                @input=${this.handlePageInput}
                @blur=${this.resetPageInput}
                @keydown=${this.handlePageKeydown}
              />
              <span>/ ${last}</span>
            </label>
            ${
              this.showSlider
                ? html`
              <input
                class="page-slider"
                type="range"
                min=${first}
                max=${last}
                .value=${String(current)}
                ?disabled=${first === last}
                aria-label=${getLocaleString('PAGE_SLIDER')}
                @change=${this.changePageFromSlider}
              />
            `
                : nothing
            }
            <button class="step" type="button" ?disabled=${current >= last}
              aria-label=${next} title=${next} @click=${() => goToPage(current + 1)}>
              ${IconChevronRight}
            </button>
            ${
              thumbnailsEnabled
                ? html`
              <button
                class="thumbnails-toggle"
                type="button"
                aria-label=${thumbnailLabel}
                title=${thumbnailLabel}
                aria-expanded=${thumbnailsVisible}
                aria-controls=${thumbnailsVisible ? 'Thumbnails' : nothing}
                @click=${() => {
                  this.thumbnailsOpen = !this.thumbnailsOpen;
                }}
              >${IconCategory}<span>${thumbnailLabel}</span></button>
            `
                : nothing
            }
          </form>
          ${thumbnailsVisible && this.mode === 'bottom' ? this.renderThumbnails(first, last, current) : nothing}
        </div>
        <div
          class="reading-progress"
          role="progressbar"
          aria-label="Reading progress"
          aria-valuemin=${first}
          aria-valuemax=${last}
          aria-valuenow=${current}
        >
          <div
            class="reading-progress-fill"
            style="transform: scaleX(${progress / 100})"
          ></div>
        </div>
      </nav>
    `;
  }
}
