/**
 * Opens and closes reader panels/modals (`settings`, `keybindings`, `keybindingsEditor`, `gallery`,
 * `none`), saves edited shortcuts + rebinds `keybindings()`, and resets pointer zoom before opening gallery.
 */
import type { Ref } from 'lit/directives/ref.js';
import _ from 'lodash';
import { getAppStateValue, saveSettingsValue, setAppStateValue } from '../../core/settings.ts';
import { parseShortcuts } from '../../core/settingsHelpers.ts';
import keybindings from './keybindings.ts';
import { resetPointerZoom } from './pointerZoom.ts';

/**
 * Event handler to close any currently open panel by setting the application state.
 */
export function buttonPanelsClose() {
  setAppStateValue('panel', 'none');
}

/**
 * Event handler to open the settings panel.
 */
export function buttonSettingsOpen() {
  setAppStateValue('panel', 'settings');
}

/**
 * Event handler to open the keybindings panel in its default view mode.
 */
export function buttonKeybindingsOpen() {
  setAppStateValue('panel', 'keybindings');
}

/**
 * Saves the keybindings from the editor form to the application settings.
 * After saving, it switches the panel back to the keybindings view mode and re-initializes the keybinding listeners.
 */
export function saveKeybindings(keybindsRefs: Record<string, Ref<HTMLInputElement>>) {
  const newKeybinds: Record<string, string[] | undefined> = {};
  _.keys(keybindsRefs).forEach(id => {
    const element = keybindsRefs[id].value;
    if (element) {
      const keys = parseShortcuts(element.value);
      newKeybinds[id] = keys.length > 0 ? keys : undefined;
    }
  });
  saveSettingsValue('keybinds', newKeybinds);
  setAppStateValue('panel', 'keybindings');
  keybindings();
}

/**
 * Event handler to switch the keybindings panel to its editor mode.
 */
export function editKeybindings() {
  setAppStateValue('panel', 'keybindingsEditor');
}

/**
 * Opens the spread-aware Gallery overview modal on top of the active reading mode.
 */
export function openGalleryOverview() {
  resetPointerZoom({ animate: false });
  setAppStateValue('panel', 'gallery');
}

/**
 * Toggles the spread-aware Gallery overview modal open or closed.
 */
export function toggleGalleryOverview() {
  if (getAppStateValue('panel') === 'gallery') {
    setAppStateValue('panel', 'none');
  } else {
    openGalleryOverview();
  }
}
