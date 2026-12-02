// == Simply-Hentai ================================================================================
import { Category, type IManga, type ISite, Language } from '../types/index.ts';
import { parsePageNumber, replacePathPage } from '../utils/urls.ts';

const simplyhentai: ISite = {
  name: 'Simply-Hentai',
  url: /https?:\/\/(www\.)?simply-hentai.com\/.+\/page\/.+/,
  homepage: 'https://simply-hentai.com/',
  language: [Language.ENGLISH],
  category: Category.HENTAI,
  waitEle: '#__NEXT_DATA__',
  getStartPage() {
    return parsePageNumber(/\/page\/(\d+)\/?$/.exec(window.location.pathname)?.[1]);
  },
  getPageUrl(page: number) {
    return replacePathPage(/(\/page\/)\d+(\/?)$/, `$1${page}$2`);
  },
  async run(): Promise<IManga> {
    const json = JSON.parse(document.querySelector('#__NEXT_DATA__')?.innerHTML ?? '');
    const images = json.props.pageProps.data.pages.map(
      (img: { sizes: { full: string } }) => img.sizes.full,
    );
    return {
      title: document.querySelector('.content-headline a')?.textContent?.trim(),
      series: document.querySelector('.content-headline a')?.getAttribute('href'),
      pages: images.length,
      prev: '#',
      next: '#',
      listImages: images,
    };
  },
};
export default simplyhentai;
