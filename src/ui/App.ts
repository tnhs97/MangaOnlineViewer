import { useStores } from '@nanostores/lit';
import { css, html, LitElement, unsafeCSS } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import loadImages from '../core/Image.ts';
import {
  appRenderState,
  getAppStateValue,
  getPageNavigation,
  getSettingsValue,
  isBookmarked,
  locale,
  readerToolbarHeight,
  setAppStateValue,
  settings,
} from '../core/settings.ts';
import { isSpreadViewMode } from '../core/spreads.ts';
import { suppressCurrentPageSync } from './events/currentpage.ts';
import {
  consumePendingLayoutAnchorPage,
  getCurrentSpreadLayout,
  getLivePageElement,
  restoreStartPage,
} from './events/navigation.ts';
import events from './events.ts';
import Reader from './Reader.ts';
import cssStyles from './styles/index.ts';
import { themesCSS } from './themes.ts';
import './components/LoadingProgress.ts';
import './Startup.ts';
import type { IManga, LoadMode, ViewMode, ZoomMode } from '../types/index.ts';
import { cleanUpElement } from '../utils/cleanup.ts';
import { parsePageNumber } from '../utils/urls.ts';

/**
 * The root component for the MangaOnlineViewer application, rendered as `<manga-online-viewer>`.
 * This LitElement component orchestrates the entire UI. It subscribes to the global state stores
 * (`settings`, `locale`, `appState`) and renders the main layout, including the header, reader,
 * navigation, and various dialog panels. It is also responsible for applying the selected theme.
 */
@customElement('manga-online-viewer')
@useStores(settings, locale, appRenderState)
export default class App extends LitElement {
  static readonly styles = [css``, unsafeCSS(cssStyles)];

  @property({ type: String, reflect: true })
  loadMode: LoadMode = 'wait';

  @property({ type: Object })
  manga?: IManga;

  @state()
  private thumbnailsOpen = false;

  private lastSpreadContext?: {
    manga?: IManga;
    viewMode: ViewMode;
    signature: string;
  };

  private pendingSpreadAnchor?: {
    page: number;
    beforeTop: number;
    zoomMode: ZoomMode;
  };

  private readonly toggleZenMode = () => {
    const nextZenMode = !getAppStateValue('zenMode');
    setAppStateValue('zenMode', nextZenMode);
    if (nextZenMode) this.thumbnailsOpen = false;
  };

  protected willUpdate() {
    const manga = getAppStateValue('manga');
    const viewMode = getSettingsValue('viewMode');
    const zoomMode = getSettingsValue('zoomMode');

    if (manga && isSpreadViewMode(viewMode)) {
      const layout = getCurrentSpreadLayout();
      const signature = layout?.signature ?? '';
      const explicitAnchor = consumePendingLayoutAnchorPage();
      const sameChapterAndMode =
        this.lastSpreadContext !== undefined &&
        this.lastSpreadContext.manga === manga &&
        this.lastSpreadContext.viewMode === viewMode;

      if (sameChapterAndMode && this.lastSpreadContext?.signature !== signature) {
        const first = Math.max(1, manga.begin ?? 1);
        const last = Math.max(first, manga.pages);
        const activeScrollTarget = getAppStateValue('scrollToPage');
        const rawPage =
          explicitAnchor ??
          (activeScrollTarget && activeScrollTarget > 0
            ? activeScrollTarget
            : getAppStateValue('currentPage'));
        const anchorPage = Math.max(first, Math.min(last, rawPage > 0 ? rawPage : first));
        const el = getLivePageElement(anchorPage);
        if (el) {
          this.pendingSpreadAnchor = {
            page: anchorPage,
            beforeTop: activeScrollTarget ? 0 : el.getBoundingClientRect().top,
            zoomMode,
          };
        }
      }

      this.lastSpreadContext = { manga, viewMode, signature };
    } else {
      consumePendingLayoutAnchorPage();
      this.lastSpreadContext = undefined;
      this.pendingSpreadAnchor = undefined;
    }
  }

  protected updated() {
    if (!this.pendingSpreadAnchor) return;
    const { page, beforeTop, zoomMode } = this.pendingSpreadAnchor;
    this.pendingSpreadAnchor = undefined;

    const el = getLivePageElement(page);
    if (!el) return;

    const afterTop = el.getBoundingClientRect().top;
    const deltaY = afterTop - beforeTop;

    if (zoomMode === 'height' && Math.abs(beforeTop) <= 8) {
      if (Math.abs(afterTop) > 0.5) {
        suppressCurrentPageSync(150);
        window.scrollTo({
          top: Math.max(0, afterTop + window.scrollY),
          left: 0,
          behavior: 'instant',
        });
      }
    } else if (Math.abs(deltaY) > 0.5) {
      suppressCurrentPageSync(150);
      window.scrollBy({
        top: deltaY,
        behavior: 'instant',
      });
    }
  }

  async start(begin?: number, end?: number) {
    if (this.manga) {
      if (!document.documentElement.hasAttribute('mov')) {
        cleanUpElement(document.documentElement, document.head, document.body);
        document.documentElement.setAttribute('mov', '');
      }
      const effectiveBegin = begin ?? this.manga.begin ?? 1;
      const effectiveEnd = end ?? this.manga.pages;
      const sitePage =
        begin === undefined
          ? parsePageNumber(this.manga.getStartPage?.() ?? this.manga.startPage, effectiveEnd)
          : undefined;
      const startPage =
        sitePage && sitePage >= effectiveBegin && sitePage <= effectiveEnd
          ? sitePage
          : effectiveBegin;
      if (startPage > effectiveBegin) {
        try {
          if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
          }
        } catch {
          // Ignore restricted history contexts
        }
        setAppStateValue('currentPage', startPage);
        setAppStateValue('scrollToPage', startPage);
      } else {
        setAppStateValue('currentPage', startPage);
        window.scrollTo(0, 0);
      }
      setAppStateValue('manga', {
        ...this.manga,
        begin: effectiveBegin,
        pages: effectiveEnd,
        startPage,
      });
      if (startPage > effectiveBegin) {
        const liveViewer = document.querySelector<App>('manga-online-viewer') ?? this;
        await liveViewer.updateComplete;
        requestAnimationFrame(() => {
          restoreStartPage(startPage);
        });
      }
    }
  }

  /**
   * LitElement lifecycle hook, called after the component's first render.
   * It initializes global event listeners and registers the component's `shadowRoot`
   * in the application state, making it accessible to other parts of the application
   * that may need to interact with the DOM.
   */
  firstUpdated() {
    if (this.loadMode === 'always') this.start();
    events();
    loadImages();
  }

  /**
   * Renders the application's UI.
   * This includes applying the current theme and rendering the header, reader,
   * navigation bar, overlay, and all dialog panels.
   * @returns The rendered template.
   */
  render() {
    const manga = getAppStateValue('manga');
    const dialog = getAppStateValue('dialog');
    const zenMode = getAppStateValue('zenMode');
    const { screenEdgeArrows } = getPageNavigation();
    return html`
      <style>
        ${themesCSS()}
      </style>
      <div
        id="MangaOnlineViewer"
        class="${classMap({
          [getSettingsValue('colorScheme')]: true,
          hideControls: getSettingsValue('hidePageControls'),
          bookmarked: !!isBookmarked(),
          'zen-mode': zenMode,
          [getAppStateValue('device')]: true,
        })}"
        style="${styleMap({
          '--reader-toolbar-height': `${readerToolbarHeight}px`,
        })}"
        .locale="${getSettingsValue('locale')}"
      >
        ${
          manga
            ? html`<loading-progress></loading-progress>
                <reader-header
                .manga=${manga}
                .thumbnailsOpen=${this.thumbnailsOpen}
                @toggle-thumbnails=${() => {
                  this.thumbnailsOpen = !this.thumbnailsOpen;
                }}
                ?zenMode=${zenMode}
              ></reader-header>
              ${Reader(manga, this.toggleZenMode)}
              <navbar-thumbnails
                .mode=${getSettingsValue('navbar')}
                .showEdgeArrows=${screenEdgeArrows}
                .thumbnailsOpen=${this.thumbnailsOpen}
              ></navbar-thumbnails>
              <keybindings-panel></keybindings-panel>
              <bookmark-panel></bookmark-panel>
              <settings-panel></settings-panel>
              <moaqz-toaster dismissable></moaqz-toaster>`
            : html` <script-startup
              .mangaPages="${this.manga?.pages}"
              .getStartPage=${this.manga?.getStartPage}
              begin="${this.manga?.begin}"
              status="${this.loadMode === 'never' ? 'late-start-button' : 'initial-prompt'}"
              @start=${(e: CustomEvent) => {
                this.start(e.detail?.begin, e.detail?.end);
              }}
            ></script-startup>`
        }
        ${
          dialog
            ? html`
              <mov-dialog
                open
                .icon=${dialog.icon}
                @close=${() => setAppStateValue('dialog', null)}
              >
                <span slot="label">${dialog.title}</span>
                ${dialog.content} ${dialog.footer}
              </mov-dialog>
            `
            : ''
        }
      </div>
    `;
  }
}
