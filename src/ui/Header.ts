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
  saveSettingsValue,
  settings,
  getLocaleString as t,
} from '../core/settings.ts';
import type { HeaderMode, IManga, ViewMode } from '../types/index.ts';
import './components/Slider.ts';
import { toggleAutoScroll } from './events/autoscroll.ts';
import { buttonBookmarksOpen } from './events/bookmarks.ts';
import {
  buttonGlobalHideImageControls,
  buttonRedirectURL,
  buttonStartDownload,
} from './events/globals.ts';
import { goToPage } from './events/navigation.ts';
import { buttonKeybindingsOpen, buttonSettingsOpen } from './events/panels.ts';
import { updateViewMode } from './events/viewmode.ts';
import { changeGlobalZoom, changeZoom, changeZoomByStep } from './events/zoom.ts';
import {
  IconBook,
  IconBookmarks,
  IconBooksReturn,
  IconCategory,
  IconChevronLeft,
  IconChevronRight,
  IconFileDownload,
  IconKeyboard,
  IconLayoutDashboard,
  IconListNumbers,
  IconLoader2,
  IconMenu2,
  IconPin,
  IconPlayerPause,
  IconPlayerPlay,
  IconSettings,
  IconX,
  IconZoomIn,
  IconZoomOut,
} from './icons/index.ts';
import styles from './styles/header.css?inline';

const views = {
  WebComic: 'VIEW_MODE_WEBCOMIC',
  Vertical: 'VIEW_MODE_VERTICAL',
  FluidLTR: 'VIEW_MODE_LEFT',
  FluidRTL: 'VIEW_MODE_RIGHT',
  Book: 'VIEW_MODE_BOOK',
  Manga: 'VIEW_MODE_MANGA',
  Gallery: 'VIEW_MODE_GALLERY',
} as const;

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
  private unpinnedMode: HeaderMode = 'scroll';
  private lastScroll = 0;
  private readonly narrow = window.matchMedia('(max-width: 800px)');

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('mov-focus-goto-page', this.focusPageInput);
    window.addEventListener('mov-toggle-sidebar', this.toggleSidebar);
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.narrow.addEventListener('change', this.resetVisibility);
  }

  disconnectedCallback() {
    window.removeEventListener('mov-focus-goto-page', this.focusPageInput);
    window.removeEventListener('mov-toggle-sidebar', this.toggleSidebar);
    window.removeEventListener('scroll', this.onScroll);
    this.narrow.removeEventListener('change', this.resetVisibility);
    super.disconnectedCallback();
  }

  protected willUpdate(changed: PropertyValues<this>) {
    const mode = getSettingsValue('header');
    if (this.mode !== mode || changed.has('zenMode')) {
      if (mode !== 'fixed') this.unpinnedMode = mode;
      this.mode = mode;
      this.resetVisibility();
    }
  }

  private readonly resetVisibility = () => {
    this.expanded =
      !this.narrow.matches &&
      !this.zenMode &&
      (this.mode === 'fixed' || this.mode === 'simple' || this.mode === 'scroll');
  };

  private readonly onScroll = () => {
    const y = window.scrollY;
    if (Math.abs(y - this.lastScroll) < 30 && y > 0) return;
    if (
      this.mode === 'scroll' &&
      !this.narrow.matches &&
      !this.zenMode &&
      !this.matches(':hover') &&
      !this.pageInput?.matches(':focus')
    ) {
      this.expanded = y < this.lastScroll || y <= 0;
    }
    this.lastScroll = y;
  };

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
    if (value && /^\d+$/.test(value)) goToPage(Number(value));
    this.pageInput?.blur();
  }

  private renderPages(manga: IManga) {
    const first = manga.begin ?? 1;
    const last = Math.max(first, manga.pages);
    const current = Math.max(first, Math.min(last, getAppStateValue('currentPage')));
    const shortcut = getSettingsValue('keybinds').GO_TO_PAGE?.join(' / ');
    return html`
      <form class="stepper" @submit=${this.submitPage}>
        <button type="button" ?disabled=${current <= first} aria-label=${t('PREVIOUS_PAGE')}
          title=${t('PREVIOUS_PAGE')} @click=${() => goToPage(current - 1)}>${IconChevronLeft}</button>
        <label class="counter">
          <small>${t('GO_TO_PAGE')}</small>
          <input id="PageNumber" inputmode="numeric" .value=${live(this.pageInputValue ?? String(current))}
            aria-label=${t('GO_TO_PAGE')} title=${shortcut || t('GO_TO_PAGE')}
            @focus=${(event: FocusEvent) => (event.currentTarget as HTMLInputElement).select()}
            @input=${this.handlePageInput} @blur=${this.resetPageInput} @keydown=${this.handlePageKeydown} />
          <span>/ ${last}</span>
        </label>
        <button type="button" ?disabled=${current >= last} aria-label=${t('NEXT_PAGE')}
          title=${t('NEXT_PAGE')} @click=${() => goToPage(current + 1)}>${IconChevronRight}</button>
      </form>
      ${
        getSettingsValue('navbar') !== 'disabled'
          ? html`
        <button class="row" aria-expanded=${this.thumbnailsOpen} @click=${this.toggleThumbnails}>
          ${IconCategory}${t('THUMBNAILS')}
        </button>`
          : nothing
      }
    `;
  }

  private renderView() {
    const zoom = getSettingsValue('zoomMode');
    const value = getSettingsValue('zoomValue');
    return html`
      <label class="row view">${IconLayoutDashboard}
        <select aria-label=${t('VIEW_MENU')} @change=${(event: Event) =>
          updateViewMode((event.currentTarget as HTMLSelectElement).value as ViewMode)()}>
          ${Object.entries(views).map(
            ([mode, label]) => html`
            <option value=${mode} .selected=${mode === getSettingsValue('viewMode')}>${t(label)}</option>`,
          )}
        </select>
      </label>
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
    const pinned = this.mode === 'fixed';
    return html`
      <button id="menu" ?hidden=${this.expanded} title=${t('FILE_MENU')} aria-label=${t('FILE_MENU')}
        aria-controls="sidebar" aria-expanded=${this.expanded}
        @pointerenter=${(e: PointerEvent) => {
          if (this.mode === 'hover' && e.pointerType === 'mouse') this.expanded = true;
        }}
        @click=${() => {
          this.expanded = true;
        }}>${IconMenu2}</button>
      <aside id="sidebar" ?hidden=${!this.expanded} aria-label=${t('READER_NAVIGATION')}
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
          <button title=${t('HEADER_FIXED')} aria-label=${t('HEADER_FIXED')} aria-pressed=${pinned}
            @click=${() => saveSettingsValue('header', pinned ? this.unpinnedMode : 'fixed')}>${IconPin}</button>
        </div>
        <h1>${IconBook}<span>${manga.title || 'Manga Online Viewer'}</span></h1>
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
          <button class="row" aria-pressed=${!getSettingsValue('hidePageControls')} @click=${buttonGlobalHideImageControls}>
            ${IconListNumbers}${t('TOGGLE_CONTROLS')}</button>
          <button class="row" @click=${buttonBookmarksOpen}>${IconBookmarks}${t('BOOKMARKS')}</button>
          <button class="row" ?disabled=${download !== 'available'} @click=${buttonStartDownload}>
            ${download === 'working' ? IconLoader2 : IconFileDownload}${t('DOWNLOAD_ZIP')}</button>
        </section>
        <section>
          <button class="row" @click=${buttonKeybindingsOpen}>${IconKeyboard}${t('KEYBINDINGS')}</button>
          <button class="row" @click=${buttonSettingsOpen}>${IconSettings}${t('SETTINGS')}</button>
        </section>
      </aside>
    `;
  }
}
