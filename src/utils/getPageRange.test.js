import { describe, it, expect } from 'vitest';
import { getPageRange } from './getPageRange';

describe('getPageRange', () => {
  it('returns a range around the current page', () => {
    expect(getPageRange(3, 10)).toEqual([1, 5]);
  });

  it('does not go before the first page', () => {
    expect(getPageRange(1, 10)).toEqual([1, 5]);
  });

  it('does not go after the last page', () => {
    expect(getPageRange(10, 10)).toEqual([6, 10]);
  });

  it('returns all available pages for a short range', () => {
    expect(getPageRange(2, 3)).toEqual([1, 3]);
  });
});