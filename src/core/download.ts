/**
 * Packages loaded chapter pages into a ZIP archive via JSZip and triggers browser download.
 * Bounds extraction concurrency to 6, uses `STORE` for already-compressed formats, throttles
 * progress updates (60ms), yields every 50ms, and aborts cleanly on `appState.download === 'cancelled'`.
 */
import JSZip from 'jszip';
import { html } from 'lit';
import type { Page } from '../types/index.ts';
import { logScript } from '../utils/tampermonkey.ts';
import { yieldToMain } from '../utils/yield.ts';
import {
  flushPendingImageChanges,
  getAppStateValue,
  getLocaleString,
  setAppStateValue,
} from './settings.ts';

const ALREADY_COMPRESSED_EXTS = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif']);
const DOWNLOAD_CONCURRENCY = 6;
const PROGRESS_UPDATE_INTERVAL_MS = 60;
const LONG_TASK_BUDGET_MS = 50;

function saveBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Gets the file extension from a MIME type.
 * @param {string} [mime] - The MIME type of the file.
 * @returns {string} The corresponding file extension (e.g., 'jpg', 'png'). Defaults to 'png'.
 */
function extFromMime(mime?: string): string {
  switch (mime) {
    case 'image/jpeg':
      return 'jpg';
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
    case 'image/avif':
      return 'avif';
    case 'image/gif':
      return 'gif';
    case 'image/bmp':
      return 'bmp';
    default:
      return 'png';
  }
}

/**
 * Fetches an image from its URL and returns it as a Blob.
 * @param page
 */
async function getBlobFromFetch(page: Page): Promise<Blob | null> {
  if (!page.src) return null;

  try {
    const response = await fetch(page.src);
    if (response.ok) {
      logScript(`Got blob for page ${page.src} from fetch`);
      return await response.blob();
    }
  } catch (error) {
    logScript(`Failed to get blob for page ${page.src} from fetch`, error);
  }

  if (typeof GM_xmlhttpRequest !== 'undefined') {
    return new Promise(resolve => {
      GM_xmlhttpRequest({
        method: 'GET',
        url: page.src as string,
        responseType: 'blob',
        onload: response => {
          if (response.status === 200) {
            logScript(`Got blob for page ${page.src} from GM_xmlhttpRequest`);
            resolve(response.response);
          } else {
            logScript(
              `Failed to get blob for page ${page.src} from GM_xmlhttpRequest`,
              response.statusText,
            );
            resolve(null);
          }
        },
        onerror: error => {
          logScript(`Failed to get blob for page ${page.src} from GM_xmlhttpRequest`, error);
          resolve(null);
        },
      });
    });
  }
  return null;
}

/**
 * Draws an image onto a canvas and returns it as a Blob.
 * @param page
 */
async function getBlobFromCanvas(page: Page): Promise<Blob | null> {
  const img = page.ref?.value;
  if (!img) return null;
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      ctx.drawImage(img, 0, 0);
      return await new Promise(resolve => {
        canvas.toBlob(
          blob => {
            if (blob) {
              logScript(`Got blob for page ${page.src} from canvas`);
            }
            resolve(blob);
          },
          'image/png',
          1,
        );
      });
    }
  } catch (e) {
    logScript(`Failed to get blob for page ${page.src} from canvas`, e);
  }
  return null;
}

/**
 * Tries to get the image blob from cache, fetch or canvas.
 * @param page
 */
async function getImageBlob(page: Page): Promise<Blob | null> {
  if (page.blob) {
    logScript(`Got blob for page ${page.src} from cache`);
    return page.blob;
  }

  const blob = (await getBlobFromFetch(page)) || (await getBlobFromCanvas(page));
  if (!blob) {
    logScript(`Failed to get blob for page ${page.src}`);
  }
  return blob;
}

/**
 * Generates a zip file from the images stored in the application state and initiates a download.
 * Uses bounded concurrent fetching, zero-recompression `STORE` mode for already-compressed image formats,
 * throttled progress dialog updates, and periodic main-thread yielding for responsive cancellation.
 * @returns {Promise<void>} A promise that resolves when the zip generation and download process is initiated.
 */
async function generateZip(): Promise<void> {
  flushPendingImageChanges();
  setAppStateValue('download', 'working');
  const zip = new JSZip();
  const images = getAppStateValue('images') ?? {};
  const manga = getAppStateValue('manga');
  const total = manga?.pages ?? 0;
  const digits = Math.floor(Math.log10(total || 1)) + 1;
  const imageEntries = Object.entries(images).sort(([a], [b]) => Number(a) - Number(b));
  const failedDownloads: string[] = [];

  const titleLabel = getLocaleString('BUTTON_DOWNLOAD');
  const progressTemplate = getLocaleString('DOWNLOAD_PROGRESS');
  const cancelLabel = getLocaleString('CANCEL');
  let lastProgressUpdate = 0;

  const updateProgress = (current: number, force = false) => {
    const now = performance.now();
    if (!force && now - lastProgressUpdate < PROGRESS_UPDATE_INTERVAL_MS) return;
    lastProgressUpdate = now;
    setAppStateValue('dialog', {
      open: true,
      title: titleLabel,
      content: html`
        <div style='display: flex; flex-direction: column; gap: 10px;'>
          <p>${progressTemplate
            .replace('##num##', current.toString())
            .replace('##total##', total.toString())}</p>
          <progress value='${current}' max='${total}' style='width: 100%; height: 20px;'></progress>
        </div>
      `,
      footer: html`
        <mov-button @click=${() => setAppStateValue('download', 'cancelled')}>
          ${cancelLabel}
        </mov-button>
      `,
    });
  };

  updateProgress(0, true);

  let count = 0;
  let nextIndex = 0;
  let deadline = performance.now() + LONG_TASK_BUDGET_MS;

  const worker = async () => {
    while (nextIndex < imageEntries.length) {
      if (getAppStateValue('download') === 'cancelled') return;
      const currentIdx = nextIndex;
      nextIndex += 1;
      const [key, page] = imageEntries[currentIdx];

      try {
        const blob = await getImageBlob(page);
        if (getAppStateValue('download') === 'cancelled') return;
        if (blob) {
          const ext = extFromMime(blob.type);
          const name = `Page-${Number(key).toString().padStart(digits, '0')}.${ext}`;
          logScript(`${name} Added to Zip from Blob`);
          zip.file(name, blob, {
            createFolders: false,
            compression: ALREADY_COMPRESSED_EXTS.has(ext) ? 'STORE' : 'DEFLATE',
          });
        } else {
          failedDownloads.push(page.src ?? key);
        }
      } catch (error) {
        logScript(`Error processing page ${key}`, error);
        failedDownloads.push(page.src ?? key);
      } finally {
        count += 1;
        updateProgress(count, count === imageEntries.length);
      }

      if (performance.now() >= deadline) {
        await yieldToMain();
        deadline = performance.now() + LONG_TASK_BUDGET_MS;
      }
    }
  };

  const workerCount = Math.min(DOWNLOAD_CONCURRENCY, Math.max(1, imageEntries.length));
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  if (getAppStateValue('download') === 'cancelled') {
    logScript('Download cancelled');
    setAppStateValue('dialog', null);
    setAppStateValue('download', undefined);
    return;
  }

  setAppStateValue('dialog', {
    open: true,
    title: titleLabel,
    content: html`
      <div style='display: flex; flex-direction: column; gap: 10px;'>
        <p>${getLocaleString('GENERATING_ZIP')}</p>
        <progress style='width: 100%; height: 20px;'></progress>
      </div>
    `,
    footer: html``,
  });

  if (failedDownloads.length > 0) {
    logScript('Some images failed to download:', failedDownloads);
    zip.file('failed_pages.txt', failedDownloads.join('\n'), { compression: 'DEFLATE' });
  }

  logScript('Generating Zip');
  zip
    .generateAsync({ type: 'blob', compression: 'STORE' })
    .then(content => {
      logScript('Download Ready');
      const zipName = `${manga?.title ?? document.title}.zip`;
      saveBlob(content, zipName);
      if (failedDownloads.length > 0) {
        setAppStateValue('dialog', {
          open: true,
          title: getLocaleString('DOWNLOAD_INCOMPLETE'),
          icon: 'warning',
          content: html`<p>${getLocaleString('DOWNLOAD_INCOMPLETE_MESSAGE')}</p>`,
          footer: html`<mov-button @click=${() => setAppStateValue('dialog', null)}>
            ${getLocaleString('CLOSE')}
          </mov-button>`,
        });
      } else {
        setAppStateValue('dialog', null);
      }
    })
    .catch(err => {
      logScript('Error generating zip', err);
      setAppStateValue('dialog', {
        open: true,
        title: getLocaleString('WARNING'),
        icon: 'error',
        content: html`<p>Error generating zip: ${err.message}</p>`,
        footer: html`<mov-button @click=${() => setAppStateValue('dialog', null)}>
          ${getLocaleString('CLOSE')}
        </mov-button>`,
      });
    })
    .finally(() => {
      setAppStateValue('download', undefined);
    });
}

export default generateZip;
