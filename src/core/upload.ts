/**
 * Handles local ZIP/CBZ/folder/image uploads for the standalone viewer using natural collation and
 * bounded concurrent blob extraction (8 workers, 50ms yield). `allowUpload()` activates only on
 * `localhost` pages containing `#LocalTest` or `#file-input`.
 */
import JSZip from 'jszip';
import localhost from '../main/localhost.ts';
import { logScript } from '../utils/tampermonkey.ts';
import { yieldToMain } from '../utils/yield.ts';
import { preparePage } from './main.ts';

const fileTypes = new Set([
  'image/apng',
  'image/avif',
  'image/bmp',
  'image/gif',
  'image/jpeg',
  'image/pjpeg',
  'image/png',
  'image/svg+xml',
  'image/tiff',
  'image/webp',
  'image/x-icon',
]);

const fileImageExt = /\.(png|jpg|jpeg|gif|bmp|webp|avif)$/i;
const ZIP_EXTRACT_CONCURRENCY = 8;
const LONG_TASK_BUDGET_MS = 50;

const naturalCollator = new Intl.Collator(
  typeof navigator !== 'undefined' ? navigator.languages[0] || navigator.language : undefined,
  {
    numeric: true,
    ignorePunctuation: true,
  },
);

/**
 * Sorts file names in natural order (e.g., "file1.jpg", "file2.jpg", "file10.jpg")
 * using a cached `Intl.Collator` instance.
 * @param {string} a - The first file name.
 * @param {string} b - The second file name.
 * @returns {number} A number indicating the sort order.
 */
const orderFiles = (a: string, b: string): number => naturalCollator.compare(a, b);

/**
 * Checks if a file is a valid image type based on its MIME type.
 * @param {File} file - The file to check.
 * @returns {boolean} True if the file is a valid image type, false otherwise.
 */
function validFileType(file: File): boolean {
  return fileTypes.has(file.type);
}

/**
 * Loads a zip file and extracts all image files, returning them as an array of blob URLs.
 * Uses direct `blob` extraction with bounded concurrency and main-thread yielding
 * so large archives don't stall UI rendering.
 * @param {string | File} filePath - The path to the zip file or the zip file object itself.
 * @returns {Promise<string[]>} A promise that resolves with an array of image blob URLs.
 */
export async function loadZipFile(filePath: string | File): Promise<string[]> {
  const zip = await JSZip.loadAsync(filePath);
  const files = zip
    .filter((_, file) => !file.dir && fileImageExt.test(file.name))
    .sort((a, b) => orderFiles(a.name, b.name));
  logScript('Files in zip:', zip.files);

  const urls = new Array<string>(files.length);
  let nextIndex = 0;
  let deadline = performance.now() + LONG_TASK_BUDGET_MS;

  const worker = async () => {
    while (nextIndex < files.length) {
      const idx = nextIndex;
      nextIndex += 1;
      const blob = await files[idx].async('blob');
      urls[idx] = URL.createObjectURL(blob);
      if (performance.now() >= deadline) {
        await yieldToMain();
        deadline = performance.now() + LONG_TASK_BUDGET_MS;
      }
    }
  };

  const workerCount = Math.min(ZIP_EXTRACT_CONCURRENCY, Math.max(1, files.length));
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return urls;
}

/**
 * Renders the uploaded images in the viewer.
 * @param {string} title - The title for the viewer.
 * @param {string[]} listImages - An array of image blob URLs to display.
 */
function displayUploadedFiles(title: string, listImages: string[]): void {
  preparePage([
    { ...localhost, start: 'always' },
    {
      title,
      series: '?reload',
      pages: listImages.length,
      begin: 1,
      prev: '#',
      next: '#',
      lazy: false,
      listImages,
    },
  ]).then(() => logScript('Page loaded'));
}

/**
 * Loads and displays a manga from a zip file.
 * @param {File | string} zipFile - The zip file to load, either as a File object or a path.
 * @returns {Promise<void>}
 */
export async function loadMangaFromZip(zipFile: File | string): Promise<void> {
  const listImages = await loadZipFile(zipFile);
  displayUploadedFiles(typeof zipFile === 'string' ? zipFile : zipFile.name, listImages);
}

/**
 * Handles universal file upload by detecting if the input contains a ZIP file, a folder, or multiple images.
 * @param {Event} evt - The change event from the file input.
 */
export async function handleUniversalUpload(evt: Event): Promise<void> {
  const target = evt.target as HTMLInputElement;
  const files = Array.from(target.files || []);

  if (files.length === 0) return;

  // Check if it's a single ZIP-like file
  if (files.length === 1 && /.(zip|cbz|cbr|7z|rar)$/i.test(files[0].name)) {
    await loadMangaFromZip(files[0]);
    return;
  }

  // Check if it's a collection of images (either from a folder or multiple selection)
  const imageFiles = files.filter(validFileType);
  if (imageFiles.length > 0) {
    const sortedImages = imageFiles.sort((a, b) =>
      orderFiles(a.webkitRelativePath || a.name, b.webkitRelativePath || b.name),
    );

    const title =
      imageFiles[0].webkitRelativePath.split('/')[0] ||
      (files.length > 1 ? 'Local Images' : imageFiles[0].name);

    displayUploadedFiles(title, sortedImages.map(URL.createObjectURL));
    return;
  }

  logScript('No compatible files found in upload.');
}

/**
 * Checks if the current page is the local testing environment and sets up file upload handlers.
 * This is used for local development and testing of the viewer with local files.
 * @returns {boolean} True if the upload functionality is enabled, false otherwise.
 */
export function allowUpload(): boolean {
  if (localhost.url.test(window.location.href)) {
    if (document.querySelector('#MangaOnlineViewer, #LocalTest')) {
      document.querySelector('#LocalTest')?.setAttribute('style', 'display:none');
      document.querySelector('#file-input')?.addEventListener('change', handleUniversalUpload);
      logScript(`Waiting for local file upload`);
    }
    return true;
  }
  return false;
}
