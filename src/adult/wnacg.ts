// == wnacg ========================================================================================
import { Category, type IManga, type ISite, Language } from '../types/index.ts';

const wnacg: ISite = {
  name: 'wnacg',
  url: /https?:\/\/(www\.)?wnacg.com\/photos-view-id-.+/,
  homepage: 'https://wnacg.com/',
  language: [Language.ENGLISH, Language.RAW, Language.CHINESE],
  category: Category.HENTAI,
  getStartPage() {
    const select = document.querySelector<HTMLSelectElement>('.pageselect');
    return select && select.selectedIndex >= 0 ? select.selectedIndex + 1 : undefined;
  },
  run(): IManga {
    const pages = [...document.querySelectorAll<HTMLOptionElement>('.pageselect option')];
    const listPages = pages.map(page => window.location.pathname.replace(/\d+/, page.value));
    return {
      title: document.querySelector('.bread a:last-of-type')?.textContent?.trim(),
      pages: pages.length,
      prev: '#',
      next: '#',
      listPages,
      img: '#picarea',
      getPageUrl: (page: number) => listPages[page - 1],
    };
  },
};
export default wnacg;
