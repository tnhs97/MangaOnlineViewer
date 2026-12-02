/**
 * @file Storybook stories for the Navbar component (`<navbar-thumbnails>`).
 * This file defines stories that showcase the thumbnail navigation bar in all its positions.
 */

import { useStores } from '@nanostores/lit';
import type { Meta, StoryObj } from '@storybook/web-components';
import { html, LitElement, type PropertyValueMap } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import _ from 'lodash';
import { appState, getAppStateValue, setAppStateValue } from '../core/settings.ts';
import localhost from '../main/localhost.ts';
import type { IMangaImages, NavbarMode, Page } from '../types/index.ts';
import '../ui/Navbar.ts';

// Mock manga data for the stories
const mockManga = localhost.run() as IMangaImages;

/**
 * A helper component to display the relevant application state changes.
 * @internal
 */
@customElement('navbar-thumbnails-state-display')
@useStores(appState)
// @ts-expect-error
// biome-ignore lint/correctness/noUnusedVariables: Display
class StateDisplay extends LitElement {
  @state()
  private lastScrolledToPage: number | undefined;

  willUpdate(changedProperties: PropertyValueMap<unknown> | Map<PropertyKey, unknown>): void {
    super.willUpdate(changedProperties);
    this.lastScrolledToPage = appState.get().scrollToPage;
  }

  render() {
    const currentScrollTo = appState.get().scrollToPage;
    const displayValue = this.lastScrolledToPage ?? 'none';
    const status =
      currentScrollTo === undefined && this.lastScrolledToPage !== undefined
        ? ' (then cleared)'
        : '';
    const loaded = _.values(getAppStateValue('images') ?? {}).filter(
      i => i.status === 'loaded',
    ).length;
    return html`
      <div style="font-family: monospace; font-size: 0.9rem;">
        <div><b>Current Page:</b> ${getAppStateValue('currentPage')}</div>
        <div><b>Loaded:</b> ${loaded}</div>
        <div><b>Scroll To Page Triggered:</b> ${displayValue}${status}</div>
      </div>
    `;
  }
}

const meta: Meta = {
  title: 'UI/Navbar',
  component: 'navbar-thumbnails',
  argTypes: {
    mode: {
      control: 'select',
      options: ['bottom', 'left', 'right'],
      description: 'The position and layout of the navbar.',
    },
    showSlider: { control: 'boolean' },
    showEdgeArrows: { control: 'boolean' },
    thumbnailsOpen: {
      control: 'boolean',
      description: 'Start with the thumbnail strip expanded.',
    },
  },
  render: args => {
    // Set up the mock manga data in the store
    setAppStateValue('manga', mockManga);
    setAppStateValue('currentPage', 1);
    const images: Record<number, Page> = _.fromPairs(
      mockManga.listImages.map((img, index) => [index + 1, { src: img, status: 'loaded' }]),
    );
    setAppStateValue('images', images);
    setAppStateValue('scrollToPage', undefined); // Reset on each render

    const isVertical = args.mode === 'left' || args.mode === 'right';

    const containerStyle = isVertical
      ? 'display: flex; height: 500px; border: 1px solid #ccc;'
      : '';
    const contentStyle = isVertical ? 'flex-grow: 1; padding: 1rem;' : '';

    return html`
      <div style="${containerStyle}">
        ${args.mode === 'right' ? html`<div style="${contentStyle}">Mock Content Area</div>` : ''}
        <navbar-thumbnails
          .mode=${args.mode}
          .thumbnailsOpen=${args.thumbnailsOpen}
          .showSlider=${args.showSlider}
          .showEdgeArrows=${args.showEdgeArrows}
        ></navbar-thumbnails>
        ${args.mode !== 'right' ? html`<div style="${contentStyle}">Mock Content Area</div>` : ''}
      </div>
      <div style="padding: 1rem; border: 1px solid #ccc; border-radius: 4px; margin-top: 1rem;">
        <p><b>State from Store:</b></p>
        <navbar-thumbnails-state-display></navbar-thumbnails-state-display>
        <p><i>(Click a thumbnail to see 'Scroll To Page' change)</i></p>
      </div>
    `;
  },
};

export default meta;

type Story = StoryObj<{
  mode: NavbarMode;
  thumbnailsOpen?: boolean;
  showSlider?: boolean;
  showEdgeArrows?: boolean;
}>;

export const Bottom: Story = {
  args: {
    mode: 'bottom',
    thumbnailsOpen: false,
    showSlider: true,
  },
};

export const BottomExpanded: Story = {
  name: 'Bottom (Expanded)',
  args: {
    mode: 'bottom',
    thumbnailsOpen: true,
  },
};

export const Left: Story = {
  args: {
    mode: 'left',
    thumbnailsOpen: true,
    showSlider: true,
    showEdgeArrows: true,
  },
};

export const Right: Story = {
  args: {
    mode: 'right',
    thumbnailsOpen: true,
    showSlider: true,
    showEdgeArrows: true,
  },
};
