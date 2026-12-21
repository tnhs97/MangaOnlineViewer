import { describe, expect, it } from 'vitest';
import {
  extensionByCode,
  getDataFromBase64,
  getExtension,
  isBase64ImageUrl,
  isObjectURL,
  parsePageNumber,
} from './urls.ts';

describe('urls utilities', () => {
  it('parses valid 1-based page numbers and rejects invalid or out-of-range values', () => {
    expect(parsePageNumber(1)).toBe(1);
    expect(parsePageNumber('42')).toBe(42);
    expect(parsePageNumber(3.9, 10)).toBe(3);
    expect(parsePageNumber('10', 10)).toBe(10);

    expect(parsePageNumber(0)).toBeUndefined();
    expect(parsePageNumber(-5)).toBeUndefined();
    expect(parsePageNumber('11', 10)).toBeUndefined();
    expect(parsePageNumber('')).toBeUndefined();
    expect(parsePageNumber(null)).toBeUndefined();
    expect(parsePageNumber(undefined)).toBeUndefined();
    expect(parsePageNumber('abc')).toBeUndefined();
    expect(parsePageNumber(Number.NaN)).toBeUndefined();
  });

  it('detects blob object URLs and base64 image URLs', () => {
    expect(isObjectURL('blob:null/1234-5678')).toBe(true);
    expect(isObjectURL('/images/page.jpg')).toBe(false);

    expect(isBase64ImageUrl('data:image/png;base64,iVBORw0KGgo=')).toBe(true);
    expect(isBase64ImageUrl('data:image/jpeg;base64,/9j/4AAQ')).toBe(true);
    expect(isBase64ImageUrl('data:text/plain;base64,SGVsbG8=')).toBe(false);
    expect(getDataFromBase64('data:image/png;base64,abc123')).toBe('abc123');
  });

  it('extracts extensions from paths and single-letter codes', () => {
    expect(getExtension('/img/001.webp?token=xyz')).toBe('webp');
    expect(getExtension('/img/001.jpeg')).toBe('jpeg');
    expect(getExtension('/no-extension')).toBe('');

    expect(extensionByCode('p')).toBe('png');
    expect(extensionByCode('w')).toBe('webp');
    expect(extensionByCode('g')).toBe('gif');
    expect(extensionByCode('b')).toBe('bmp');
    expect(extensionByCode('j')).toBe('jpg');
  });
});
