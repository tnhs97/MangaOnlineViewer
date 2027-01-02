/**
 * `<mov-switch>` accessible `role="switch"` toggle supporting `graphical`/`textual` modes and emitting
 * `input`/`change` with `{ checked }`.
 */
import { css, html, LitElement, nothing, type TemplateResult } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

/**
 * Custom switch
 *
 * API is compatible with Web Awesome's wa-switch component (v3.3.1).
 *
 */
@customElement('mov-switch')
export class Switch extends LitElement {
  @property({ type: String }) name = '';
  @property({ type: String }) value = 'on';
  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true, attribute: 'default-checked' }) defaultChecked = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ type: String, reflect: true }) size: 'small' | 'medium' | 'large' = 'medium';
  @property({ type: String }) hint = '';
  @property({ type: String, reflect: true }) design: 'graphical' | 'textual' = 'graphical';
  @property({ type: String }) textOn = 'ON';
  @property({ type: String }) textOff = 'OFF';

  static readonly styles = css`
    :host {
      --switch-width: 2.75rem;
      --switch-height: 1.5rem;
      --knob-size: 1.125rem;
      display: inline-block;
    }

    :host([size='small']) {
      --switch-width: 2.5rem;
      --switch-height: 1.25rem;
      --knob-size: 16px;
    }

    :host([size='large']) {
      --switch-width: 4rem;
      --switch-height: 2rem;
      --knob-size: 1.75rem;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .label {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    input {
      position: absolute;
      opacity: 0;
      width: 1px;
      height: 1px;
      margin: 0;
      pointer-events: none;
    }

    .switch {
      display: inline-block;
      position: relative;
      width: var(--switch-width);
      height: var(--switch-height);
      border-radius: var(--switch-height);
      background-color: var(--theme-body-background, #2c2e33);
      border: 1px solid var(--theme-border-color, #495057);
      transition:
        background-color 0.2s ease,
        border-color 0.2s ease;
      cursor: pointer;
    }

    input:checked + .switch {
      background-color: var(--mov-color-fill-loud, #29487d);
      border-color: var(--mov-color-fill-loud, #29487d);
    }

    .switch.textual {
      background-color: var(--mov-color-on-loud);
      border-color: var(--mov-color-on-loud);
    }

    input:checked + .switch.textual {
      background-color: var(--mov-color-fill-loud);
      border-color: var(--mov-color-fill-loud);
    }

    input:disabled + .switch {
      background-color: #eee;
      border-color: #ccc;
      cursor: not-allowed;
    }

    .knob {
      position: absolute;
      top: 50%;
      left: 2px;
      transform: translateY(-50%);
      width: var(--knob-size);
      height: var(--knob-size);
      background-color: #fff;
      border-radius: 50%;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: bold;
      color: #333;
    }

    input:checked + .switch .knob {
      transform: translate(calc(var(--switch-width) - var(--knob-size) - 6px), -50%);
    }

    input:focus-visible + .switch {
      outline: 2px solid var(--mov-color-fill-loud, #29487d);
      outline-offset: 2px;
    }

    .icon {
      width: 16px;
      height: 16px;
      fill: none;
    }

    .text {
      font-size: 12px;
      font-weight: bold;
      color: #333;
    }

    .hint {
      font-size: 13px;
      opacity: 0.7;
      margin-top: 0.25rem;
    }
  `;

  private handleChange(event: Event) {
    if (!this.disabled) {
      this.checked = (event.target as HTMLInputElement).checked;
      this.dispatchEvent(
        new CustomEvent('change', {
          detail: {
            checked: this.checked,
          },
          bubbles: true,
          composed: true,
        }),
      );
      this.dispatchEvent(
        new CustomEvent('input', {
          detail: {
            checked: this.checked,
          },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  protected render() {
    const design = this.design.toLowerCase();
    let knobContent: TemplateResult<1> | typeof nothing = nothing;
    if (design !== 'graphical') {
      knobContent = html`<span class="text">${this.checked ? this.textOn : this.textOff}</span>`;
    }

    return html`
      <div class="base">
        <label class="label">
          <slot></slot>
          <input
            type="checkbox"
            role="switch"
            aria-checked="${this.checked}"
            .name="${this.name}"
            .value="${this.value}"
            .checked=${this.checked}
            ?disabled=${this.disabled}
            ?required=${this.required}
            @change=${this.handleChange}
          />
          <div
            class="${classMap({
              switch: true,
              [design]: true,
            })}"
          >
            <div class="knob">${knobContent}</div>
          </div>
        </label>
        <div class="hint">
          <slot name="hint">${this.hint}</slot>
        </div>
      </div>
    `;
  }
}
