// == Hitomi =======================================================================================
import { Category, type IManga, type ISite, Language } from '../types/index.ts';
import { parsePageNumber } from '../utils/urls.ts';

const hitomi: ISite = {
  name: 'Hitomi',
  url: /https?:\/\/hitomi.la\/reader\/.+/,
  homepage: 'https://hitomi.la/',
  language: [Language.ENGLISH],
  category: Category.HENTAI,
  waitAttr: ['#comicImages img', 'src'],
  waitVar: 'galleryinfo',
  getStartPage() {
    return parsePageNumber(/^#(\d+)$/.exec(window.location.hash.trim())?.[1]);
  },
  getPageUrl(page: number) {
    return `${window.location.pathname}${window.location.search}#${page}`;
  },
  run(): IManga {
    return {
      title: document.querySelector('title')?.textContent?.replace('| Hitomi.la', '').trim(),
      series: document.querySelector('.brand')?.getAttribute('href'),
      pages: unsafeWindow.galleryinfo.files.length,
      prev: '#',
      next: '#',
      listImages: unsafeWindow.galleryinfo.files.map((file: string) =>
        unsafeWindow.url_from_url_from_hash(unsafeWindow.galleryinfo, file, 'webp'),
      ),
    };
  },
};
export default hitomi;
