/**
 * An array of external JavaScript libraries that are required for the script to function.
 * These scripts are loaded by Tampermonkey's `@require` directive in the userscript header.
 * @type {string[]}
 */
export const requiredScripts: string[] = [
  'https://cdn.jsdelivr.net/npm/colorjs.io@0.7.1/dist/color.global.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.9.1/jszip.min.js',
  'https://cdn.jsdelivr.net/npm/lodash@4.18.1/lodash.min.js',
  'https://cdn.jsdelivr.net/npm/hotkeys-js@4.0.7/dist/hotkeys-js.min.js',
  'https://cdn.jsdelivr.net/npm/bowser@2.14.1/bundled.js',
];
