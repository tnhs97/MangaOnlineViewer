/**
 * Pure settings defaults, device/standalone overrides (`buildDefaultSettings`), order-insensitive
 * equality (`haveSettingsChanged`), shortcut parsing (preserving lone `,`), and profile migration
 * (`mergeGlobalSettings` strips removed `navbar`, normalizes modes, and protects custom bindings).
 */
import _ from 'lodash';
import type { IBookmark, ISettings, ISettingsKey, ViewMode } from '../types/index.ts';

const VALID_VIEW_MODES: ReadonlySet<ViewMode> = new Set([
  'WebComic',
  'FluidLTR',
  'FluidRTL',
  'Vertical',
  'Book',
  'Manga',
]);

export function normalizeViewMode(mode: unknown, fallback: ViewMode = 'WebComic'): ViewMode {
  return typeof mode === 'string' && VALID_VIEW_MODES.has(mode as ViewMode)
    ? (mode as ViewMode)
    : fallback;
}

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
  header: 'click',
  hidePageControls: false,
  lazyLoadImages: false,
  lazyStart: 50,
  loadMode: 'wait',
  locale: 'en_US',
  maxReload: 5,
  minZoom: 30,
  pagination: 'disabled',
  scrollHeight: 25,
  theme: '#29487D',
  loadSpeed: 'Extreme',
  viewMode: 'WebComic',
  zoomMode: 'percent',
  zoomStep: 30,
  zoomValue: 100,
  keybinds: {
    SCROLL_UP: ['up', 'W', 'num_8', 'pageup'],
    SCROLL_DOWN: ['down', 'S', 'num_2', 'pagedown'],
    TURN_LEFT: ['left', 'A'],
    TURN_RIGHT: ['right', 'D'],
    FIRST_PAGE: ['home'],
    LAST_PAGE: ['end'],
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
    SHIFT_PAIRING: ['/'],
  },
};

const mobileSettings: Partial<ISettings> = {
  lazyLoadImages: true,
  fitWidthIfOversize: true,
  viewMode: 'WebComic',
  header: 'click',
  hidePageControls: true,
  pagination: 'disabled',
};

const standaloneSettings: Partial<ISettings> = {
  loadSpeed: 'All',
  lazyLoadImages: false,
  downloadZip: false,
  theme: 'oklch(44.6% 0.043 257.281)',
};

export function buildDefaultSettings({
  global = true,
  mobile = false,
  standalone = false,
}: {
  global?: boolean;
  mobile?: boolean;
  standalone?: boolean;
} = {}): ISettings {
  const baseSettings = { ...defaultSettings, theme: global ? '#29487D' : '#004526' };
  let mergedSettings = mobile ? _.defaultsDeep({}, mobileSettings, baseSettings) : baseSettings;
  if (standalone) {
    mergedSettings = _.defaultsDeep({}, standaloneSettings, mergedSettings);
  }
  return mergedSettings;
}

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
  return undefined;
}

export function haveSettingsChanged(
  newSettings: ISettings | ISettings[ISettingsKey],
  oldSettings: ISettings | ISettings[ISettingsKey],
  key?: ISettingsKey,
): boolean {
  if (newSettings === oldSettings) {
    return false;
  }

  if (key) {
    const tempA = { [key]: newSettings };
    const tempB = { [key]: oldSettings };
    return !_.isEqualWith(tempA, tempB, compareSettingsCustomizer);
  }
  return !_.isEqualWith(newSettings, oldSettings, compareSettingsCustomizer);
}

/**
 * Merges saved global settings with defaults while stripping removed keybind actions
 * and preserving any existing custom `M` shortcut instead of hijacking it for `TOGGLE_SIDEBAR`.
 */
export function mergeGlobalSettings(saved: Partial<ISettings>, defaults: ISettings): ISettings {
  const merged: ISettings = _.defaultsDeep({}, saved, defaults);
  delete (merged as Partial<Record<string, unknown>>).navbar;
  merged.viewMode = normalizeViewMode(merged.viewMode, defaults.viewMode);
  if (merged.header !== 'hover' && merged.header !== 'click') {
    merged.header = defaults.header;
  }
  const nextKeybinds: Record<string, string[] | undefined> = {};
  for (const action of Object.keys(defaultSettings.keybinds)) {
    const savedKeys = saved.keybinds?.[action];
    const defaultKeys = defaults.keybinds[action];
    nextKeybinds[action] = savedKeys ? [...savedKeys] : defaultKeys ? [...defaultKeys] : undefined;
  }
  const protectedNewActions = [
    'TOGGLE_SIDEBAR',
    'SHIFT_PAIRING',
    'TURN_LEFT',
    'TURN_RIGHT',
    'FIRST_PAGE',
    'LAST_PAGE',
  ] as const;

  for (const action of protectedNewActions) {
    if (saved.keybinds?.[action] !== undefined) continue;
    const claimed = new Set(
      Object.entries(nextKeybinds)
        .filter(([other]) => other !== action)
        .flatMap(([, keys]) => (keys ?? []).map(k => k.toLowerCase())),
    );
    const current = nextKeybinds[action] ?? [];
    nextKeybinds[action] = current.filter(k => !claimed.has(k.toLowerCase()));
  }
  merged.keybinds = nextKeybinds;
  return merged;
}

export function parseShortcuts(value: string) {
  // A lone comma is the default decrease-speed binding.
  return value.trim() === ','
    ? [',']
    : value
        .split(',')
        .map(key => key.trim())
        .filter(Boolean);
}
