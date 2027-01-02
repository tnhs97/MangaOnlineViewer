/**
 * Public state facade re-exporting persisted settings (`./settings/store.ts`), transient reader
 * state (`./settings/appState.ts`), and core settings helpers.
 * Preserves exact Nanostores initialization order: `store` -> `appState` -> dev logger ->
 * cross-tab GM listeners -> `window.MOVSettings` -> settings toast listener.
 */
import { logger } from '@nanostores/logger';
import type { ISettingsKey } from '../types/index.ts';
import { giveToWindow, logScriptVerbose } from '../utils/tampermonkey.ts';
import { appState } from './settings/appState.ts';
import {
  getSettingsDebugSnapshot,
  initSettingsStorageSync,
  initSettingsToastListener,
  settings,
} from './settings/store.ts';

export {
  appRenderState,
  appState,
  changeAppStateValue,
  changeImage,
  flushPendingImageChanges,
  getAppStateValue,
  getPageRef,
  headerAppState,
  imagesState,
  loadProgress,
  navbarAppState,
  panelAppState,
  queueImageChange,
  setAppStateValue,
  waitForManga,
} from './settings/appState.ts';
export {
  changeSettingsValue,
  getEffectiveDevice,
  getLocaleString,
  getPageNavigation,
  getSettingsValue,
  isBookmarked,
  isLocalSettingsAllowed,
  isSettingsLocal,
  locale,
  readerToolbarHeight,
  refreshSettings,
  resetSettings,
  savePageNavigation,
  saveSettingsValue,
  setSettingsValue,
  settings,
  toggleLocalSettings,
} from './settings/store.ts';
export {
  compareSettingsCustomizer,
  defaultSettings,
  haveSettingsChanged,
} from './settingsHelpers.ts';

if (import.meta.env.DEV) {
  logger({
    Settings: settings,
    AppState: appState,
  });
}

initSettingsStorageSync();

/**
 * A debug utility to log the current state of settings to the console.
 * @param {ISettingsKey | null} [key=null] - An optional settings key to inspect a specific value.
 */
export function showSettings<K extends ISettingsKey>(key: K | null = null): void {
  const snapshot = getSettingsDebugSnapshot(key);
  logScriptVerbose(
    'Current Settings (Local:',
    snapshot.isLocal,
    ') ',
    snapshot.current,
    '\nGlobal Settings',
    snapshot.global,
    '\nLocal Settings',
    snapshot.local,
    '\nAppState',
    appState.get(),
  );
}

giveToWindow('MOVSettings', showSettings);

initSettingsToastListener();
