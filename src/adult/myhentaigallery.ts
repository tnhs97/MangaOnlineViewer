// == MyHentaiGallery ==============================================================================
import { Category, type IManga, type ISite, Language } from '../types/index.ts';
import { parsePageNumber, replacePathPage } from '../utils/urls.ts';

const myhentaigallery: ISite = {
  name: 'MyHentaiGallery',
  url: /https?:\/\/(www\.)?myhentaigallery.com\/g\/.+\/\d+/,
  homepage: 'https://www.myhentaigallery.com',
  language: [Language.ENGLISH],
  category: Category.HENTAI,
  getStartPage() {
    return parsePageNumber(/\/g\/[^/]+\/(\d+)\/?$/.exec(window.location.pathname)?.[1]);
  },
  getPageUrl(page: number) {
    return replacePathPage(/(\/g\/[^/]+\/)\d+(\/?)$/, `$1${page}$2`);
  },
  run(): IManga {
    const lastPage = document
      .getElementById('js__pagination__next')
      ?.parentElement?.previousElementSibling?.querySelector('a');
    const num = parseInt(lastPage?.textContent ?? '', 10);
    return {
      title: document.querySelector('title')?.textContent?.trim(),
      series: document.querySelector('.back-to-gallery a')?.getAttribute('href'),
      pages: num,
      prev: '#',
      next: '#',
      listPages: Array(num)
        .fill(0)
        .map((_, i) => window.location.href.replace(/\/\d+$/, `/${i + 1}`)),
      img: '.gallery-slide img',
    };
  },
};
export default myhentaigallery;
