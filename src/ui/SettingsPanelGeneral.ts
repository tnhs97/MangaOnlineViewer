/**
 * Stateless Settings tab fragment for settings scope (global vs. current hostname), `deviceMode`, and
 * `locale` selection.
 */
import { html } from 'lit';
import { getLocaleString, getSettingsValue, isSettingsLocal } from '../core/settings.ts';
import locales from '../locales/index.ts';
import { changeDeviceMode, changeLocale, changeSettingsScope } from './events/options.ts';

export default () => html`
  <label class="ControlLabel">
    <span><mov-icon name="IconWorldCog" size="18px"></mov-icon>${getLocaleString('SCOPE')}</span>
    <select @change=${changeSettingsScope}>
      <option value="false" ?selected=${!isSettingsLocal()}>${getLocaleString('GLOBAL')}</option>
      <option value="true" ?selected=${isSettingsLocal()}>${window.location.hostname}</option>
    </select>
  </label>
  <label class="ControlLabel">
    <span><mov-icon name="IconDeviceDesktop" size="18px"></mov-icon>${getLocaleString('DEVICE_MODE')}</span>
    <select @change=${changeDeviceMode}>
      ${['auto', 'desktop', 'tablet', 'mobile'].map(mode => html`<option value=${mode} ?selected=${getSettingsValue('deviceMode') === mode}>${getLocaleString(`DEVICE_MODE_${mode.toUpperCase()}`)}</option>`)}
    </select>
  </label>
  <label class="ControlLabel locale">
    <span><mov-icon name="IconKeyboard" size="18px"></mov-icon>${getLocaleString('LANGUAGE')}</span>
    <select id="locale" @change=${changeLocale}>
      ${locales.map(locale => html`<option value=${locale.ID} ?selected=${getSettingsValue('locale') === locale.ID}>${locale.NAME}</option>`)}
    </select>
  </label>
`;
