/**
 * `<settings-panel>` tabbed `mov-drawer` (`general`, `reader`, `navigation`, `all`) hiding desktop-only
 * controls via `.mobile` CSS rules and rendering tab fieldsets lazily only while open.
 */
import { useStores } from '@nanostores/lit';
import { css, html, LitElement, nothing, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import {
  getAppStateValue,
  getLocaleString,
  locale,
  panelAppState,
  resetSettings,
  settings,
} from '../core/settings.ts';
import { buttonPanelsClose } from './events/panels.ts';
import SettingsPanelGeneral from './SettingsPanelGeneral.ts';
import SettingsPanelLoading from './SettingsPanelLoading.ts';
import SettingsPanelNavigation from './SettingsPanelNavigation.ts';
import SettingsPanelOthers from './SettingsPanelOthers.ts';
import SettingsPanelTheme from './SettingsPanelTheme.ts';
import SettingsPanelZoom from './SettingsPanelZoom.ts';
import './components/Drawer.ts';
import styles from './styles/settings.css?inline';

declare global {
  interface HTMLElementTagNameMap {
    'settings-panel': SettingsPanel;
  }
}

/**
 * Renders the main settings panel as a LitElement component.
 * This panel serves as a container for various setting categories, each rendered as a separate fieldset.
 * Its visibility is reactively controlled by the `panel` property in the application state.
 */
@customElement('settings-panel')
@useStores(settings, locale, panelAppState)
export default class SettingsPanel extends LitElement {
  static readonly styles = [
    css`
      #SettingsPanel.mobile #SettingsPanelZoom,
      #SettingsPanel.mobile .fitIfOversize,
      #SettingsPanel.mobile .lazyLoadImages,
      #SettingsPanel.mobile .downloadZip,
      #SettingsPanel.mobile .minZoom,
      #SettingsPanel.mobile .zoomStep,
      #SettingsPanel.mobile .headerType,
      #SettingsPanel.mobile .autoScroll {
        display: none;
      }
    `,
    unsafeCSS(styles),
  ];

  @state()
  private activeTab: 'general' | 'reader' | 'navigation' | 'all' = 'general';

  render() {
    const isOpen = getAppStateValue('panel') === 'settings';
    const show = (tab: 'general' | 'reader' | 'navigation') =>
      this.activeTab === 'all' || this.activeTab === tab;
    const tabs: Array<{ id: 'general' | 'reader' | 'navigation' | 'all'; label: string }> = [
      { id: 'general', label: getLocaleString('GENERAL') },
      { id: 'reader', label: getLocaleString('ZOOM') },
      { id: 'navigation', label: getLocaleString('READER_NAVIGATION') },
      { id: 'all', label: 'All' },
    ];

    return html`
      <mov-drawer
        id="SettingsPanel"
        ?open=${isOpen}
        @close=${buttonPanelsClose}
        placement="end"
        class="${getAppStateValue('device')}"
      >
        <h2 slot="label"><mov-icon name="IconSettings" size="18px"></mov-icon>${getLocaleString('SETTINGS')}</h2>
        ${
          isOpen
            ? html`
              <div
                class="settings-tabs"
                role="tablist"
                aria-label="${getLocaleString('SETTINGS')}"
              >
                ${tabs.map(
                  tab => html`
                    <button
                      type="button"
                      role="tab"
                      class="settings-tab ${this.activeTab === tab.id ? 'active' : ''}"
                      aria-selected="${this.activeTab === tab.id}"
                      @click=${() => {
                        this.activeTab = tab.id;
                      }}
                    >
                      ${tab.label}
                    </button>
                  `,
                )}
              </div>
              <div class="content">
                ${
                  show('general')
                    ? html`
                      <fieldset id="SettingsPanelGeneral">
                        <legend>${getLocaleString('GENERAL')}</legend>
                        ${SettingsPanelGeneral()}
                      </fieldset>
                      <fieldset id="SettingsPanelTheme">
                        <legend>${getLocaleString('THEME')}</legend>
                        ${SettingsPanelTheme()}
                      </fieldset>
                    `
                    : nothing
                }
                ${
                  show('reader')
                    ? html`
                      <fieldset id="SettingsPanelLoading">
                        <legend>${getLocaleString('LOADING')}</legend>
                        ${SettingsPanelLoading()}
                      </fieldset>
                      <fieldset id="SettingsPanelZoom">
                        <legend>${getLocaleString('ZOOM')}</legend>
                        ${SettingsPanelZoom()}
                      </fieldset>
                    `
                    : nothing
                }
                ${
                  show('navigation')
                    ? html`
                      <fieldset id="SettingsPanelNavigation">
                        <legend>${getLocaleString('READER_NAVIGATION')}</legend>
                        ${SettingsPanelNavigation()}
                      </fieldset>
                      <fieldset id="SettingsPanelOthers">
                        <legend>${getLocaleString('OTHERS')}</legend>
                        ${SettingsPanelOthers()}
                      </fieldset>
                    `
                    : nothing
                }
                <mov-button
                  id="ResetSettings"
                  appearance="filled"
                  @click="${resetSettings}"
                  title="${getLocaleString('BUTTON_RESET_SETTINGS')}"
                >
                  <mov-icon
                    name="IconSettingsOff"
                    size="18px"
                    slot="start"
                  ></mov-icon>
                  ${getLocaleString('BUTTON_RESET_SETTINGS')}
                </mov-button>
              </div>
            `
            : nothing
        }
      </mov-drawer>
    `;
  }
}
