import { describe, expect, it } from 'vitest';
import { formatWeight } from './format';

describe('formatWeight', () => {
  it('keeps the value and unit when converting to the same unit', () => {
    expect(formatWeight(62.5, 'kg', 'kg')).toBe('62.5 kg');
  });

  it('converts kilograms to pounds with the approximation mark', () => {
    expect(formatWeight(62.5, 'kg', 'lb')).toBe('≈ 137.8 lb');
  });

  it('converts pounds to kilograms with the approximation mark', () => {
    expect(formatWeight(100, 'lb', 'kg')).toBe('≈ 45.4 kg');
  });
});
