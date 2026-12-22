import { useStores } from '@nanostores/lit';
import { html, LitElement, nothing, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { createRef, type Ref, ref } from 'lit/directives/ref.js';
import { unsafeHTML } from 'lit-html/directives/unsafe-html.js';
import _ from 'lodash';
import {
  getAppStateValue,
  getLocaleString,
  getSettingsValue,
  locale,
  panelAppState,
  settings,
} from '../core/settings.ts';
import { parseShortcuts } from '../core/settingsHelpers.ts';
import { buttonPanelsClose, editKeybindings, saveKeybindings } from './events/panels.ts';
import './components/Drawer.ts';

import styles from './styles/keybindings.css?inline';

declare global {
  interface HTMLElementTagNameMap {
    'keybindings-panel': KeybindingsPanel;
  }
}

/**
 * Renders the keybindings panel as a Lit component.
 * This panel can switch between a read-only view and an editor for keybindings.
 * Its visibility is controlled by the `panel` property in the application state.
 */
@customElement('keybindings-panel')
@useStores(settings, locale, panelAppState)
export default class KeybindingsPanel extends LitElement {
  static readonly styles = unsafeCSS(styles);

  private readonly keybindsRefs: Record<string, Ref<HTMLInputElement>> = _.keys(
    getSettingsValue('keybinds'),
  ).reduce(
    (acc, key) => {
      acc[key] = createRef();
      return acc;
    },
    {} as Record<string, Ref<HTMLInputElement>>,
  );

  @state() private query = '';
  @state() private conflicts = new Set<string>();

  private group(action: string) {
    if (action.startsWith('VIEW_MODE_')) return 'SHORTCUT_VIEW';
    if (['ENLARGE', 'REDUCE', 'RESTORE', 'FIT_WIDTH', 'FIT_HEIGHT'].includes(action)) return 'ZOOM';
    if (['SCROLL_START', 'INCREASE_SPEED', 'DECREASE_SPEED'].includes(action))
      return 'SHORTCUT_SCROLL';
    if (['SETTINGS', 'TOGGLE_CONTROLS', 'TOGGLE_SIDEBAR'].includes(action)) return 'GENERAL';
    return 'READER_NAVIGATION';
  }

  private checkConflicts() {
    const owners = new Map<string, string>();
    const conflicts = new Set<string>();
    for (const [name, input] of Object.entries(this.keybindsRefs)) {
      for (const key of parseShortcuts(input.value?.value ?? '')) {
        const normalized = key.toLowerCase();
        const previous = owners.get(normalized);
        if (previous && previous !== name) {
          conflicts.add(previous);
          conflicts.add(name);
        }
        owners.set(normalized, name);
      }
    }
    this.conflicts = conflicts;
  }

  private keybindList(editor: boolean) {
    const bindings = getSettingsValue('keybinds');
    const query = this.query.trim().toLowerCase();
    const groups = _.groupBy(Object.keys(bindings), name => this.group(name));
    const display: Record<string, string> = {
      up: '↑',
      down: '↓',
      left: '←',
      right: '→',
      space: 'Space',
      backspace: 'Backspace',
      del: 'Del',
      num_decimal: 'Num .',
      num_add: 'Num +',
      num_subtract: 'Num −',
      num_divide: 'Num ÷',
      num_multiply: 'Num ×',
    };
    const entries = [
      'READER_NAVIGATION',
      'ZOOM',
      'SHORTCUT_VIEW',
      'SHORTCUT_SCROLL',
      'GENERAL',
    ].map(group => {
      const title = getLocaleString(group);
      const rows = (groups[group] ?? []).map(name => {
        const keys = bindings[name] ?? [];
        const label = getLocaleString(name);
        const caps = keys.map(key =>
          Object.hasOwn(display, key) ? display[key] : key.replace(/^num_/, 'Num '),
        );
        const show = [title, label, ...keys, ...caps].some(text =>
          text.toLowerCase().includes(query),
        );
        return {
          show,
          content: html`<div class="binding" ?hidden=${!show}>
          ${
            editor
              ? html`<label for=${name}>${label}</label>
            <input class="KeybindInput" id=${name} name=${name} value=${keys.join(' , ')}
              @input=${this.checkConflicts} ${ref(this.keybindsRefs[name])}/>
            ${this.conflicts.has(name) ? html`<small>${getLocaleString('SHORTCUT_CONFLICT')}</small>` : nothing}`
              : html`<span>${label}</span><span class="caps">${caps.length ? caps.map((key, i) => html`<kbd title=${keys[i]}>${key}</kbd>`) : '—'}</span>`
          }
        </div>`,
        };
      });
      return { title, rows, visible: rows.some(row => row.show) };
    });
    return html`${entries.map(
      ({ title, rows, visible }) => html`<section ?hidden=${!visible}>
       <h3>${title}</h3>${rows.map(row => row.content)}
    </section>`,
    )}
    ${entries.some(entry => entry.visible) ? nothing : html`<p role="status">${getLocaleString('NO_SHORTCUTS')}</p>`}`;
  }

  protected updated() {
    if (!getAppStateValue('panel').startsWith('keybindings')) this.query = '';
  }

  render() {
    const panel = getAppStateValue('panel');
    const isOpen = panel.startsWith('keybindings');
    const isEditor = panel === 'keybindingsEditor';
    return html`
      <mov-drawer
        id="KeybindingsPanel"
        ?open=${isOpen}
        placement="end"
        @close=${buttonPanelsClose}
      >
        <h2 slot="label"><mov-icon name="IconKeyboard" size="18px"></mov-icon>${getLocaleString('KEYBINDINGS')}</h2>
        ${
          isOpen
            ? html`
              <div
                class="controls"
                slot="header-actions"
              >
                ${
                  isEditor
                    ? html` <mov-button
                      id="SaveKeybindings"
                      type="button"
                      title="${getLocaleString('SAVE_KEYBINDS')}"
                      @click=${() => saveKeybindings(this.keybindsRefs)}
                    >
                      <mov-icon
                        name="IconDeviceFloppy"
                        size="16px"
                        slot="start"
                      ></mov-icon>
                      ${getLocaleString('BUTTON_SAVE')}
                    </mov-button>`
                    : html` <mov-button
                      id="EditKeybindings"
                      type="button"
                      title="${getLocaleString('EDIT_KEYBINDS')}"
                      @click=${async () => {
                        editKeybindings();
                        await this.updateComplete;
                        this.checkConflicts();
                      }}
                    >
                      <mov-icon
                        name="IconPencil"
                        size="16px"
                        slot="start"
                      ></mov-icon>
                      ${getLocaleString('BUTTON_EDIT')}
                    </mov-button>`
                }
              </div>
              <label class="shortcut-search">
                <mov-icon name="IconZoom" size="18px"></mov-icon>
                <input type="search" aria-label=${getLocaleString('FIND_SHORTCUT')}
                  placeholder=${getLocaleString('FIND_SHORTCUT')} .value=${this.query}
                  @input=${(event: Event) => {
                    this.query = (event.currentTarget as HTMLInputElement).value;
                  }} />
              </label>
              <div id="KeybindingsList">
                ${this.keybindList(isEditor)}
              </div>
              <div id="HotKeysRules">${unsafeHTML(getLocaleString('KEYBIND_RULES'))}</div>
            `
            : nothing
        }
      </mov-drawer>
    `;
  }
}
