import { logger } from '@nanostores/logger';
import { createRef, type Ref } from 'lit/directives/ref.js';
import _ from 'lodash';
import { atom, computed, map } from 'nanostores';
import locales from '../locales/index.ts';
import {
  type Device,
  type DeviceMode,
  type IApp,
  type IBookmark,
  type ILocale,
  type ILocaleKey,
  type ISettings,
  type ISettingsKey,
  isKey,
  type Page,
} from '../types/index.ts';
import { toast } from '../ui/components/Toast.ts';
import { isNothing } from '../utils/checks.ts';
import diffObj from '../utils/diffObj.ts';
import {
  getDevice,
  getGlobalSettings,
  getLocalSettings,
  giveToWindow,
  isMobile,
  isStandalone,
  logScript,
  logScriptVerbose,
  removeValueGM,
  saveGlobalSettings,
  saveLocalSettings,
  settingsChangeListener,
} from '../utils/tampermonkey.ts';

/**
 * Default settings for the script.
 * @type {ISettings}
 */
export const defaultSettings: ISettings = {
  bookmarks: [],
  colorScheme: 'dark',
  deviceMode: 'auto',
  downloadZip: false,
  enabled: false,
  fitWidthIfOversize: true,
  header: 'scroll',
  hidePageControls: false,
  lazyLoadImages: false,
  lazyStart: 50,
  loadMode: 'wait',
  locale: 'en_US',
  maxReload: 5,
  minZoom: 30,
  navbar: 'bottom',
  pagination: 'disabled',
  scrollHeight: 25,
  theme: '#29487D',
  loadSpeed: 'Extreme',
  viewMode: 'WebComic',
  zoomMode: 'percent',
  zoomStep: 30,
  zoomValue: 100,
  keybinds: {
    SCROLL_UP: ['up', 'W', 'num_8'],
    SCROLL_DOWN: ['down', 'S', 'num_2'],
    RETURN_CHAPTER_LIST: ['backspace', 'del', 'num_decimal'],
    ENLARGE: ['-', 'num_add', 'E'],
    REDUCE: ['=', 'num_subtract', 'Q'],
    RESTORE: ['9', 'num_divide', 'R'],
    FIT_WIDTH: ['0', 'num_multiply', 'F'],
    FIT_HEIGHT: ['H', 'num_0'],
    SETTINGS: ['num_divide', 'num_5', 'X'],
    VIEW_MODE_WEBCOMIC: ['C'],
    VIEW_MODE_VERTICAL: ['V'],
    VIEW_MODE_LEFT: ['N'],
    VIEW_MODE_RIGHT: ['B'],
    VIEW_MODE_GALLERY: ['G'],
    SCROLL_START: ['space'],
    INCREASE_SPEED: ['.'],
    DECREASE_SPEED: [','],
    TOGGLE_CONTROLS: ['L'],
    TOGGLE_SIDEBAR: ['M'],
    GO_TO_PAGE: ['P'],
  },
};

/**
 * Settings overrides for mobile devices.
 * @type {Partial<ISettings>}
 */
const mobileSettings: Partial<ISettings> = {
  lazyLoadImages: true,
  fitWidthIfOversize: true,
  navbar: 'disabled',
  viewMode: 'WebComic',
  header: 'scroll',
  hidePageControls: true,
  pagination: 'disabled',
};

/**
 * Settings overrides for standalone mode.
 * @type {Partial<ISettings>}
 */
const standaloneSettings: Partial<ISettings> = {
  loadSpeed: 'All',
  lazyLoadImages: false,
  downloadZip: false,
  theme: 'oklch(44.6% 0.043 257.281)',
};

/**
 * Generates the default settings object based on the device type (mobile/desktop) and scope (global/local).
 * @param {boolean} [global=true] - Whether to get the global or local default settings.
 * @returns {ISettings} The default settings object.
 */
function getDefault(global = true): ISettings {
  const baseSettings = { ...defaultSettings, theme: global ? '#29487D' : '#004526' };
  let mergedSettings = isMobile() ? _.defaultsDeep(mobileSettings, baseSettings) : baseSettings;
  if (isStandalone()) {
    mergedSettings = _.defaultsDeep(standaloneSettings, mergedSettings);
  }
  return mergedSettings;
}

/**
 * A customizer function for Lodash's isEqualWith to handle specific
 * comparison logic for ISettings objects.
 *
 * It specifically handles the 'bookmarks' array and the `keybinds` object,
 * comparing their contents regardless of their order.
 *
 * @param value The value from the first object.
 * @param other The value from the second object.
 * @param key The key of the property being compared.
 * @returns A boolean if a custom comparison is made, or undefined to
 * let Lodash's default comparison take over.
 */
function areBookmarksEqual(value: IBookmark[], other: IBookmark[]): boolean | undefined {
  if (Array.isArray(value) && Array.isArray(other)) {
    if (value.length !== other.length) {
      return false;
    }
    const getBookmarkSortKey = (b: IBookmark) => `${b.url}-${b.date}`;
    const sortedValue = [...value].sort((a, b) =>
      getBookmarkSortKey(a).localeCompare(getBookmarkSortKey(b)),
    );
    const sortedOther = [...other].sort((a, b) =>
      getBookmarkSortKey(a).localeCompare(getBookmarkSortKey(b)),
    );
    return _.isEqual(sortedValue, sortedOther);
  }
  return undefined;
}

function areKeybindsEqual(
  value: Record<string, string[] | undefined>,
  other: Record<string, string[] | undefined>,
): boolean | undefined {
  if (value && typeof value === 'object' && other && typeof other === 'object') {
    const valueKeybinds = value as Record<string, string[]>;
    const otherKeybinds = other as Record<string, string[]>;
    const keysA = _.keys(valueKeybinds).sort((a, b) => a.localeCompare(b));
    const keysB = _.keys(otherKeybinds).sort((a, b) => a.localeCompare(b));

    if (!_.isEqual(keysA, keysB)) {
      return false;
    }

    for (const k of keysA) {
      const sortedArrayA = valueKeybinds[k]
        ? [...valueKeybinds[k]].sort((a, b) => a.localeCompare(b))
        : [];
      const sortedArrayB = otherKeybinds[k]
        ? [...otherKeybinds[k]].sort((a, b) => a.localeCompare(b))
        : [];
      if (!_.isEqual(sortedArrayA, sortedArrayB)) {
        return false;
      }
    }
    return true;
  }
  return undefined;
}

export function compareSettingsCustomizer(
  value: unknown,
  other: unknown,
  key: string | number | symbol | undefined,
): boolean | undefined {
  if (key === 'bookmarks') {
    return areBookmarksEqual(value as IBookmark[], other as IBookmark[]);
  }

  if (key === 'keybinds') {
    return areKeybindsEqual(
      value as Record<string, string[] | undefined>,
      other as Record<string, string[] | undefined>,
    );
  }
  // For all other properties, return undefined to let Lodash handle the comparison.
  return undefined;
}

/**
 * Compares two ISettings objects to detect changes, handling bookmarks
 * as an unordered list. Can also compare individual properties if the
 * optional key is provided.
 *
 * @param newSettings The new settings object or value.
 * @param oldSettings The old settings object or value.
 * @param key The optional key to use when comparing individual properties.
 * @returns true if the settings are identical, false otherwise.
 */
export function haveSettingsChanged(
  newSettings: ISettings | ISettings[ISettingsKey],
  oldSettings: ISettings | ISettings[ISettingsKey],
  key?: ISettingsKey,
): boolean {
  // If the references are the same, no change has occurred.
  // This is a quick check to prevent unnecessary deep comparisons.
  if (newSettings === oldSettings) {
    return false;
  }

  // If a key is provided, we create a temporary object to trigger the customizer logic.
  if (key) {
    const tempA = { [key]: newSettings };
    const tempB = { [key]: oldSettings };
    return !_.isEqualWith(tempA, tempB, compareSettingsCustomizer);
  }
  // If no key is provided, assume we are comparing the full object.
  return !_.isEqualWith(newSettings, oldSettings, compareSettingsCustomizer);
}

// Older profiles can still contain shortcuts for removed actions.
function loadGlobalSettings(saved: Partial<ISettings>): ISettings {
  const sidebarKeys = saved.keybinds?.TOGGLE_SIDEBAR?.slice();
  const merged: ISettings = _.defaultsDeep(saved, getDefault());
  merged.keybinds = _.pick(merged.keybinds, Object.keys(defaultSettings.keybinds));
  // Don't take M away from an existing custom shortcut on upgrade.
  if (sidebarKeys) {
    merged.keybinds.TOGGLE_SIDEBAR = sidebarKeys;
  } else if (
    Object.entries(merged.keybinds).some(
      ([action, keys]) =>
        action !== 'TOGGLE_SIDEBAR' && keys?.some(key => key.toUpperCase() === 'M'),
    )
  ) {
    merged.keybinds.TOGGLE_SIDEBAR = [];
  }
  return merged;
}

// Raw settings objects, loaded from Tampermonkey's storage.
let globalSettings: ISettings = loadGlobalSettings(getGlobalSettings(getDefault()));
let localSettings: ISettings = _.defaultsDeep(
  getLocalSettings(getDefault(false)),
  getDefault(false),
);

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
 * The reactive store for the application's volatile state, like current page, scroll state, etc.
 * This state is not persisted.
 * @type {import('nanostores').MapStore<IApp>}
 */
export const appState = map<IApp>({
  autoScroll: false,
  chapter: createRef(),
  currentPage: 0,
  device: getEffectiveDevice(),
  manga: undefined,
  panel: 'none',
  scrollToPage: undefined,
});

/**
 * Fine-grained reactive signals derived from `appState` so UI components only re-render
 * when the state slices they actually read change (e.g., scrolling won't re-render `App`,
 * `Header`, or drawers, and image loading won't re-render `Header` or closed drawers).
 */
export const appRenderState = atom(0);
export const headerAppState = atom(0);
export const panelAppState = atom(0);
export const navbarAppState = atom(0);
export const imagesState = atom<Record<number, Page> | undefined>(undefined);
export const loadProgress = atom(0);

appState.listen((value, _oldValue, changedKey) => {
  switch (changedKey) {
    case 'manga':
      appRenderState.set(appRenderState.get() + 1);
      headerAppState.set(headerAppState.get() + 1);
      navbarAppState.set(navbarAppState.get() + 1);
      break;
    case 'images':
      imagesState.set(value.images);
      appRenderState.set(appRenderState.get() + 1);
      break;
    case 'device':
      appRenderState.set(appRenderState.get() + 1);
      headerAppState.set(headerAppState.get() + 1);
      panelAppState.set(panelAppState.get() + 1);
      break;
    case 'dialog':
      appRenderState.set(appRenderState.get() + 1);
      break;
    case 'autoScroll':
    case 'download':
      headerAppState.set(headerAppState.get() + 1);
      break;
    case 'panel':
      panelAppState.set(panelAppState.get() + 1);
      break;
    case 'currentPage':
      navbarAppState.set(navbarAppState.get() + 1);
      break;
    default:
      break;
  }
});

/**
 * Resolves immediately when `appState.manga` is defined, avoiding interval polling overhead.
 */
export function waitForManga(): Promise<NonNullable<IApp['manga']>> {
  const existing = appState.get().manga;
  if (existing !== undefined) return Promise.resolve(existing);
  return new Promise(resolve => {
    const unbind = appState.listen((value, _oldValue, changedKey) => {
      if (changedKey === 'manga' && value.manga !== undefined) {
        unbind();
        resolve(value.manga);
      }
    });
  });
}

const pageRefs = new Map<number, Ref<HTMLImageElement>>();

/**
 * Returns a stable Lit `Ref` for a given page index without mutating reactive state during render.
 */
export function getPageRef(index: number): Ref<HTMLImageElement> {
  let pageRef = pageRefs.get(index);
  if (!pageRef) {
    pageRef = createRef<HTMLImageElement>();
    pageRefs.set(index, pageRef);
  }
  return pageRef;
}

if (import.meta.env.DEV) {
  logger({
    Settings: settings,
    AppState: appState,
  });
}

/**
 * Refreshes the reactive `settings` store with the latest values from the raw settings objects.
 * Call this after a change is made to `globalSettings` or `localSettings` to propagate the change.
 * @param {ISettingsKey} [key] - If provided, refreshes only a single key. Otherwise, refreshes the entire object.
 */
function setSettingsStoreKey<K extends ISettingsKey>(key: K, value: ISettings[K]): void {
  (settings.setKey as (k: ISettingsKey, v: ISettings[ISettingsKey]) => void)(key, value);
}

function setAppStoreKey<K extends keyof IApp>(key: K, value: IApp[K]): void {
  (appState.setKey as (k: keyof IApp, v: IApp[keyof IApp]) => void)(key, value);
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

settingsChangeListener(_.debounce(syncGlobalSettings, 300), 'settings');

/**
 * Synchronization callback for when local settings are changed in another tab.
 * @param {Partial<ISettings>} newValue - The new settings value from storage.
 */
function syncLocalSettings(newValue: Partial<ISettings>): void {
  const newSettings = _.defaultsDeep(newValue, getDefault(false));
  const diff = localSettings ? diffObj(newSettings, localSettings) : newSettings;
  if (!isNothing(diff)) {
    logScript('Imported Local Settings', diff);
    localSettings = newSettings;
    for (const key in diff) {
      refreshSettings(key as ISettingsKey);
    }
  }
}

settingsChangeListener(_.debounce(syncLocalSettings, 300), location.hostname);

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
 * Gets a value from the reactive `appState` store.
 * @template K
 * @param {K} key - The key of the value to get.
 * @returns {IApp[K]} The value from the app state.
 */
export function getAppStateValue<K extends keyof IApp>(key: K): IApp[K] {
  return appState.get()[key];
}

const REFERENCE_EQUALITY_APP_KEYS = new Set<keyof IApp>(['images', 'manga', 'dialog', 'chapter']);

let pendingImagePatches: Map<number, Array<(value: Page) => Page>> | null = null;
let imageFlushScheduled = false;

function applyPagePatch(current: Page | undefined, patch: Page, index: number): Page | null {
  const baseRef = current?.ref ?? getPageRef(index);
  let changed = current === undefined || current.ref !== baseRef;
  if (!changed && current) {
    for (const k in patch) {
      const key = k as keyof Page;
      if (!Object.is(current[key], patch[key])) {
        changed = true;
        break;
      }
    }
  }
  if (!changed) return null;
  return { ref: baseRef, ...current, ...patch };
}

/**
 * Flushes any microtask-queued image updates into `appState.images` in a single atomic write.
 */
export function flushPendingImageChanges(): void {
  imageFlushScheduled = false;
  if (!pendingImagePatches || pendingImagePatches.size === 0) return;
  const patches = pendingImagePatches;
  pendingImagePatches = null;

  const currentImages = appState.get().images;
  let nextImages: Record<number, Page> | null = null;

  for (const [index, fns] of patches) {
    let page = (nextImages ?? currentImages)?.[index];
    let pageChanged = false;
    for (const fn of fns) {
      const updated = applyPagePatch(page, fn(page ?? {}), index);
      if (updated) {
        page = updated;
        pageChanged = true;
      }
    }
    if (pageChanged && page) {
      if (!nextImages) nextImages = { ...currentImages };
      nextImages[index] = page;
    }
  }

  if (nextImages) {
    appState.setKey('images', nextImages);
  }
}

/**
 * Sets a value in the reactive `appState` store.
 * @template K
 * @param {K} key - The key of the value to set.
 * @param {IApp[K]} value - The new value.
 */
export function setAppStateValue<K extends keyof IApp>(key: K, value: IApp[K]): void {
  if (key === 'images') {
    pendingImagePatches = null;
    imageFlushScheduled = false;
  }
  const current = appState.get()[key];
  if (Object.is(current, value)) return;
  if (!REFERENCE_EQUALITY_APP_KEYS.has(key) && _.isEqual(current, value)) return;
  setAppStoreKey(key, value);
}

/**
 * Updates a value in the `appState` store using a function.
 * @template K
 * @param {K} key - The key of the value to change.
 * @param {(value: IApp[K]) => IApp[K]} fn - The function to change the value.
 */
export function changeAppStateValue<K extends keyof IApp>(
  key: K,
  fn: (value: IApp[K]) => IApp[K],
): void {
  if (key === 'images') flushPendingImageChanges();
  const oldVal = appState.get()[key];
  const newVal = fn(oldVal);
  if (Object.is(oldVal, newVal)) return;
  if (!REFERENCE_EQUALITY_APP_KEYS.has(key) && _.isEqual(oldVal, newVal)) return;
  setAppStoreKey(key, newVal);
}

/**
 * Updates a specific image's data within the `appState.images` object.
 * Uses shallow field comparison instead of recursive deep equality to avoid O(N^2) overhead.
 *
 * @param {number} index - The index of the image to update.
 * @param {(value: Page) => Page} fn - A function that receives the current image data and returns the updated image data.
 */
export function changeImage(index: number, fn: (value: Page) => Page): void {
  flushPendingImageChanges();
  const currentImages = appState.get().images;
  const current = currentImages?.[index];
  const updated = applyPagePatch(current, fn(current ?? {}), index);
  if (!updated) return;
  appState.setKey('images', {
    ...currentImages,
    [index]: updated,
  });
}

/**
 * Coalesces rapid image state updates (e.g., concurrent fetches or batch image loads)
 * into a single store update per microtask, avoiding redundant full-list renders.
 */
export function queueImageChange(index: number, fn: (value: Page) => Page): void {
  if (!pendingImagePatches) pendingImagePatches = new Map();
  let list = pendingImagePatches.get(index);
  if (!list) {
    list = [];
    pendingImagePatches.set(index, list);
  }
  list.push(fn);
  if (!imageFlushScheduled) {
    imageFlushScheduled = true;
    queueMicrotask(flushPendingImageChanges);
  }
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
 * A debug utility to log the current state of settings to the console.
 * @param {ISettingsKey | null} [key=null] - An optional settings key to inspect a specific value.
 */
export function showSettings<K extends ISettingsKey>(key: K | null = null): void {
  logScriptVerbose(
    'Current Settings (Local:',
    isSettingsLocal(),
    ') ',
    key ? settings.get()[key] : settings.get(),
    '\nGlobal Settings',
    key ? globalSettings[key] : globalSettings,
    '\nLocal Settings',
    key ? localSettings[key] : localSettings,
    '\nAppState',
    appState.get(),
  );
}

giveToWindow('MOVSettings', showSettings);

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

settings.listen(_.debounce(changedSettings, 300));
