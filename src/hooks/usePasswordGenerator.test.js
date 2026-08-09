import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { usePasswordGenerator } from './usePasswordGenerator';

beforeEach(() => {
  Object.assign(navigator, { clipboard: { writeText: vi.fn(() => Promise.resolve()) } });
});

describe('usePasswordGenerator', () => {
  it('generates a single password of the configured length', () => {
    const { result } = renderHook(() => usePasswordGenerator());
    act(() => result.current.setLength(20));
    act(() => result.current.handleGenerate());

    expect(result.current.password).toHaveLength(20);
    expect(result.current.bulkPasswords).toHaveLength(0);
    expect(result.current.history).toHaveLength(1);
  });

  it('toggleOption refuses to disable the last remaining character type', () => {
    const { result } = renderHook(() => usePasswordGenerator());
    act(() => result.current.toggleOption('lowercase'));
    act(() => result.current.toggleOption('numbers'));
    act(() => result.current.toggleOption('symbols'));
    // only 'uppercase' remains enabled — toggling it should be a no-op
    act(() => result.current.toggleOption('uppercase'));

    expect(result.current.options).toMatchObject({
      uppercase: true,
      lowercase: false,
      numbers: false,
      symbols: false,
    });

    act(() => result.current.handleGenerate());
    expect(result.current.password).toMatch(/^[A-Z]+$/);
  });

  it('generates a batch of passwords when quantity > 1', () => {
    const { result } = renderHook(() => usePasswordGenerator());
    act(() => result.current.setQuantity(5));
    act(() => result.current.handleGenerate());

    expect(result.current.bulkPasswords).toHaveLength(5);
    expect(result.current.password).toBe('');
    expect(result.current.history).toHaveLength(5);
  });

  it('copyText sets copied then clears it after the timeout', async () => {
    const { result } = renderHook(() => usePasswordGenerator());
    act(() => result.current.handleGenerate());

    await act(async () => {
      await result.current.handleCopy(result.current.password);
    });
    expect(result.current.copied).toBe(true);

    await waitFor(() => expect(result.current.copied).toBe(false), { timeout: 3000 });
  });

  it('clearHistory empties the history list', () => {
    const { result } = renderHook(() => usePasswordGenerator());
    act(() => result.current.handleGenerate());
    expect(result.current.history.length).toBeGreaterThan(0);

    act(() => result.current.clearHistory());
    expect(result.current.history).toHaveLength(0);
  });

  it('useHistoryEntry restores a password from history and closes the panel', () => {
    const { result } = renderHook(() => usePasswordGenerator());
    act(() => result.current.setShowHistory(true));
    act(() => result.current.handleGenerate());
    const entry = result.current.history[0];

    act(() => result.current.useHistoryEntry(entry));
    expect(result.current.password).toBe(entry.password);
    expect(result.current.showHistory).toBe(false);
  });

  it('reports strength and entropy for the current password', () => {
    const { result } = renderHook(() => usePasswordGenerator());
    act(() => result.current.setLength(20));
    act(() => result.current.handleGenerate());

    expect(result.current.strength).not.toBeNull();
    expect(result.current.entropyBits).toBeGreaterThan(0);
    expect(result.current.charsetSize).toBeGreaterThan(0);
  });
});
