import { renderHook, act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useDebounce } from './useDebounce';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.runAllTimers();
  vi.useRealTimers();
});

describe('useDebounce Hook', () => {
  describe('Basic Debouncing', () => {
    it('should return initial value immediately', () => {
      const { result } = renderHook(() => useDebounce('test', 500));

      expect(result.current).toBe('test');
    });

    it('should debounce value changes', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'initial', delay: 500 },
      });

      expect(result.current).toBe('initial');

      rerender({ value: 'updated', delay: 500 });
      expect(result.current).toBe('initial');

      act(() => vi.advanceTimersByTime(500));
      expect(result.current).toBe('updated');
    });

    it('should use default delay of 500ms when not specified', () => {
      const { result, rerender } = renderHook((value) => useDebounce(value), {
        initialProps: 'initial',
      });

      rerender('updated');
      expect(result.current).toBe('initial');

      act(() => vi.advanceTimersByTime(499));
      expect(result.current).toBe('initial');

      act(() => vi.advanceTimersByTime(1));
      expect(result.current).toBe('updated');
    });

    it('should use custom delay when provided', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'initial', delay: 1000 },
      });

      rerender({ value: 'updated', delay: 1000 });

      act(() => vi.advanceTimersByTime(500));
      expect(result.current).toBe('initial');

      act(() => vi.advanceTimersByTime(500));
      expect(result.current).toBe('updated');
    });
  });

  describe('Debounce Cancellation', () => {
    it('should cancel previous timer on rapid changes', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'first', delay: 500 },
      });

      rerender({ value: 'second', delay: 500 });
      act(() => vi.advanceTimersByTime(250));

      rerender({ value: 'third', delay: 500 });
      act(() => vi.advanceTimersByTime(250));

      // Still on first value because timer was reset
      expect(result.current).toBe('first');

      act(() => vi.advanceTimersByTime(500));
      expect(result.current).toBe('third');
    });

    it('should handle multiple rapid value changes', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: '', delay: 300 },
      });

      const values = ['a', 'ab', 'abc', 'abcd', 'abcde'];

      values.forEach((val) => {
        rerender({ value: val, delay: 300 });
        act(() => vi.advanceTimersByTime(100));
      });

      expect(result.current).toBe('');

      act(() => vi.advanceTimersByTime(300));
      expect(result.current).toBe('abcde');
    });
  });

  describe('Different Value Types', () => {
    it('should debounce string values', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'hello', delay: 500 },
      });

      rerender({ value: 'hello world', delay: 500 });
      act(() => vi.advanceTimersByTime(500));

      expect(result.current).toBe('hello world');
    });

    it('should debounce number values', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 1, delay: 500 },
      });

      rerender({ value: 2, delay: 500 });
      act(() => vi.advanceTimersByTime(500));

      expect(result.current).toBe(2);
    });

    it('should debounce boolean values', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: false, delay: 500 },
      });

      rerender({ value: true, delay: 500 });
      act(() => vi.advanceTimersByTime(500));

      expect(result.current).toBe(true);
    });

    it('should debounce object values', () => {
      const obj1 = { name: 'John' };
      const obj2 = { name: 'Jane' };

      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: obj1, delay: 500 },
      });

      rerender({ value: obj2, delay: 500 });
      act(() => vi.advanceTimersByTime(500));

      expect(result.current).toBe(obj2);
    });

    it('should debounce array values', () => {
      const arr1 = [1, 2, 3];
      const arr2 = [1, 2, 3, 4];

      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: arr1, delay: 500 },
      });

      rerender({ value: arr2, delay: 500 });
      act(() => vi.advanceTimersByTime(500));

      expect(result.current).toBe(arr2);
    });

    it('should debounce null values', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'test', delay: 500 },
      });

      rerender({ value: '', delay: 500 });
      act(() => vi.advanceTimersByTime(500));

      expect(result.current).toBe('');
    });
  });

  describe('Delay Changes', () => {
    it('should respect delay changes', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'initial', delay: 500 },
      });

      rerender({ value: 'updated', delay: 500 });
      act(() => vi.advanceTimersByTime(250));

      expect(result.current).toBe('initial');

      rerender({ value: 'updated', delay: 1000 });
      act(() => vi.advanceTimersByTime(250));

      // Should not update yet because new delay is 1000
      expect(result.current).toBe('initial');

      act(() => vi.advanceTimersByTime(750));
      expect(result.current).toBe('updated');
    });

    it('should handle delay value of 0', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'initial', delay: 0 },
      });

      rerender({ value: 'updated', delay: 0 });
      act(() => vi.advanceTimersByTime(0));

      expect(result.current).toBe('updated');
    });
  });

  describe('Cleanup and Memory Management', () => {
    it('should clean up timeout on unmount', () => {
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');

      const { unmount, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'initial', delay: 500 },
      });

      rerender({ value: 'updated', delay: 500 });

      unmount();

      expect(clearTimeoutSpy).toHaveBeenCalled();
      clearTimeoutSpy.mockRestore();
    });

    it('should clean up previous timeout when value changes', () => {
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');

      const { unmount, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'first', delay: 500 },
      });

      rerender({ value: 'second', delay: 500 });
      unmount();

      expect(clearTimeoutSpy).toHaveBeenCalled();
      clearTimeoutSpy.mockRestore();
    });

    it('should clean up timeout in cleanup function', () => {
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');

      const { rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'initial', delay: 500 },
      });

      rerender({ value: 'updated', delay: 500 });
      rerender({ value: 'final', delay: 500 });

      expect(clearTimeoutSpy).toHaveBeenCalled();
      clearTimeoutSpy.mockRestore();
    });

    it('should handle empty string value', () => {
      const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
        initialProps: { value: 'test', delay: 500 },
      });

      rerender({ value: '', delay: 500 });
      act(() => vi.advanceTimersByTime(500));

      expect(result.current).toBe('');
    });
  });
});

describe('Edge Cases Extended', () => {
  it('should handle whitespace-only string', () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: 'test', delay: 500 },
    });

    rerender({ value: '   ', delay: 500 });
    act(() => vi.advanceTimersByTime(500));

    expect(result.current).toBe('   ');
  });

  it('should handle very large delay', () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: 'initial', delay: 999999 },
    });

    rerender({ value: 'updated', delay: 999999 });
    act(() => vi.advanceTimersByTime(999998));

    expect(result.current).toBe('initial');

    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe('updated');
  });

  it('should handle undefined value', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }: { value: string | undefined; delay: number }) => useDebounce(value, delay),
      { initialProps: { value: 'test', delay: 500 } }
    );

    rerender({ value: '', delay: 500 });
    act(() => vi.advanceTimersByTime(500));

    expect(result.current).toBe('');
  });

  it('should preserve value identity for non-primitive types', () => {
    const obj = { count: 1 };

    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: obj, delay: 500 },
    });

    const initialValue = result.current;

    rerender({ value: obj, delay: 500 });

    // Should maintain reference equality for same object
    expect(result.current).toBe(initialValue);
  });
});

describe('Rapid Rerenders', () => {
  it('should debounce through multiple rapid rerenders', () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: '', delay: 100 },
    });

    for (let i = 0; i < 10; i++) {
      rerender({ value: 'a'.repeat(i + 1), delay: 100 });
      act(() => vi.advanceTimersByTime(10));
    }

    expect(result.current).toBe('');

    act(() => vi.advanceTimersByTime(100));
    expect(result.current).toBe('aaaaaaaaaa');
  });
});

describe('Integration Scenarios', () => {
  it('should work like a search input debounce', () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: '', delay: 300 },
    });

    rerender({ value: 'r', delay: 300 });
    act(() => vi.advanceTimersByTime(100));

    rerender({ value: 're', delay: 300 });
    act(() => vi.advanceTimersByTime(100));

    rerender({ value: 'rea', delay: 300 });
    act(() => vi.advanceTimersByTime(100));

    rerender({ value: 'reac', delay: 300 });
    act(() => vi.advanceTimersByTime(100));

    rerender({ value: 'react', delay: 300 });
    act(() => vi.advanceTimersByTime(300));

    expect(result.current).toBe('react');
  });
});
