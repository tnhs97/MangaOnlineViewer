/**
 * Volatile reader application state (`appState`), derived render-counter atoms, stable Lit page
 * refs, and microtask-coalesced image-patch updates (`queueImageChange` / `flushPendingImageChanges`).
 * Not persisted; resets chapter-scoped shift/gallery state on `manga` changes and triggers
 * header/navbar refreshes only when the spread layout signature actually changes.
 */
import { createRef, type Ref } from 'lit/directives/ref.js';
import _ from 'lodash';
import { atom, map } from 'nanostores';
import type { IApp, Page } from '../../types/index.ts';
import { buildSpreadLayout } from '../spreads.ts';
import { getEffectiveDevice } from './store.ts';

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
  spreadShiftPages: [],
  zenMode: false,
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

function computeSpreadSignature(state: Readonly<IApp>): string {
  if (!state.manga) return '';
  return buildSpreadLayout({
    begin: state.manga.begin ?? 1,
    pages: state.manga.pages,
    images: state.images,
    blankBefore: state.spreadShiftPages,
  }).signature;
}

let lastSpreadSignature = '';

appState.listen((value, _oldValue, changedKey) => {
  switch (changedKey) {
    case 'manga':
      if (value.spreadShiftPages.length > 0) {
        setAppStateValue('spreadShiftPages', []);
      }
      if (value.panel === 'gallery') {
        setAppStateValue('panel', 'none');
      }
      lastSpreadSignature = computeSpreadSignature(value);
      appRenderState.set(appRenderState.get() + 1);
      headerAppState.set(headerAppState.get() + 1);
      navbarAppState.set(navbarAppState.get() + 1);
      break;
    case 'spreadShiftPages':
      lastSpreadSignature = computeSpreadSignature(value);
      appRenderState.set(appRenderState.get() + 1);
      headerAppState.set(headerAppState.get() + 1);
      navbarAppState.set(navbarAppState.get() + 1);
      break;
    case 'images': {
      imagesState.set(value.images);
      appRenderState.set(appRenderState.get() + 1);
      const nextSignature = computeSpreadSignature(value);
      if (nextSignature !== lastSpreadSignature) {
        lastSpreadSignature = nextSignature;
        headerAppState.set(headerAppState.get() + 1);
        navbarAppState.set(navbarAppState.get() + 1);
      }
      break;
    }
    case 'device':
      appRenderState.set(appRenderState.get() + 1);
      headerAppState.set(headerAppState.get() + 1);
      panelAppState.set(panelAppState.get() + 1);
      break;
    case 'dialog':
      appRenderState.set(appRenderState.get() + 1);
      break;
    case 'zenMode':
      appRenderState.set(appRenderState.get() + 1);
      headerAppState.set(headerAppState.get() + 1);
      break;
    case 'autoScroll':
    case 'download':
      headerAppState.set(headerAppState.get() + 1);
      break;
    case 'panel':
      panelAppState.set(panelAppState.get() + 1);
      headerAppState.set(headerAppState.get() + 1);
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

function setAppStoreKey<K extends keyof IApp>(key: K, value: IApp[K]): void {
  (appState.setKey as (k: keyof IApp, v: IApp[keyof IApp]) => void)(key, value);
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
