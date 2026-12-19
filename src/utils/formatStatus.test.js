import { describe, it, expect } from 'vitest';
import { formatStatus } from './formatStatus';

describe('formatStatus', () => {
  it('formats alive in Ukrainian', () => {
    expect(formatStatus('alive')).toBe('Живий');
  });

  it('formats dead in Ukrainian', () => {
    expect(formatStatus('dead')).toBe('Мертвий');
  });

  it('formats unknown in Ukrainian', () => {
    expect(formatStatus('unknown')).toBe('Невідомий');
  });

  it('returns a fallback for an unknown status', () => {
    expect(formatStatus('missing')).toBe('Невідомо');
  });
});