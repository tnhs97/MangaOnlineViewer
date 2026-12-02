// == Pururin ======================================================================================
import { Category, type IManga, type ISite, Language } from '../types/index.ts';
import { parsePageNumber, replacePathPage } from '../utils/urls.ts';

const pururin: ISite = {
  name: 'Pururin',
  url: /https?:\/\/(www\.)?pururin.me\/(view|read)\/.+\/.+\/.+/,
  homepage: 'https://pururin.me/',
  language: [Language.ENGLISH],
  category: Category.HENTAI,
  waitAttr: ['.img-viewer img', 'src'],
  getStartPage() {
    return parsePageNumber(/\/(?:view|read)\/[^/]+\/(\d+)\//i.exec(window.location.pathname)?.[1]);
  },
  getPageUrl(page: number) {
    return replacePathPage(
      /(\/(?:view|read)\/[^/]+\/)\d+(\/)/i,
      `$1${String(page).padStart(2, '0')}$2`,
    );
  },
  run(): IManga {
    const src = document.querySelector('.img-viewer img')?.getAttribute('src') ?? '';
    const num = [...document.querySelectorAll('.img-select option')];
    return {
      title: document.querySelector('.title')?.textContent?.trim(),
      series: document.querySelector('.breadcrumb-item:nth-child(4) a')?.getAttribute('href'),
      pages: num.length,
      prev: '#',
      next: '#',
      listImages: num.map((_, i) => src.replace(/\/\d+\./, `/${i + 1}.`)),
    };
  },
};
export default pururin;
