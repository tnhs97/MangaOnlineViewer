/**
 * `<gallery-overview>` spread-aware `<dialog>` thumbnail modal with 2D spatial keyboard navigation
 * (`findSpatialCandidateIndex`) and click-to-jump. Subscribes to `imagesState` only while open and
 * closes the modal before calling `goToPage()` so dialog focus restoration cannot snap scroll back.
 */
import { useStores } from '@nanostores/lit';
import { html, LitElement, nothing, type PropertyValues, unsafeCSS } from 'lit';
import { customElement, query, state } from 'lit/decorators.js';
import { guard } from 'lit/directives/guard.js';
import { repeat } from 'lit/directives/repeat.js';
import {
  buildGalleryItems,
  findGalleryItemIndexForPage,
  type GalleryItem,
} from '../core/gallery.ts';
import {
  getAppStateValue,
  getLocaleString,
  getSettingsValue,
  imagesState,
  locale,
  navbarAppState,
  panelAppState,
  setAppStateValue,
  settings,
} from '../core/settings.ts';
import { isSpreadViewMode } from '../core/spreads.ts';
import { recordActionUsage } from '../core/usageLog.ts';
import type { Page } from '../types/index.ts';
import { findSpatialCandidateIndex, type SpatialDirection } from '../utils/spatialNav.ts';
import { getCurrentSpreadLayout, goToPage } from './events/navigation.ts';
import { IconLayoutDashboard, IconPhoto, IconPhotoOff, IconX } from './icons/index.ts';
import styles from './styles/gallery.css?inline';

declare global {
  interface HTMLElementTagNameMap {
    'gallery-overview': GalleryOverview;
  }
}

const DIRECTION_KEYS: Record<string, SpatialDirection> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
};

function isEditableTarget(event: KeyboardEvent): boolean {
  const target = event.composedPath()[0];
  return (
    target instanceof HTMLElement &&
    target.matches(':read-write, select, input[type="range"], [role="slider"]')
  );
}

function isOutsideDialogRect(event: PointerEvent, dialog: HTMLDialogElement): boolean {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

@customElement('gallery-overview')
@useStores(settings, locale, panelAppState, navbarAppState)
export default class GalleryOverview extends LitElement {
  static readonly styles = unsafeCSS(styles);

  @state() private focusedIndex = 0;

  @query('dialog.gallery-dialog') private dialog?: HTMLDialogElement;
  @query('.gallery-grid') private grid?: HTMLElement;

  private unsubscribeImages?: () => void;
  private wasOpen = false;
  private pressedOutside = false;

  connectedCallback() {
    super.connectedCallback();
    // Subscribe to image updates only while the overview modal is open
    this.unsubscribeImages = imagesState.listen(() => {
      if (getAppStateValue('panel') === 'gallery') {
        this.requestUpdate();
      }
    });
  }

  disconnectedCallback() {
    this.unsubscribeImages?.();
    this.unsubscribeImages = undefined;
    super.disconnectedCallback();
  }

  private getViewData() {
    const manga = getAppStateValue('manga');
    if (!manga) return null;
    const viewMode = getSettingsValue('viewMode');
    const first = Math.max(1, manga.begin ?? 1);
    const last = Math.max(first, manga.pages);
    const current = Math.max(first, Math.min(last, getAppStateValue('currentPage') || first));
    const spreadMode = isSpreadViewMode(viewMode);
    const spreadLayout = spreadMode ? getCurrentSpreadLayout() : null;
    const items = buildGalleryItems({
      begin: first,
      pages: last,
      viewMode,
      spreadLayout,
    });
    const currentIndex = Math.max(0, findGalleryItemIndexForPage(items, current));
    return { manga, viewMode, first, last, current, spreadMode, items, currentIndex };
  }

  protected willUpdate() {
    const isOpen = getAppStateValue('panel') === 'gallery';
    if (isOpen && !this.wasOpen) {
      const data = this.getViewData();
      this.focusedIndex = data?.currentIndex ?? 0;
    }
  }

  protected updated(_changed: PropertyValues<this>) {
    const isOpen = getAppStateValue('panel') === 'gallery';
    const dialog = this.dialog;

    if (dialog) {
      if (isOpen && !dialog.open) {
        dialog.showModal();
        this.focusCurrentCard();
      } else if (!isOpen && dialog.open) {
        dialog.close();
      }
    }

    this.wasOpen = isOpen;
  }

  private focusCurrentCard() {
    requestAnimationFrame(() => {
      if (!this.dialog?.open) return;
      const cards = this.getCards();
      const currentCard =
        this.grid?.querySelector<HTMLButtonElement>('[data-current="true"]') ??
        cards[this.focusedIndex] ??
        cards[0];
      if (!currentCard) return;
      const idx = cards.indexOf(currentCard);
      if (idx >= 0) this.focusedIndex = idx;
      currentCard.scrollIntoView({ block: 'center', inline: 'nearest' });
      currentCard.focus({ preventScroll: true });
    });
  }

  private getCards(): HTMLButtonElement[] {
    if (!this.grid) return [];
    return Array.from(this.grid.querySelectorAll<HTMLButtonElement>('button.gallery-card'));
  }

  private readonly handleClose = () => {
    if (this.dialog) {
      this.dialog.returnValue = '';
    }
    this.pressedOutside = false;
    if (getAppStateValue('panel') === 'gallery') {
      setAppStateValue('panel', 'none');
    }
  };

  private readonly handleBackdropPointerDown = (event: PointerEvent) => {
    const dialog = this.dialog;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    this.pressedOutside = isOutsideDialogRect(event, dialog);
  };

  private readonly handleBackdropPointerUp = (event: PointerEvent) => {
    const dialog = this.dialog;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    const shouldClose = this.pressedOutside && isOutsideDialogRect(event, dialog);
    this.pressedOutside = false;
    if (shouldClose && dialog.open) {
      dialog.close();
    }
  };

  private selectItem(item: GalleryItem) {
    recordActionUsage('VIEW_MODE_GALLERY', 'ui', 'jump');
    // Close the modal before navigating so browser focus restoration cannot snap scroll back
    setAppStateValue('panel', 'none');
    if (this.dialog?.open) {
      this.dialog.close();
    }
    const targetPage = item.anchorPage;
    goToPage(targetPage);
  }

  private readonly handleGridKeydown = (event: KeyboardEvent) => {
    if (event.defaultPrevented) return;
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    if (isEditableTarget(event)) return;

    const cards = this.getCards().filter(card =>
      typeof card.checkVisibility === 'function' ? card.checkVisibility() : true,
    );
    if (cards.length === 0) return;

    const active = (this.shadowRoot?.activeElement ?? null) as HTMLElement | null;
    const currentIdx = cards.indexOf(active as HTMLButtonElement);
    if (currentIdx === -1) return;

    if (event.key === 'Home') {
      event.preventDefault();
      this.moveFocusTo(cards, 0);
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      this.moveFocusTo(cards, cards.length - 1);
      return;
    }

    const direction = DIRECTION_KEYS[event.key];
    if (!direction) return;

    const currentRect = cards[currentIdx].getBoundingClientRect();
    const candidateRects = cards.map((card, i) =>
      i === currentIdx ? null : card.getBoundingClientRect(),
    );
    const nextIdx = findSpatialCandidateIndex(currentRect, candidateRects, direction);
    if (nextIdx === null) return;

    event.preventDefault();
    this.moveFocusTo(cards, nextIdx);
  };

  private moveFocusTo(cards: HTMLButtonElement[], index: number) {
    const target = cards[index];
    if (!target) return;
    this.focusedIndex = index;
    target.focus();
    target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  private renderSlot(slot: number | null, images: Record<number, Page> | undefined) {
    if (slot === null) {
      return html`<div class="card-slot" aria-hidden="true"><div class="slot-blank"></div></div>`;
    }
    const image = images?.[slot];
    const src = image?.src;
    const status = image?.status;
    return html`
      <div class="card-slot" data-page=${slot}>
        ${
          src && status !== 'error'
            ? html`<img src=${src} alt="" loading="lazy" decoding="async" fetchpriority="low" />`
            : html`<div class="slot-placeholder" aria-hidden="true">
                ${status === 'error' ? IconPhotoOff : IconPhoto}
              </div>`
        }
      </div>
    `;
  }

  private renderCard(
    item: GalleryItem,
    index: number,
    isCurrent: boolean,
    images: Record<number, Page> | undefined,
    goToPageLabel: string,
  ) {
    const slotKey = item.visualSlots
      .map(slot =>
        slot === null
          ? '_'
          : `${slot}:${images?.[slot]?.src ?? ''}:${images?.[slot]?.status ?? ''}`,
      )
      .join('|');
    const isTabStop = index === this.focusedIndex;
    const frameClass = item.isSpread
      ? item.isStandalone
        ? 'card-frame standalone'
        : 'card-frame paired'
      : 'card-frame single';

    return guard([item.id, item.label, slotKey, isCurrent, isTabStop, goToPageLabel], () => {
      const ariaLabel = `${goToPageLabel} ${item.label}`;
      return html`
        <button
          type="button"
          role="option"
          class="gallery-card"
          data-anchor=${item.anchorPage}
          data-label=${item.label}
          data-current=${isCurrent ? 'true' : 'false'}
          aria-selected=${isCurrent ? 'true' : 'false'}
          aria-label=${ariaLabel}
          title=${ariaLabel}
          tabindex=${isTabStop ? '0' : '-1'}
          @focus=${() => {
            this.focusedIndex = index;
          }}
          @click=${() => this.selectItem(item)}
        >
          <div class=${frameClass}>
            ${item.visualSlots.map(slot => this.renderSlot(slot, images))}
          </div>
          <div class="card-label-row">
            <span class="card-label">${item.label}</span>
          </div>
        </button>
      `;
    });
  }

  render() {
    const isOpen = getAppStateValue('panel') === 'gallery';
    const data = isOpen ? this.getViewData() : null;
    const images = isOpen ? getAppStateValue('images') : undefined;
    const goToPageLabel = getLocaleString('GO_TO_PAGE');
    const title = getLocaleString('VIEW_MODE_GALLERY');
    const closeLabel = getLocaleString('CLOSE');

    const currentItem = data?.items[data.currentIndex];
    const modeLabel = data?.spreadMode
      ? `${getLocaleString('VIEW_LAYOUT_DOUBLE')} · ${getLocaleString(
          data.viewMode === 'Manga' ? 'VIEW_DIRECTION_RTL' : 'VIEW_DIRECTION_LTR',
        )}`
      : null;

    return html`
      <dialog
        class="gallery-dialog"
        closedby="any"
        aria-labelledby="gallery-title"
        @close=${this.handleClose}
        @pointerdown=${this.handleBackdropPointerDown}
        @pointerup=${this.handleBackdropPointerUp}
      >
        ${
          data
            ? html`
              <header class="gallery-header">
                <div class="gallery-title-group">
                  <h1 id="gallery-title">${IconLayoutDashboard}${title}</h1>
                  <span class="gallery-meta">
                    ${currentItem?.label ?? data.current} / ${data.last}
                    ${modeLabel ? html`<span>· ${modeLabel}</span>` : nothing}
                  </span>
                </div>
                <button
                  type="button"
                  class="gallery-close"
                  aria-label=${closeLabel}
                  title=${closeLabel}
                  @click=${() => this.dialog?.close()}
                >
                  ${IconX}
                </button>
              </header>
              <div class="gallery-body">
                <div
                  class="gallery-grid ${data.spreadMode ? 'spread-mode' : ''}"
                  role="listbox"
                  aria-label=${title}
                  @keydown=${this.handleGridKeydown}
                >
                  ${repeat(
                    data.items,
                    item => item.id,
                    (item, index) =>
                      this.renderCard(
                        item,
                        index,
                        index === data.currentIndex,
                        images,
                        goToPageLabel,
                      ),
                  )}
                </div>
              </div>
            `
            : nothing
        }
      </dialog>
    `;
  }
}
