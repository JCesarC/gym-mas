import { beforeEach, describe, expect, it } from 'vitest';
import { getTheme, setTheme } from './theme';

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('theme', () => {
  it('returns auto when nothing is saved', () => {
    expect(getTheme()).toBe('auto');
  });

  it('returns auto when the saved value is not a theme', () => {
    localStorage.setItem('gymmas-theme', 'blue');

    expect(getTheme()).toBe('auto');
  });

  it('saves and applies the theme', () => {
    setTheme('dark');

    expect(getTheme()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('removes the key and the attribute with auto', () => {
    setTheme('dark');
    setTheme('auto');

    expect(localStorage.getItem('gymmas-theme')).toBeNull();
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });
});
