import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  buildCharset,
  calculateEntropyBits,
  calculateStrength,
  generateOne,
  lengthToSlider,
  sliderToLength,
} from './passwordGenerator';

describe('sliderToLength / lengthToSlider', () => {
  it('maps slider 0 to length 4 and slider 100 to length 128', () => {
    expect(sliderToLength(0)).toBe(4);
    expect(sliderToLength(100)).toBe(128);
  });

  it('round-trips length through the slider mapping', () => {
    expect(sliderToLength(lengthToSlider(16))).toBe(16);
    expect(sliderToLength(lengthToSlider(64))).toBe(64);
  });
});

describe('buildCharset', () => {
  it('concatenates only the enabled character types', () => {
    const charset = buildCharset({
      uppercase: true,
      lowercase: false,
      numbers: true,
      symbols: false,
    });
    expect(charset).toContain('A');
    expect(charset).not.toMatch(/[a-z]/);
    expect(charset).toMatch(/[0-9]/);
  });

  it('swaps in the ambiguous-free variant when excludeAmbiguous is set', () => {
    const charset = buildCharset({
      uppercase: true,
      lowercase: false,
      numbers: false,
      symbols: false,
      excludeAmbiguous: true,
    });
    expect(charset).not.toContain('O');
    expect(charset).not.toContain('I');
  });

  it('always includes symbols as-is (no ambiguous-free symbol variant)', () => {
    const charset = buildCharset({
      uppercase: false,
      lowercase: false,
      numbers: false,
      symbols: true,
      excludeAmbiguous: true,
    });
    expect(charset).toBe('!@#$%^&*()_+-=[]{}|;:,.<>?');
  });

  it('returns an empty string when nothing is enabled', () => {
    expect(
      buildCharset({ uppercase: false, lowercase: false, numbers: false, symbols: false })
    ).toBe('');
  });
});

describe('generateOne', () => {
  beforeEach(() => {
    vi.stubGlobal('crypto', {
      getRandomValues: (arr) => {
        for (let i = 0; i < arr.length; i++) arr[i] = i;
        return arr;
      },
    });
  });

  it('returns an empty string when no character types are enabled', () => {
    expect(
      generateOne(10, { uppercase: false, lowercase: false, numbers: false, symbols: false })
    ).toBe('');
  });

  it('generates a password of the requested length', () => {
    const pwd = generateOne(12, { uppercase: true, lowercase: true, numbers: true, symbols: true });
    expect(pwd).toHaveLength(12);
  });

  it('includes at least one character from every enabled category', () => {
    const opts = { uppercase: true, lowercase: true, numbers: true, symbols: true };
    const pwd = generateOne(24, opts);
    expect(pwd).toMatch(/[A-Z]/);
    expect(pwd).toMatch(/[a-z]/);
    expect(pwd).toMatch(/[0-9]/);
    expect(pwd).toMatch(/[^A-Za-z0-9]/);
  });
});

describe('calculateStrength', () => {
  it('returns null for an empty password', () => {
    expect(calculateStrength('')).toBeNull();
  });

  it('rates a short simple password as weak', () => {
    expect(calculateStrength('abc').level).toBe('weak');
  });

  it('rates a long password with all character classes as very-strong', () => {
    expect(calculateStrength('Aa1!Aa1!Aa1!Aa1!Aa1!').level).toBe('very-strong');
  });
});

describe('calculateEntropyBits', () => {
  it('returns 0 when charset size or length is 0', () => {
    expect(calculateEntropyBits(0, 10)).toBe(0);
    expect(calculateEntropyBits(26, 0)).toBe(0);
  });

  it('computes log2-based entropy', () => {
    expect(calculateEntropyBits(2, 8)).toBe(8);
  });
});
