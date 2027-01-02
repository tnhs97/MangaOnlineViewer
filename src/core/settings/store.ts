/**
 * Persisted global and site-local reader settings backed by Nanostores and GM storage.
 * Keeps `locale`, `bookmarks`, and `keybinds` global even when site-local scope is active,
 * and exposes `initSettingsStorageSync` / `initSettingsToastListener` so `src/core/settings.ts`
 * preserves exact mount and cross-tab listener initialization order.
 */
import _ from 'lodash';
import { computed, map } from 'nanostores';
import locales from '../../locales/index.ts';
import {
  type Device,
  type DeviceMode,
  type IBookmark,
  type ILocale,
  type ILocaleKey,
  type ISettings,
  type ISettingsKey,
  isKey,
} from '../../types/index.ts';
import { toast } from '../../ui/components/Toast.ts';
import { isNothing } from '../../utils/checks.ts';
import diffObj from '../../utils/diffObj.ts';
import {
  getDevice,
  getGlobalSettings,
  getLocalSettings,
  isMobile,
  isStandalone,
  logScript,
  removeValueGM,
  saveGlobalSettings,
  saveLocalSettings,
  settingsChangeListener,
} from '../../utils/tampermonkey.ts';
import {
  buildDefaultSettings,
  haveSettingsChanged,
  mergeGlobalSettings,
  normalizeViewMode,
} from '../settingsHelpers.ts';

function getDefault(global = true): ISettings {
  return buildDefaultSettings({ global, mobile: isMobile(), standalone: isStandalone() });
}

function loadGlobalSettings(saved: Partial<ISettings>): ISettings {
  return mergeGlobalSettings(saved, getDefault());
}

// Raw settings objects, loaded from Tampermonkey's storage.
let globalSettings: ISettings = loadGlobalSettings(getGlobalSettings(getDefault()));
let localSettings: ISettings = (() => {
  const defaults = getDefault(false);
  const merged = _.defaultsDeep(getLocalSettings(defaults), defaults);
  merged.viewMode = normalizeViewMode(merged.viewMode, defaults.viewMode);
  return merged;
})();

/**
 * Checks if site-specific (local) settings are currently enabled and active.
 * @returns {boolean} True if local settings are enabled, false otherwise.
 */
export const isSettingsLocal = (): boolean => localSettings?.enabled === true;

export const isLocalSettingsAllowed = (key: ISettingsKey) =>
  isSettingsLocal() && !['locale', 'bookmarks', 'keybinds'].includes(key);

/**
 * The reactive store for all settings. It holds either global or local settings based on the current mode.
 * Components should subscribe to this store to react to settings changes.
 * @type {import('nanostores').MapStore<ISettings>}
 */
export const settings = map<ISettings>(
  isSettingsLocal()
    ? {
        ...localSettings,
        locale: globalSettings.locale,
        keybinds: globalSettings.keybinds,
        bookmarks: globalSettings.bookmarks,
      }
    : globalSettings,
);

const localesById = new Map<string, ILocale>(locales.map(l => [l.ID, l]));

/**
 * A computed store that provides the currently selected locale object based on the `locale` setting.
 * @type {import('nanostores').ComputedStore<ILocale>}
 */
export const locale = computed(
  settings,
  (current): ILocale => localesById.get(current.locale) ?? locales[1],
);

/**
 * Computes the effective device type based on the `deviceMode` setting.
 * If the setting is 'auto', the device is detected automatically; otherwise, the forced value is used.
 * @param {DeviceMode} [mode] - The device mode setting. Defaults to the current setting value.
 * @returns {Device} The effective device type.
 */
export function getEffectiveDevice(mode: DeviceMode = getSettingsValue('deviceMode')): Device {
  if (mode === 'auto') return getDevice();
  return mode;
}

/**
 * Refreshes the reactive `settings` store with the latest values from the raw settings objects.
 * Call this after a change is made to `globalSettings` or `localSettings` to propagate the change.
 * @param {ISettingsKey} [key] - If provided, refreshes only a single key. Otherwise, refreshes the entire object.
 */
function setSettingsStoreKey<K extends ISettingsKey>(key: K, value: ISettings[K]): void {
  (settings.setKey as (k: ISettingsKey, v: ISettings[ISettingsKey]) => void)(key, value);
}

export function refreshSettings<K extends ISettingsKey>(key?: K): void {
  if (key) {
    const newVal = isLocalSettingsAllowed(key) ? localSettings[key] : globalSettings[key];
    const currentVal = settings.get()?.[key];
    // Pass the key to the comparison function
    if (haveSettingsChanged(currentVal, newVal, key)) {
      setSettingsStoreKey(key, newVal);
      logScript('Refreshed Settings', key, newVal);
    }
    return;
  }
  for (const key in settings.get()) {
    const currentObj = settings.get()[key as ISettingsKey];
    const newObj = isLocalSettingsAllowed(key as ISettingsKey)
      ? localSettings[key as ISettingsKey]
      : globalSettings[key as ISettingsKey];
    if (haveSettingsChanged(currentObj, newObj)) {
      settings.setKey(key as ISettingsKey, newObj);
    }
  }
  logScript('Refreshed All Settings');
}

/**
 * Synchronization callback for when global settings are changed in another tab.
 * @param {Partial<ISettings>} newValue - The new settings value from storage.
 */
function syncGlobalSettings(newValue: Partial<ISettings>): void {
  const newSettings = loadGlobalSettings(newValue);
  const diff = globalSettings ? diffObj(newSettings, globalSettings) : newSettings;
  if (!isNothing(diff)) {
    logScript('Imported Global Settings', diff);
    globalSettings = newSettings;
    for (const key in diff) {
      refreshSettings(key as ISettingsKey);
    }
  }
}

/**
 * Synchronization callback for when local settings are changed in another tab.
 * @param {Partial<ISettings>} newValue - The new settings value from storage.
 */
function syncLocalSettings(newValue: Partial<ISettings>): void {
  const defaults = getDefault(false);
  const newSettings = _.defaultsDeep(newValue, defaults);
  newSettings.viewMode = normalizeViewMode(newSettings.viewMode, defaults.viewMode);
  const diff = localSettings ? diffObj(newSettings, localSettings) : newSettings;
  if (!isNothing(diff)) {
    logScript('Imported Local Settings', diff);
    localSettings = newSettings;
    for (const key in diff) {
      refreshSettings(key as ISettingsKey);
    }
  }
}

/**
 * Gets the effective value for a setting from the reactive store.
 * This respects whether local or global settings are currently active.
 * @template K
 * @param {K} key - The key of the setting to retrieve.
 * @returns {ISettings[K]} The effective value of the setting.
 */
export function getSettingsValue<K extends ISettingsKey>(key: K): ISettings[K] {
  return settings.get()?.[key];
}

/**
 * Sets a single setting value in the reactive `settings` store. This change is NOT persisted to storage.
 * @template K
 * @param {K} key - The key of the setting to update.
 * @param {ISettings[K]} value - The new value for the setting.
 */
export function setSettingsValue<K extends ISettingsKey>(key: K, value: ISettings[K]): void {
  const current = settings.get()?.[key];
  // Pass the key to the comparison function
  if (!haveSettingsChanged(current, value, key)) return;
  setSettingsStoreKey(key, value);
}

/**
 * Saves a single setting value by its key and persists the change to Tampermonkey's storage.
 * @template K
 * @param {K} key - The key of the setting to update.
 * @param {ISettings[K]} value - The new value for the setting.
 */
export function saveSettingsValue<K extends ISettingsKey>(key: K, value: ISettings[K]): void {
  const currentEffective = getSettingsValue(key);
  // Pass the key to the comparison function
  if (!haveSettingsChanged(currentEffective, value, key)) return;
  setSettingsStoreKey(key, value);
  if (isLocalSettingsAllowed(key)) {
    localSettings[key] = value;
    saveLocalSettings(diffObj(localSettings, getDefault(false)));
  } else {
    globalSettings[key] = value;
    saveGlobalSettings(diffObj(globalSettings, getDefault()));
  }
}

/**
 * Updates a single setting value using a function and persists the change.
 * @template K
 * @param {K} key - The key of the setting to update.
 * @param {(value: ISettings[K]) => ISettings[K]} fn - A function that receives the current value and returns the new value.
 */
export function changeSettingsValue<K extends ISettingsKey>(
  key: K,
  fn: (value: ISettings[K]) => ISettings[K],
): void {
  const oldValue = getSettingsValue(key);
  const newValue = fn(oldValue);
  setSettingsValue(key, newValue);
}

/**
 * Gets a translated string from the current locale.
 * @param {ILocaleKey | string} name - The key of the string to get.
 * @returns {string} The translated string, or a placeholder if not found.
 */
export function getLocaleString<K extends ILocaleKey>(name: K | string): string {
  const currentLocale = locale.get();
  if (isKey(currentLocale, name)) return currentLocale?.[name] ?? locales[1]?.[name];
  return `##MISSING_STRING_${name}##`;
}

/**
 * Enables or disables site-specific (local) settings.
 * @param {boolean} [activate=false] - Whether to activate or deactivate local settings.
 * @returns {boolean} The new state of local settings (true if enabled, false otherwise).
 */
export function toggleLocalSettings(activate: boolean = false): boolean {
  localSettings.enabled = activate;
  saveLocalSettings(diffObj(localSettings, getDefault(false)));
  logScript('Local Settings ', activate ? 'Enabled' : 'Disabled');
  toast.info({
    title: `Changed Settings to`,
    description: isSettingsLocal() ? 'Local' : 'Global',
    duration: 2000,
  });
  return isSettingsLocal();
}

/**
 * Resets the settings (either local or global) to their default values.
 */
export function resetSettings(): void {
  if (isSettingsLocal()) {
    removeValueGM(location.hostname);
    localSettings = getDefault(false);
    toggleLocalSettings(false);
  } else {
    removeValueGM('settings');
    globalSettings = getDefault();
    refreshSettings();
  }
  logScript('Settings Reset');
}

let cachedBookmarksRef: IBookmark[] | undefined;
let cachedBookmarksMap = new Map<string, number>();

/**
 * Checks if a URL is bookmarked.
 * @param {string} [url=window.location.href] - The URL to check.
 * @returns {number | undefined} The bookmarked page number, or undefined if not bookmarked.
 */
export function isBookmarked(url: string = location.href): number | undefined {
  const bookmarks = getSettingsValue('bookmarks');
  if (bookmarks !== cachedBookmarksRef) {
    cachedBookmarksRef = bookmarks;
    cachedBookmarksMap = new Map(bookmarks.map(el => [el.url, el.page]));
  }
  return cachedBookmarksMap.get(url);
}

/**
 * Internal snapshot helper for `showSettings` in `src/core/settings.ts`.
 * @internal
 */
export function getSettingsDebugSnapshot<K extends ISettingsKey>(key: K | null) {
  return {
    isLocal: isSettingsLocal(),
    current: key ? settings.get()[key] : settings.get(),
    global: key ? globalSettings[key] : globalSettings,
    local: key ? localSettings[key] : localSettings,
  };
}

export const readerToolbarHeight = 52;

// Keep the stored pagination modes compatible with existing global and site settings.
export function getPageNavigation() {
  const mode = getSettingsValue('pagination');
  return {
    pageSlider: mode === 'slider' || mode === 'both',
    screenEdgeArrows: mode === 'side-arrows' || mode === 'both',
  };
}

export function savePageNavigation(pageSlider: boolean, screenEdgeArrows: boolean) {
  const mode = pageSlider
    ? screenEdgeArrows
      ? 'both'
      : 'slider'
    : screenEdgeArrows
      ? 'side-arrows'
      : 'disabled';
  saveSettingsValue('pagination', mode);
}

const changedSettings = (
  newSettings: Readonly<ISettings>,
  oldSettings: Readonly<ISettings> | undefined,
  changedKey?: keyof ISettings,
) => {
  if (changedKey && oldSettings && !['bookmarks', 'zoomValue'].includes(changedKey)) {
    const oldValue = oldSettings[changedKey];
    const newValue = newSettings[changedKey];
    toast.info({
      title: `${changedKey} Changed`,
      description: `from ${JSON.stringify(oldValue)} to ${JSON.stringify(newValue)}`,
      duration: 2000,
    });
  }
};

/**
 * Registers cross-tab GM storage listeners for global and site-local settings.
 * @internal
 */
export function initSettingsStorageSync(): void {
  settingsChangeListener(_.debounce(syncGlobalSettings, 300), 'settings');
  settingsChangeListener(_.debounce(syncLocalSettings, 300), location.hostname);
}

/**
 * Attaches the debounced toast listener to the reactive `settings` store.
 * @internal
 */
export function initSettingsToastListener(): void {
  settings.listen(_.debounce(changedSettings, 300));
}
