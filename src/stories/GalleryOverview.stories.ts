import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { setAppStateValue, setSettingsValue } from '../core/settings.ts';
import type { Page, ViewMode } from '../types/index.ts';
import '../ui/GalleryOverview.ts';

function makePageSvg(page: number, width: number, height: number, accent: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="#f4f1ea"/>
    <rect x="24" y="24" width="${width - 48}" height="${height - 48}" fill="none" stroke="${accent}" stroke-width="10"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="${Math.round(height * 0.22)}" font-weight="700" fill="${accent}">${page}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function seedGallery({
  viewMode,
  currentPage,
  shiftPages,
}: {
  viewMode: ViewMode;
  currentPage: number;
  shiftPages: number[];
}) {
  const pages = 8;
  const images: Record<number, Page> = {};
  for (let i = 1; i <= pages; i++) {
    const isWide = i === 5;
    const width = isWide ? 1800 : 900;
    const height = 1400;
    images[i] = {
      src: makePageSvg(i, width, height, isWide ? '#7c3aed' : '#1e3a8a'),
      naturalWidth: width,
      naturalHeight: height,
      status: 'loaded',
    };
  }
  setSettingsValue('viewMode', viewMode);
  setAppStateValue('manga', {
    title: 'Sample Chapter',
    series: '#',
    pages,
    begin: 1,
    listImages: Object.values(images).map(image => image.src ?? ''),
  });
  setAppStateValue('images', images);
  setAppStateValue('spreadShiftPages', shiftPages);
  setAppStateValue('currentPage', currentPage);
  setAppStateValue('panel', 'gallery');
}

const meta: Meta = {
  title: 'UI/GalleryOverview',
  component: 'gallery-overview',
  argTypes: {
    viewMode: {
      control: 'select',
      options: ['Manga', 'Book', 'WebComic'],
    },
    currentPage: {
      control: { type: 'number', min: 1, max: 8 },
    },
    shifted: {
      control: 'boolean',
    },
  },
  render: args => {
    seedGallery({
      viewMode: args.viewMode as ViewMode,
      currentPage: args.currentPage as number,
      shiftPages: args.shifted ? [1] : [],
    });
    return html`<gallery-overview></gallery-overview>`;
  },
};

export default meta;

export const MangaSpreads: StoryObj = {
  args: {
    viewMode: 'Manga',
    currentPage: 3,
    shifted: false,
  },
};

export const MangaShifted: StoryObj = {
  args: {
    viewMode: 'Manga',
    currentPage: 2,
    shifted: true,
  },
};

export const WebComicPages: StoryObj = {
  args: {
    viewMode: 'WebComic',
    currentPage: 4,
    shifted: false,
  },
};
