import { html } from 'lit';
import {
  getLocaleString,
  getPageNavigation,
  getSettingsValue,
  savePageNavigation,
} from '../core/settings.ts';
import { changeNavbarType } from './events/options.ts';

export default function SettingsPanelNavigation() {
  const { pageSlider, screenEdgeArrows } = getPageNavigation();
  return html`
    <div class="ControlLabel">
      ${getLocaleString('THUMBNAILS')}
      <segmented-control
        .value=${getSettingsValue('navbar')}
        @change=${changeNavbarType}
        labelPosition="bottom"
      >
        <segmented-control-option
          value="bottom"
          label=${getLocaleString('NAVBAR_BOTTOM')}
          icon="layout-bottombar"
        ></segmented-control-option>
        <segmented-control-option
          value="left"
          label=${getLocaleString('NAVBAR_LEFT')}
          icon="layout-sidebar"
        ></segmented-control-option>
        <segmented-control-option
          value="right"
          label=${getLocaleString('NAVBAR_RIGHT')}
          icon="layout-sidebar-right"
        ></segmented-control-option>
        <segmented-control-option
          value="disabled"
          label=${getLocaleString('THUMBNAILS_OFF')}
          icon="x"
        ></segmented-control-option>
      </segmented-control>
    </div>
    <label class="ControlLabel">
      ${getLocaleString('PAGE_SLIDER')}
      <input
        type="checkbox"
        role="switch"
        name="pageSlider"
        .checked=${pageSlider}
        @change=${(event: Event) =>
          savePageNavigation(
            (event.currentTarget as HTMLInputElement).checked,
            getPageNavigation().screenEdgeArrows,
          )}
      />
    </label>
    <label class="ControlLabel">
      ${getLocaleString('SCREEN_EDGE_ARROWS')}
      <input
        type="checkbox"
        role="switch"
        name="screenEdgeArrows"
        .checked=${screenEdgeArrows}
        @change=${(event: Event) =>
          savePageNavigation(
            getPageNavigation().pageSlider,
            (event.currentTarget as HTMLInputElement).checked,
          )}
      />
    </label>
  `;
}
