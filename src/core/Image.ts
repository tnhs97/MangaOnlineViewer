/**
 * Drives chapter image scraping and loading (`listImages`, `listPages`, `bruteForce`) via `WorkerPool`
 * and scroll-window lazy loading (`currentPage - 2`..`+ 5`). Guards double-initialization with a
 * `WeakSet`, skips re-fetching `blob:`/`data:` URLs, and revokes created Object URLs on `pagehide`.
 */
import {
  type IManga,
  type IMangaImages,
  type IMangaPages,
  isBruteforceManga,
  isImagesManga,
  isPagesManga,
} from '../types/index.ts';
import { removeURLBookmark } from '../ui/events/bookmarks.ts';
import { applyZoom } from '../ui/events/zoom.ts';
import { getElementAttribute } from '../utils/request.ts';
import sequence from '../utils/sequence.ts';
import { logScript, logScriptVerbose } from '../utils/tampermonkey.ts';
import { isBase64ImageUrl, isObjectURL } from '../utils/urls.ts';
import {
  appState,
  getAppStateValue,
  getSettingsValue,
  queueImageChange,
  waitForManga,
} from './settings.ts';
import { WorkerPool } from './WorkerPool.ts';

let pool: WorkerPool;
const queuedPages = new Set<number>();
const createdObjectUrls = new Set<string>();
const initializedManga = new WeakSet<IManga>();

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pagehide',
    () => {
      for (const url of createdObjectUrls) {
        URL.revokeObjectURL(url);
      }
      createdObjectUrls.clear();
    },
    { once: true },
  );
}

/**
 * Normalizes a URL by trimming whitespace and ensuring it starts with a protocol.
 * @param {string} url - The URL to normalize.
 * @returns {string} The normalized URL.
 */
function normalizeUrl(url: string): string {
  if (url) {
    let uri = url.trim();
    if (uri.startsWith('//')) {
      uri = `https:${uri}`;
    }

    return uri;
  }
  return '';
}

/**
 * Fetches an image, creates a zero-copy Object URL (avoiding slow Base64 encoding), and adds it to the application state.
 * Local `blob:` and `data:` URLs are attached immediately without redundant re-fetching.
 * @param {IMangaImages | IMangaPages} manga - The manga object with image loading configurations.
 * @param {number} index - The page number of the image.
 * @param {string} imageSrc - The source URL of the image.
 */
async function addImg(manga: IMangaImages | IMangaPages, index: number, imageSrc: string) {
  const image = getAppStateValue('images')?.[index];
  if (image?.status && image.status !== 'pending') return;
  if (queuedPages.has(index)) return;
  queuedPages.add(index);

  const normalizedSrc = normalizeUrl(imageSrc);
  if (isObjectURL(normalizedSrc) || isBase64ImageUrl(normalizedSrc)) {
    queueImageChange(index, () => ({ src: normalizedSrc, status: 'loaded' }));
    if (manga.pages === index) removeURLBookmark();
    return;
  }

  queueImageChange(index, () => ({ status: 'loading' }));
  pool.add(async () => {
    let src = normalizedSrc;
    let blob: Blob | undefined;
    try {
      const response = await fetch(src, (manga as IMangaImages).fetchOptions);
      if (response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType?.startsWith('image/')) {
          blob = await response.blob();
          src = URL.createObjectURL(blob);
          createdObjectUrls.add(src);
        } else {
          logScript('Fetched content is not an image', contentType);
        }
      } else {
        logScript('Fetch failed with status', response.status);
      }
    } catch (e) {
      logScript('Failed to fetch image', e);
    }
    // Final status update: if src is still the original URL, the <img> tag will try it.
    // If it's an object URL, it's already pre-fetched with zero Base64 overhead.
    queueImageChange(index, () => ({ src, blob, status: 'loaded' }));
    logScriptVerbose('Loaded Image:', index, 'Source:', src);
  });
  if (manga.pages === index) removeURLBookmark();
}

/**
 * Fetches a page URL to find the image source within it, then adds the image to the application state.
 * @param {IMangaPages} manga - The manga object with page loading configurations.
 * @param {number} index - The page number.
 * @param {string} pageUrl - The URL of the page containing the image.
 */
async function addPage(manga: IMangaPages, index: number, pageUrl: string) {
  const image = getAppStateValue('images')?.[index];
  if (image?.status && image.status !== 'pending') return;
  if (queuedPages.has(index)) return;
  queuedPages.add(index);
  queueImageChange(index, () => ({ status: 'loading' }));
  pool.add(async () => {
    try {
      const imageSrc = await getElementAttribute(pageUrl, manga.img, manga.lazyAttr ?? 'src');
      if (imageSrc) {
        queuedPages.delete(index);
        queueImageChange(index, () => ({ status: 'pending' }));
        await addImg(manga, index, imageSrc);
      } else {
        queuedPages.delete(index);
        queueImageChange(index, () => ({ status: 'error' }));
      }
    } catch (e) {
      logScript('Failed to get page attribute', e);
      queuedPages.delete(index);
      queueImageChange(index, () => ({ status: 'error' }));
    }
  });
}

/**
 * Loads a manga by fetching individual page URLs and extracting the image source from each.
 * @param {number} begin - The starting page number.
 * @param {IMangaPages} manga - The manga object with a list of page URLs.
 */
function loadMangaPages(begin: number, manga: IMangaPages) {
  const isLazy = manga.lazy ?? getSettingsValue('lazyLoadImages');
  const lazyStart = getSettingsValue('lazyStart');
  const pages = sequence(manga.pages, begin);
  const limit = isLazy ? Math.min(pages.length, lazyStart + 1) : pages.length;
  for (let i = 0; i < limit; i++) {
    const index = pages[i];
    addPage(manga, index, manga.listPages[index - 1]);
  }
}

/**
 * Loads a manga from a direct list of image URLs.
 * @param {number} begin - The starting page number.
 * @param {IMangaImages} manga - The manga object with a list of image URLs.
 */
function loadMangaImages(begin: number, manga: IMangaImages) {
  const isLazy = manga.lazy ?? getSettingsValue('lazyLoadImages');
  const lazyStart = getSettingsValue('lazyStart');
  const pages = sequence(manga.pages, begin);
  const limit = isLazy ? Math.min(pages.length, lazyStart + 1) : pages.length;
  for (let i = 0; i < limit; i++) {
    const index = pages[i];
    addImg(manga, index, manga.listImages[index - 1]);
  }
}

/**
 * The main entry point for loading manga images based on the detected loading strategy.
 * It determines whether to load from a list of images, a list of pages, or use a brute-force method.
 * It also sets up a listener to lazy-load subsequent images as the user scrolls.
 * @returns {Promise<void>}
 */
export default async function loadImages() {
  const manga: IManga = await waitForManga();
  // Guard against duplicate initialization when cleanUpElement clones <manga-online-viewer>
  if (initializedManga.has(manga)) return;
  initializedManga.add(manga);
  queuedPages.clear();
  const begin = manga.begin ?? 1;
  const startPage = Math.max(begin, Math.min(manga.pages, manga.startPage ?? begin));
  pool = new WorkerPool(getSettingsValue('loadSpeed'), manga.timer);
  logScriptVerbose('Loading Images');
  logScriptVerbose(`Speed: ${getSettingsValue('loadSpeed')}`);
  logScriptVerbose(
    `Lazy: ${manga.lazy ?? getSettingsValue('lazyLoadImages')}, Starting from: ${getSettingsValue('lazyStart')}, Start Page: ${startPage}`,
  );
  applyZoom();

  if (isImagesManga(manga)) {
    logScriptVerbose('Method: Images:', manga.listImages);
    loadMangaImages(startPage, manga);
  } else if (isPagesManga(manga)) {
    logScriptVerbose('Method: Pages:', manga.listPages);
    loadMangaPages(startPage, manga);
  } else if (isBruteforceManga(manga)) {
    logScriptVerbose('Method: Brute Force');
    manga.bruteForce({
      begin: startPage,
      addImg,
      loadImages(list: string[]) {
        loadMangaImages(startPage, { ...manga, listImages: list });
      },
      loadPages(list: string[], img: string, lazyAttr: string | undefined) {
        loadMangaPages(startPage, {
          ...manga,
          listPages: list,
          img,
          lazyAttr,
        });
      },
      wait: 0,
    });
  } else {
    logScript('No Loading Method Found');
  }

  // Lazy load images as the user scrolls
  appState.listen((value, oldValue, changedKey) => {
    if (changedKey === 'currentPage' && value.currentPage >= begin) {
      const from =
        value.currentPage < (oldValue?.currentPage ?? 0)
          ? Math.max(begin, value.currentPage - 2)
          : value.currentPage;
      const to = Math.min(value.currentPage + 5, manga.pages + 1);
      for (let i = from; i < to; i++) {
        if (
          queuedPages.has(i) ||
          value.images?.[i]?.src !== undefined ||
          value.images?.[i]?.status === 'loading'
        ) {
          continue;
        }
        if (isImagesManga(manga)) {
          addImg(manga, i, manga.listImages[i - 1]);
        } else if (isPagesManga(manga)) {
          addPage(manga, i, manga.listPages[i - 1]);
        }
      }
    }
  });
}
