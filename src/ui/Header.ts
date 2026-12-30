import { sanitizeUrl } from '@braintree/sanitize-url';
import { useStores } from '@nanostores/lit';
import { html, LitElement, nothing, type PropertyValues, unsafeCSS } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import {
  getAppStateValue,
  getSettingsValue,
  headerAppState,
  locale,
  navbarAppState,
  settings,
  getLocaleString as t,
} from '../core/settings.ts';
import { isSpreadViewMode } from '../core/spreads.ts';
import { recordActionUsage } from '../core/usageLog.ts';
import type { HeaderMode, IManga, ViewMode } from '../types/index.ts';
import './components/Slider.ts';
import { toggleAutoScroll } from './events/autoscroll.ts';
import { buttonBookmarksOpen } from './events/bookmarks.ts';
import {
  buttonGlobalHideImageControls,
  buttonRedirectURL,
  buttonStartDownload,
} from './events/globals.ts';
import {
  getNavigationStepState,
  goToPage,
  stepPage,
  toggleShiftPairing,
} from './events/navigation.ts';
import { buttonKeybindingsOpen, buttonSettingsOpen } from './events/panels.ts';
import { updateViewMode } from './events/viewmode.ts';
import { changeGlobalZoom, changeZoom, changeZoomByStep } from './events/zoom.ts';
import {
  IconArrowAutofitDown,
  IconArrowAutofitLeft,
  IconArrowAutofitRight,
  IconArrowsLeftRight,
  IconBook,
  IconBookArrowLeft,
  IconBookArrowRight,
  IconBookmarks,
  IconBooksReturn,
  IconCategory,
  IconChevronLeft,
  IconChevronRight,
  IconFileDownload,
  IconFolderOpen,
  IconKeyboard,
  IconLayoutDashboard,
  IconListNumbers,
  IconLoader2,
  IconMenu2,
  IconPlayerPause,
  IconPlayerPlay,
  IconSettings,
  IconSpacingVertical,
  IconX,
  IconZoomIn,
  IconZoomOut,
} from './icons/index.ts';
import styles from './styles/header.css?inline';

type LayoutGroup = 'double' | 'vertical' | 'horizontal' | 'gallery';

function getLayoutGroup(mode: ViewMode): LayoutGroup {
  if (mode === 'Book' || mode === 'Manga') return 'double';
  if (mode === 'FluidLTR' || mode === 'FluidRTL') return 'horizontal';
  if (mode === 'Gallery') return 'gallery';
  return 'vertical';
}

function getViewModeActionName(mode: ViewMode): string {
  switch (mode) {
    case 'WebComic':
      return 'VIEW_MODE_WEBCOMIC';
    case 'Vertical':
      return 'VIEW_MODE_VERTICAL';
    case 'FluidLTR':
      return 'VIEW_MODE_LEFT';
    case 'FluidRTL':
      return 'VIEW_MODE_RIGHT';
    case 'Book':
      return 'VIEW_MODE_BOOK';
    case 'Manga':
      return 'VIEW_MODE_MANGA';
    case 'Gallery':
      return 'VIEW_MODE_GALLERY';
  }
}

@customElement('reader-header')
@useStores(settings, locale, headerAppState, navbarAppState)
export class Header extends LitElement {
  static readonly styles = unsafeCSS(styles);

  @property({ type: Object }) manga?: IManga;
  @property({ type: Boolean }) zenMode = false;
  @property({ type: Boolean }) thumbnailsOpen = false;
  @property({ type: Boolean, reflect: true }) expanded = false;

  @state() private pageInputValue: string | null = null;
  @query('#PageNumber') private pageInput?: HTMLInputElement;
  private mode?: HeaderMode;
  private preferredDirection: 'rtl' | 'ltr' = 'rtl';
  private preferredVertical: 'WebComic' | 'Vertical' = 'WebComic';
  private readonly narrow = window.matchMedia('(max-width: 800px)');

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('mov-focus-goto-page', this.focusPageInput);
    window.addEventListener('mov-toggle-sidebar', this.toggleSidebar);
  }

  disconnectedCallback() {
    window.removeEventListener('mov-focus-goto-page', this.focusPageInput);
    window.removeEventListener('mov-toggle-sidebar', this.toggleSidebar);
    super.disconnectedCallback();
  }

  protected willUpdate(changed: PropertyValues<this>) {
    this.mode = getSettingsValue('header');
    const viewMode = getSettingsValue('viewMode');
    if (viewMode === 'Manga' || viewMode === 'FluidRTL') this.preferredDirection = 'rtl';
    else if (viewMode === 'Book' || viewMode === 'FluidLTR') this.preferredDirection = 'ltr';
    else if (viewMode === 'WebComic' || viewMode === 'Vertical') this.preferredVertical = viewMode;
    if (changed.has('zenMode') && this.zenMode) {
      this.expanded = false;
    }
  }

  private readonly toggleSidebar = () => {
    this.expanded = !this.expanded;
  };

  private readonly focusPageInput = async () => {
    this.expanded = true;
    await this.updateComplete;
    this.pageInput?.focus();
    this.pageInput?.select();
  };

  private async close() {
    this.expanded = false;
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLButtonElement>('#menu')?.focus({ preventScroll: true });
  }

  private toggleThumbnails() {
    this.dispatchEvent(new CustomEvent('toggle-thumbnails'));
    if (this.narrow.matches) this.expanded = false;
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
    if (value && /^\d+$/.test(value)) {
      recordActionUsage('GO_TO_PAGE', 'ui', 'sidebar-input');
      goToPage(Number(value));
    }
    this.pageInput?.blur();
  }

  private renderPages(manga: IManga) {
    const first = Math.max(1, manga.begin ?? 1);
    const last = Math.max(first, manga.pages);
    const current = Math.max(first, Math.min(last, getAppStateValue('currentPage')));
    const nav = getNavigationStepState(current);
    const shortcut = getSettingsValue('keybinds').GO_TO_PAGE?.join(' / ');
    return html`
      <form class="stepper" @submit=${this.submitPage}>
        <button type="button" ?disabled=${!nav.canPrev} aria-label=${t('PREVIOUS_PAGE')}
          title=${t('PREVIOUS_PAGE')} @click=${() => stepPage(-1)}>${IconChevronLeft}</button>
        <label class="counter">
          <small>${t('GO_TO_PAGE')}</small>
          <input id="PageNumber" inputmode="numeric" .value=${live(this.pageInputValue ?? String(current))}
            aria-label=${t('GO_TO_PAGE')} title=${shortcut || t('GO_TO_PAGE')}
            @focus=${(event: FocusEvent) => (event.currentTarget as HTMLInputElement).select()}
            @input=${this.handlePageInput} @blur=${this.resetPageInput} @keydown=${this.handlePageKeydown} />
          <span>/ ${last}</span>
        </label>
        <button type="button" ?disabled=${!nav.canNext} aria-label=${t('NEXT_PAGE')}
          title=${t('NEXT_PAGE')} @click=${() => stepPage(1)}>${IconChevronRight}</button>
      </form>
      ${
        getSettingsValue('navbar') !== 'disabled'
          ? html`
        <button class="row" type="button" aria-expanded=${this.thumbnailsOpen} @click=${this.toggleThumbnails}>
          ${IconCategory}${t('THUMBNAILS')}
        </button>`
          : nothing
      }
    `;
  }

  private applySidebarViewMode(mode: ViewMode) {
    recordActionUsage(getViewModeActionName(mode), 'ui', 'sidebar');
    updateViewMode(mode)();
  }

  private selectLayout(group: LayoutGroup) {
    if (group === 'double') {
      this.applySidebarViewMode(this.preferredDirection === 'rtl' ? 'Manga' : 'Book');
    } else if (group === 'horizontal') {
      this.applySidebarViewMode(this.preferredDirection === 'rtl' ? 'FluidRTL' : 'FluidLTR');
    } else if (group === 'gallery') {
      this.applySidebarViewMode('Gallery');
    } else {
      this.applySidebarViewMode(this.preferredVertical);
    }
  }

  private selectDirection(direction: 'rtl' | 'ltr', layout: LayoutGroup) {
    this.preferredDirection = direction;
    if (layout === 'double') {
      this.applySidebarViewMode(direction === 'rtl' ? 'Manga' : 'Book');
    } else if (layout === 'horizontal') {
      this.applySidebarViewMode(direction === 'rtl' ? 'FluidRTL' : 'FluidLTR');
    }
  }

  private renderView() {
    const viewMode = getSettingsValue('viewMode');
    const layout = getLayoutGroup(viewMode);
    const isRTL =
      viewMode === 'Manga' || viewMode === 'FluidRTL'
        ? true
        : viewMode === 'Book' || viewMode === 'FluidLTR'
          ? false
          : this.preferredDirection === 'rtl';
    const zoom = getSettingsValue('zoomMode');
    const value = getSettingsValue('zoomValue');
    const spreadMode = isSpreadViewMode(viewMode);
    const nav = spreadMode ? getNavigationStepState() : null;
    const shiftShortcut = getSettingsValue('keybinds').SHIFT_PAIRING?.join(' / ');
    return html`
      <div class="mode-picker">
        <div class="mode-grid" role="group" aria-label=${t('VIEW_MENU')}>
          <button
            type="button"
            data-layout="double"
            aria-pressed=${layout === 'double'}
            title=${t(isRTL ? 'VIEW_MODE_MANGA' : 'VIEW_MODE_BOOK')}
            @click=${() => this.selectLayout('double')}
          >
            ${isRTL ? IconBookArrowLeft : IconBookArrowRight}
            <span>${t('VIEW_LAYOUT_DOUBLE')}</span>
          </button>
          <button
            type="button"
            data-layout="vertical"
            aria-pressed=${layout === 'vertical'}
            title=${t(this.preferredVertical === 'Vertical' ? 'VIEW_MODE_VERTICAL' : 'VIEW_MODE_WEBCOMIC')}
            @click=${() => this.selectLayout('vertical')}
          >
            ${this.preferredVertical === 'Vertical' ? IconArrowAutofitDown : IconSpacingVertical}
            <span>${t('VIEW_MODE_VERTICAL')}</span>
          </button>
          <button
            type="button"
            data-layout="horizontal"
            aria-pressed=${layout === 'horizontal'}
            title=${t(isRTL ? 'VIEW_MODE_RIGHT' : 'VIEW_MODE_LEFT')}
            @click=${() => this.selectLayout('horizontal')}
          >
            ${isRTL ? IconArrowAutofitLeft : IconArrowAutofitRight}
            <span>${t('VIEW_LAYOUT_HORIZONTAL')}</span>
          </button>
          <button
            type="button"
            data-layout="gallery"
            aria-pressed=${layout === 'gallery'}
            title=${t('VIEW_MODE_GALLERY')}
            @click=${() => this.selectLayout('gallery')}
          >
            ${IconLayoutDashboard}
            <span>${t('VIEW_MODE_GALLERY')}</span>
          </button>
        </div>
        ${
          layout === 'double' || layout === 'horizontal'
            ? html`
          <div class="mode-sub" role="group" aria-label="${t('VIEW_DIRECTION_RTL')} / ${t('VIEW_DIRECTION_LTR')}">
            <button
              type="button"
              data-direction="rtl"
              aria-pressed=${viewMode === 'Manga' || viewMode === 'FluidRTL'}
              @click=${() => this.selectDirection('rtl', layout)}
            >
              ${IconArrowAutofitLeft}
              <span>${t('VIEW_DIRECTION_RTL')}</span>
            </button>
            <button
              type="button"
              data-direction="ltr"
              aria-pressed=${viewMode === 'Book' || viewMode === 'FluidLTR'}
              @click=${() => this.selectDirection('ltr', layout)}
            >
              <span>${t('VIEW_DIRECTION_LTR')}</span>
              ${IconArrowAutofitRight}
            </button>
          </div>`
            : layout === 'vertical'
              ? html`
          <div class="mode-sub" role="group" aria-label=${t('VIEW_MODE_VERTICAL')}>
            <button
              type="button"
              data-vertical="WebComic"
              aria-pressed=${viewMode === 'WebComic'}
              @click=${() => this.applySidebarViewMode('WebComic')}
            >
              ${IconSpacingVertical}
              <span>${t('VIEW_MODE_WEBCOMIC')}</span>
            </button>
            <button
              type="button"
              data-vertical="Vertical"
              aria-pressed=${viewMode === 'Vertical'}
              @click=${() => this.applySidebarViewMode('Vertical')}
            >
              ${IconArrowAutofitDown}
              <span>${t('VIEW_VERTICAL_SPACED')}</span>
            </button>
          </div>`
              : nothing
        }
      </div>
      ${
        spreadMode
          ? html`
        <button
          id="ShiftPairing"
          type="button"
          class="row"
          ?disabled=${nav?.currentSpread?.isStandalone ?? false}
          aria-pressed=${nav?.currentSpread?.hasLeadingBlank ?? false}
          title=${shiftShortcut ? `${t('SHIFT_PAIRING')} (${shiftShortcut})` : t('SHIFT_PAIRING')}
          @click=${() => {
            recordActionUsage('SHIFT_PAIRING', 'ui', 'sidebar');
            toggleShiftPairing();
          }}
        >
          ${IconArrowsLeftRight}${t('SHIFT_PAIRING')}
        </button>`
          : nothing
      }
      <div class="stepper">
        <button title=${t('REDUCE')} aria-label=${t('REDUCE')} @click=${changeZoomByStep(-1)}>${IconZoomOut}</button>
        <button title=${t('RESTORE')} @click=${changeGlobalZoom('percent', 100)}>
          ${zoom === 'percent' ? `${value}%` : t(zoom === 'width' ? 'FIT_WIDTH' : 'FIT_HEIGHT')}
        </button>
        <button title=${t('ENLARGE')} aria-label=${t('ENLARGE')} @click=${changeZoomByStep()}>${IconZoomIn}</button>
      </div>
      <mov-slider name="Zoom" aria-label=${t('ZOOM')} .value=${value} min=${getSettingsValue('minZoom')}
        max="200" show-tooltip @input=${changeZoom}></mov-slider>
      <div class="fit">
        <button aria-pressed=${zoom === 'width'} @click=${changeGlobalZoom('width')}>${t('FIT_WIDTH')}</button>
        <button aria-pressed=${zoom === 'height'} @click=${changeGlobalZoom('height')}>${t('FIT_HEIGHT')}</button>
      </div>
    `;
  }

  render() {
    if (!this.manga) return nothing;
    const manga = this.manga;
    const playing = getAppStateValue('autoScroll');
    const download = getAppStateValue('download');
    return html`
      <button id="menu" ?hidden=${this.expanded} title=${t('FILE_MENU')} aria-label=${t('FILE_MENU')}
        aria-controls="sidebar" aria-expanded=${this.expanded}
        @pointerenter=${(e: PointerEvent) => {
          if (this.mode === 'hover' && e.pointerType === 'mouse') this.expanded = true;
        }}
        @click=${() => {
          recordActionUsage('TOGGLE_SIDEBAR', 'ui', 'menu-button');
          this.expanded = true;
        }}>${IconMenu2}</button>
      <aside id="sidebar" ?inert=${!this.expanded} aria-hidden=${!this.expanded} aria-label=${t('READER_NAVIGATION')}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === 'Escape') this.close();
        }}
        @pointerleave=${(e: PointerEvent) => {
          if (
            this.mode === 'hover' &&
            e.pointerType === 'mouse' &&
            !this.pageInput?.matches(':focus')
          )
            this.expanded = false;
        }}>
        <div class="tools">
          <button title=${t('CLOSE')} aria-label=${t('CLOSE')} @click=${this.close}>${IconX}</button>
          <strong>${IconBook}${t('READER_TITLE')}</strong>
        </div>
        <h1>${IconFolderOpen}<span>${manga.title || 'Manga Online Viewer'}</span></h1>
        ${
          manga.series
            ? html`<a class="series" id="series" href=${sanitizeUrl(manga.series)}
                @click=${manga.series === '#' ? buttonRedirectURL : nothing}>
                ${IconBooksReturn}${t('CHAPTER_LIST')}
              </a>`
            : nothing
        }
        <section>${this.renderPages(manga)}</section>
        <section>${this.renderView()}</section>
        <section>
          <button class="row" aria-pressed=${!!playing} @click=${toggleAutoScroll}>
            ${playing ? IconPlayerPause : IconPlayerPlay}${t('SCROLL_START')}</button>
          <button class="row" aria-pressed=${!getSettingsValue('hidePageControls') && !this.zenMode} @click=${buttonGlobalHideImageControls}>
            ${IconListNumbers}${t('TOGGLE_CONTROLS')}</button>
          <button class="row" @click=${buttonBookmarksOpen}>${IconBookmarks}${t('BOOKMARKS')}</button>
          <button class="row" ?disabled=${download !== 'available'} @click=${buttonStartDownload}>
            ${download === 'working' ? IconLoader2 : IconFileDownload}${t('DOWNLOAD_ZIP')}</button>
        </section>
        <section>
          <button class="row" @click=${buttonKeybindingsOpen}>${IconKeyboard}${t('KEYBINDINGS')}${IconChevronRight}</button>
          <button class="row" @click=${buttonSettingsOpen}>${IconSettings}${t('SETTINGS')}${IconChevronRight}</button>
        </section>
      </aside>
    `;
  }
}
