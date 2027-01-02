/**
 * Stateless Settings tab fragment for the `screenEdgeArrows` toggle persisted via `savePageNavigation`.
 */
import { html } from 'lit';
import { getLocaleString, getPageNavigation, savePageNavigation } from '../core/settings.ts';

export default function SettingsPanelNavigation() {
  const { screenEdgeArrows } = getPageNavigation();
  return html`
    <div class="ControlLabel">
      ${getLocaleString('SCREEN_EDGE_ARROWS')}
      <mov-switch
        name="screenEdgeArrows"
        ?checked=${screenEdgeArrows}
        @change=${(event: CustomEvent<{ checked: boolean }>) =>
          savePageNavigation(getPageNavigation().pageSlider, event.detail.checked)}
      ></mov-switch>
    </div>
  `;
}
