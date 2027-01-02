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
import type { IMangaImages, Page } from '../types/index.ts';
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
    showEdgeArrows: { control: 'boolean' },
  },
  render: args => {
    // Set up the mock manga data in the store
    setAppStateValue('manga', { ...mockManga, pages: mockManga.listImages.length });
    setAppStateValue('currentPage', 1);
    const images: Record<number, Page> = _.fromPairs(
      mockManga.listImages.map((img, index) => [index + 1, { src: img, status: 'loaded' }]),
    );
    setAppStateValue('images', images);
    setAppStateValue('scrollToPage', undefined); // Reset on each render

    return html`
      <navbar-thumbnails .showEdgeArrows=${args.showEdgeArrows}></navbar-thumbnails>
      <div style="padding: 1rem; border: 1px solid #ccc; border-radius: 4px; margin-top: 1rem;">
        <p><b>State from Store:</b></p>
        <navbar-thumbnails-state-display></navbar-thumbnails-state-display>
        <p><i>(Click the progress bar or edge arrows to see 'Scroll To Page' change)</i></p>
      </div>
    `;
  },
};

export default meta;

type Story = StoryObj<{
  showEdgeArrows?: boolean;
}>;

export const Default: Story = {
  args: {
    showEdgeArrows: false,
  },
};

export const WithEdgeArrows: Story = {
  args: {
    showEdgeArrows: true,
  },
};
