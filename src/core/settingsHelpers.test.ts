import { describe, expect, it } from 'vitest';
import type { IBookmark, ISettings } from '../types/index.ts';
import {
  buildDefaultSettings,
  defaultSettings,
  haveSettingsChanged,
  mergeGlobalSettings,
  parseShortcuts,
} from './settingsHelpers.ts';

describe('settingsHelpers', () => {
  it('builds global, local, mobile, and standalone defaults without mutating base defaults', () => {
    const globalDef = buildDefaultSettings({ global: true });
    const localDef = buildDefaultSettings({ global: false });
    const mobileDef = buildDefaultSettings({ global: true, mobile: true });
    const standaloneDef = buildDefaultSettings({ global: true, standalone: true });

    expect(globalDef.theme).toBe('#29487D');
    expect(localDef.theme).toBe('#004526');
    expect(mobileDef.lazyLoadImages).toBe(true);
    expect(standaloneDef.loadSpeed).toBe('All');
    expect(defaultSettings.lazyLoadImages).toBe(false);
  });

  it('compares bookmarks and keybinds regardless of order', () => {
    const b1: IBookmark = { name: 'A', url: 'https://a', page: 1, date: '2026-01-01' };
    const b2: IBookmark = { name: 'B', url: 'https://b', page: 2, date: '2026-01-02' };

    expect(haveSettingsChanged([b1, b2], [b2, b1], 'bookmarks')).toBe(false);
    expect(haveSettingsChanged([b1], [b1, b2], 'bookmarks')).toBe(true);

    expect(
      haveSettingsChanged(
        { SCROLL_UP: ['W', 'up'], GO_TO_PAGE: ['P'] },
        { GO_TO_PAGE: ['P'], SCROLL_UP: ['up', 'W'] },
        'keybinds',
      ),
    ).toBe(false);
    expect(haveSettingsChanged({ SCROLL_UP: ['W'] }, { SCROLL_UP: ['K'] }, 'keybinds')).toBe(true);
  });

  it('strips removed keybind actions and preserves custom M shortcuts on profile upgrade', () => {
    const defaults = buildDefaultSettings({ global: true });

    // Older profile with removed actions, legacy header mode, legacy Gallery viewMode, and custom 'm' bound to SETTINGS
    const legacySaved = {
      header: 'scroll',
      navbar: 'left',
      viewMode: 'Gallery',
      keybinds: {
        NEXT_CHAPTER: ['right'],
        PREVIOUS_CHAPTER: ['left'],
        SETTINGS: ['m'],
      },
    } as unknown as Partial<ISettings>;

    const migrated = mergeGlobalSettings(legacySaved, defaults);
    expect(migrated.header).toBe('click');
    expect('navbar' in migrated).toBe(false);
    expect(migrated.viewMode).toBe('WebComic');
    expect('NEXT_CHAPTER' in migrated.keybinds).toBe(false);
    expect('PREVIOUS_CHAPTER' in migrated.keybinds).toBe(false);
    expect(migrated.keybinds.SETTINGS).toEqual(['m']);
    // Must not hijack 'M' from SETTINGS
    expect(migrated.keybinds.TOGGLE_SIDEBAR).toEqual([]);

    // Profile with explicit TOGGLE_SIDEBAR keeps it
    const explicitSaved: Partial<ISettings> = {
      keybinds: {
        TOGGLE_SIDEBAR: ['B'],
      },
    };
    const mergedExplicit = mergeGlobalSettings(explicitSaved, defaults);
    expect(mergedExplicit.keybinds.TOGGLE_SIDEBAR).toEqual(['B']);

    // Fresh profile with no conflict gets default ['M'], ['/'], and ComicRead-style reading keys
    const mergedFresh = mergeGlobalSettings({}, defaults);
    expect(mergedFresh.keybinds.TOGGLE_SIDEBAR).toEqual(['M']);
    expect(mergedFresh.keybinds.SHIFT_PAIRING).toEqual(['/']);
    expect(mergedFresh.keybinds.TURN_LEFT).toEqual(['left', 'A']);
    expect(mergedFresh.keybinds.TURN_RIGHT).toEqual(['right', 'D']);
    expect(mergedFresh.keybinds.FIRST_PAGE).toEqual(['home']);
    expect(mergedFresh.keybinds.LAST_PAGE).toEqual(['end']);
    expect(mergedFresh.keybinds.SCROLL_UP).toContain('pageup');
    expect(mergedFresh.keybinds.SCROLL_DOWN).toContain('pagedown');

    // Older profile with custom '/' and 'a' bound elsewhere must not have them hijacked
    const customConflicts = mergeGlobalSettings(
      { keybinds: { GO_TO_PAGE: ['/'], ENLARGE: ['a'] } },
      defaults,
    );
    expect(customConflicts.keybinds.GO_TO_PAGE).toEqual(['/']);
    expect(customConflicts.keybinds.SHIFT_PAIRING).toEqual([]);
    expect(customConflicts.keybinds.ENLARGE).toEqual(['a']);
    expect(customConflicts.keybinds.TURN_LEFT).toEqual(['left']);
  });
});

it('preserves the comma shortcut when saving other bindings', () => {
  expect(parseShortcuts(' , ')).toEqual([',']);
  expect(parseShortcuts(' W , up , num_8 ')).toEqual(['W', 'up', 'num_8']);
  expect(parseShortcuts('')).toEqual([]);
});
