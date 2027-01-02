/**
 * Memoized `themesCSS(selector, hex)` generator producing dark/light theme custom properties and
 * `--mov-color-*` tokens from `generateColorGradient`. Caches up to 32 `CSSResult` entries to avoid
 * redundant Lit Shadow DOM style recalculation.
 */
import { type CSSResult, css, unsafeCSS } from 'lit';
import { getSettingsValue } from '../core/settings.ts';
import { getTextColor } from '../utils/colors.ts';
import { generateColorGradient } from '../utils/palettes.ts';

const themeCssCache = new Map<string, CSSResult>();

/**
 * Generates a memoized CSS theme configuration for a specified selector and color theme.
 * Returning the same `CSSResult` reference prevents Lit from rewriting `<style>` and
 * triggering full Shadow DOM style recalculation on unrelated renders.
 *
 * @param {string} [selector='#MangaOnlineViewer'] - The CSS selector to apply the theme styles to. Defaults to `#MangaOnlineViewer`.
 * @param {string} [hex=getSettingsValue('theme')] - The base hexadecimal color used to derive the theme colors. Defaults to the user's theme settings value.
 * @returns {CSSResult} A memoized Lit `CSSResult` containing the theme variables.
 */
const themesCSS = (
  selector: string = '#MangaOnlineViewer',
  hex = getSettingsValue('theme'),
): CSSResult => {
  const colorScheme = getSettingsValue('colorScheme');
  const cacheKey = `${selector}|${hex}|${colorScheme}`;
  const cached = themeCssCache.get(cacheKey);
  if (cached) return cached;

  const gradient = generateColorGradient(hex);
  const text = getTextColor(hex);
  const secondary = colorScheme === 'dark' ? gradient[8] : gradient[2];
  const secondaryText = getTextColor(secondary);

  const result = css`
    :where(:root),
    ${unsafeCSS(selector)},
    .dark,
    ${unsafeCSS(selector)}.dark {
      --theme-primary-color: ${unsafeCSS(hex)};
      --theme-primary-text-color: ${unsafeCSS(text)};
      --theme-secondary-color: ${unsafeCSS(secondary)};
      --theme-secondary-text-color: ${unsafeCSS(secondaryText)};

      color-scheme: dark;
      --theme-body-background: #0f1115;
      --theme-body-text-color: #e6e8ee;
      --theme-text-color: #e6e8ee;
      --theme-muted-text-color: #9aa2b1;
      --theme-background-color: #171a21;
      --theme-hightlight-color: #1f2430;
      --theme-surface-glass: rgba(23, 26, 33, 0.84);
      --theme-border-color: rgba(255, 255, 255, 0.1);
      --theme-shadow-lg: 0 12px 32px rgba(0, 0, 0, 0.45);
      --theme-shadow-md: 0 4px 16px rgba(0, 0, 0, 0.32);

      --mov-color-fill-quiet: ${unsafeCSS(gradient[9])};
      --mov-color-fill-normal: var(--theme-secondary-color, ${unsafeCSS(gradient[8])});
      --mov-color-fill-loud: var(--theme-primary-color);
      --mov-color-border-quiet: ${unsafeCSS(gradient[8])};
      --mov-color-border-normal: ${unsafeCSS(gradient[7])};
      --mov-color-border-loud: ${unsafeCSS(gradient[6])};
      --mov-color-on-quiet: ${unsafeCSS(gradient[4])};
      --mov-color-on-normal: var(--theme-secondary-text-color, ${unsafeCSS(gradient[3])});
      --mov-color-on-loud: var(--theme-primary-text-color, white);

      --mov-color-mix-hover: white 10%;
      --mov-color-mix-active: white 18%;
    }

    .light,
    ${unsafeCSS(selector)}.light {
      color-scheme: light;
      --theme-body-background: #f4f5f7;
      --theme-body-text-color: #181a1f;
      --theme-text-color: #181a1f;
      --theme-muted-text-color: #5b6372;
      --theme-background-color: #ffffff;
      --theme-hightlight-color: #eceff4;
      --theme-surface-glass: rgba(255, 255, 255, 0.86);
      --theme-border-color: rgba(15, 23, 42, 0.12);
      --theme-shadow-lg: 0 12px 32px rgba(15, 23, 42, 0.14);
      --theme-shadow-md: 0 4px 16px rgba(15, 23, 42, 0.08);

      --mov-color-fill-quiet: ${unsafeCSS(gradient[0])};
      --mov-color-fill-normal: var(--theme-secondary-color, ${unsafeCSS(gradient[1])});
      --mov-color-fill-loud: var(--theme-primary-color);
      --mov-color-border-quiet: ${unsafeCSS(gradient[1])};
      --mov-color-border-normal: ${unsafeCSS(gradient[2])};
      --mov-color-border-loud: ${unsafeCSS(gradient[4])};
      --mov-color-on-quiet: ${unsafeCSS(gradient[6])};
      --mov-color-on-normal: var(--theme-secondary-text-color, ${unsafeCSS(gradient[3])});
      --mov-color-on-loud: var(--theme-primary-text-color, white);

      --mov-color-mix-hover: black 8%;
      --mov-color-mix-active: black 16%;
    }
  `;

  if (themeCssCache.size >= 32) {
    themeCssCache.clear();
  }
  themeCssCache.set(cacheKey, result);
  return result;
};

export { themesCSS };
