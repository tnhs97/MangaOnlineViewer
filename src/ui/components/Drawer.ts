/**
 * `<mov-drawer>` slide-over `<dialog>` (`top`/`end`/`bottom`/`start`) with window `Escape` handling
 * while open, `light-dismiss`, and a 300ms close animation buffer.
 */
import { css, html, LitElement, type PropertyValueMap } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { IconX } from '../icons/index.ts';

declare global {
  interface HTMLElementTagNameMap {
    'mov-drawer': Drawer;
  }
}

/**
 * A side drawer component.
 *
 * API is compatible with Web Awesome's wa-drawer component (v3.3.1).
 *
 * @element mov-drawer
 * @fires open - Dispatched when the drawer begins to open.
 * @fires close - Dispatched when the drawer has closed.
 *
 * @attr {boolean} open - Reflects the open/closed state of the drawer.
 * @attr {'start' | 'end'} placement - The side from which the drawer appears. 'start' is left, 'end' is right. Defaults to 'end'.
 *
 * @slot - The main content to display inside the drawer.
 * @slot header - Content for the drawer's header.
 * @slot header-actions - Content for an optional action item, positioned opposite the close button.
 */
@customElement('mov-drawer')
export default class Drawer extends LitElement {
  static readonly styles = css`
    :host {
      --panel-overlay-transition: opacity linear 0.25s;
      --panel-overlay-opacity: 0.5;
      --panel-z-index: 1000;
      --panel-transition: var(--sidebar-transition, transform 0.25s ease-out);
    }

    .backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background-color: rgba(0, 0, 0, 0.72);
      backdrop-filter: blur(4px);
      opacity: 0;
      transition: var(--panel-overlay-transition);
      z-index: var(--panel-z-index);
    }

    :host([open]) .backdrop {
      display: block;
      opacity: var(--panel-overlay-opacity);
    }

    dialog {
      all: unset;
      background-color: var(--theme-background-color, #fff);
      color: var(--theme-text-color, #000);
      z-index: calc(var(--panel-z-index) + 1);
      position: fixed;
      box-shadow: 0 0 25px rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      visibility: hidden;
      max-width: 100vw;
      max-height: 100vh;
      width: var(--sidebar-width, min(380px, 92vw));
      top: 0;
      bottom: 0;
      height: 100%;
      transition: var(--panel-transition);
    }

    :host([open]) dialog,
    .closing {
      visibility: visible;
    }

    /* Header Styles */
    .header-bar {
      display: flex;
      align-items: center;
      padding: 0 12px;
      min-height:66px;
      flex-shrink: 0;
    }
    .action-item {
      order: 1;
    }
    .header-content {
      order: 2;
      flex-grow: 1;
      text-align: start;
      min-width:0;
    }
    ::slotted(h2) {
      display:flex;
      align-items:center;
      gap:8px;
      margin:0;
      font:600 17px/1.25 Inter,system-ui,sans-serif;
      overflow-wrap:anywhere;
    }
    .close-button-container {
      order: 3;
      display: flex;
      justify-content: flex-end;
    }
    .action-item,
    .close-button-container {
      min-width: 40px;
    }
    .close-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 8px;
      background: transparent;
      border: 1px solid transparent;
      cursor: pointer;
      padding: 0;
      color: var(--theme-muted-text-color, inherit);
      transition:
        background-color 140ms ease,
        color 140ms ease;
    }
    .close-button:hover {
      background-color: color-mix(in srgb, var(--theme-text-color, #fff) 10%, transparent);
      color: var(--theme-text-color, inherit);
    }
    .close-button:focus-visible {
      outline: 2px solid var(--mov-color-fill-loud, #29487d);
      outline-offset: 2px;
    }
    .close-button svg {
      width: 20px;
      height: 20px;
    }
    .content-slot {
      display: block;
      padding: 0 13px 16px;
      scrollbar-width: thin;
      font:500 14px/1.4 Inter,system-ui,sans-serif;
      overflow-y: auto;
      flex-grow: 1;
    }

    :host([placement='start']) dialog {
      left: 0;
      transform: translateX(-100%);
    }
    :host([placement='end']) dialog {
      right: 0;
      transform: translateX(100%);
    }
    :host([placement='top']) dialog {
      top: 0;
      left: 0;
      width: 100%;
      height: auto;
      transform: translateY(-100%);
    }
    :host([placement='bottom']) dialog {
      bottom: 0;
      left: 0;
      width: 100%;
      height: auto;
      top: auto;
      transform: translateY(100%);
    }
    :host([open]) dialog {
      transform: none;
    }
    :host([placement='end']) .action-item {
      order: 3;
    }
    :host([placement='end']) .header-content {
      order: 2;
    }
    :host([placement='end']) .close-button-container {
      order: 1;
      justify-content: flex-start;
    }
    .footer-slot {
      display: block;
      padding: 1rem;
      border-top: 1px solid var(--theme-border-color, #e0e0e0);
    }
  `;

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: String, reflect: true }) placement: 'top' | 'end' | 'bottom' | 'start' = 'end';
  @property({ type: String, reflect: true }) label = '';
  @property({ type: Boolean, reflect: true, attribute: 'without-header' }) withoutHeader = false;
  @property({ type: Boolean, reflect: true, attribute: 'light-dismiss' }) lightDismiss = true;

  @query('dialog')
  private readonly dialog!: HTMLDialogElement;

  private readonly handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.open && this.lightDismiss) {
      e.preventDefault();
      this.close();
    }
  };

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.handleKeydown);
  }

  close() {
    this.open = false;
  }

  private handleCancel(e: Event) {
    e.preventDefault();
    this.close();
  }

  private handleBackdropClick() {
    if (this.lightDismiss) {
      this.close();
    }
  }

  private handleClick(event: MouseEvent) {
    if (this.lightDismiss && event.target === this.dialog) {
      this.close();
    }
  }

  protected updated(changedProperties: PropertyValueMap<this>): void {
    if (changedProperties.has('open')) {
      if (this.open) {
        window.addEventListener('keydown', this.handleKeydown);
        this.dialog.classList.remove('closing');
        this.dialog.show();
        this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
        this.dispatchEvent(new CustomEvent('wa-show', { bubbles: true, composed: true }));
        // Wait for animations to finish before dispatching after-show.
        setTimeout(() => {
          this.dispatchEvent(new CustomEvent('wa-after-show', { bubbles: true, composed: true }));
        }, 250);
      } else if (changedProperties.get('open') === true) {
        window.removeEventListener('keydown', this.handleKeydown);
        this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
        this.dispatchEvent(new CustomEvent('wa-hide', { bubbles: true, composed: true }));
        this.dialog.classList.add('closing');
        // Wait for animations to finish before closing the dialog.
        // The longest animation is 250ms, so 300ms is a safe buffer.
        setTimeout(() => {
          this.dialog.classList.remove('closing');
          if (this.dialog.open) {
            this.dialog.close();
          }
          this.dispatchEvent(new CustomEvent('wa-after-hide', { bubbles: true, composed: true }));
        }, 300);
      }
    }
  }

  render() {
    return html`
      <div
        class="backdrop"
        @click=${this.handleBackdropClick}
      ></div>
      <dialog
        part="dialog"
        @cancel=${this.handleCancel}
        @click=${this.handleClick}
      >
        ${
          !this.withoutHeader
            ? html`
          <div
            class="header-bar"
            part="header-bar"
          >
            <div class="action-item">
              <slot name="header-actions"></slot>
            </div>
            <div class="header-content" part="title">
              <slot name="label">${this.label}</slot>
            </div>
            <div
              class="close-button-container"
              part="close-button-container"
            >
              <button
                class="close-button"
                part="close-button"
                @click=${this.close}
                aria-label="Close"
              >
                ${IconX}
              </button>
            </div>
          </div>
        `
            : ''
        }
        <slot class="content-slot" part="body"></slot>
        <slot name="footer" class="footer-slot" part="footer"></slot>
      </dialog>
    `;
  }
}
