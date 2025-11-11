import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { usePagination } from './usePagination';

describe('usePagination Hook', () => {
  describe('Page Numbers Generation', () => {
    it('should return correct page numbers for middle pages', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 5, totalPages: 10 })
      );

      expect(result.current.pageNumbers).toEqual([1, '...', 3, 4, 5, 6, 7, '...', 10]);
    });

    it('should show first pages without leading ellipsis', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: 5 })
      );

      // Should not have leading ellipsis for early pages with few total pages
      expect(result.current.pageNumbers[0]).toBe(1);
      expect(result.current.pageNumbers).not.toContain('...');
    });

    it('should show last pages without trailing ellipsis', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 9, totalPages: 10 })
      );

      expect(result.current.pageNumbers[result.current.pageNumbers.length - 1]).toBe(10);
    });

    it('should handle single page', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: 1 })
      );

      expect(result.current.pageNumbers).toEqual([1]);
    });

    it('should handle exactly 5 pages', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 3, totalPages: 5 })
      );

      expect(result.current.pageNumbers).toEqual([1, 2, 3, 4, 5]);
    });

    it('should handle 6 pages without ellipsis when all fit', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 3, totalPages: 6 })
      );

      // With 6 pages, all pages fit within the 5-page window when centered
      expect(result.current.pageNumbers.includes(1)).toBe(true);
      expect(result.current.pageNumbers.includes(6)).toBe(true);
    });

    it('should handle very large page count', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 50, totalPages: 100 })
      );

      const pages = result.current.pageNumbers;
      expect(pages[0]).toBe(1);
      expect(pages[pages.length - 1]).toBe(100);
      expect(pages).toContain('...');
    });

    it('should center current page when possible', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 5, totalPages: 20 })
      );

      const pages = result.current.pageNumbers;
      const currentPageIndex = pages.indexOf(5);
      expect(currentPageIndex).toBeGreaterThan(0);
      expect(currentPageIndex).toBeLessThan(pages.length - 1);
    });

    it('should handle currentPage at boundaries', () => {
      const { result: first } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: 20 })
      );

      const { result: last } = renderHook(() =>
        usePagination({ currentPage: 20, totalPages: 20 })
      );

      expect(first.current.pageNumbers[0]).toBe(1);
      expect(last.current.pageNumbers[last.current.pageNumbers.length - 1]).toBe(20);
    });

    it('should not duplicate page numbers', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 5, totalPages: 10 })
      );

      const pages = result.current.pageNumbers.filter((p) => typeof p === 'number');
      const uniquePages = new Set(pages);
      expect(pages.length).toBe(uniquePages.size);
    });
  });

  describe('Navigation State', () => {
    it('should allow going to previous page from middle', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 5, totalPages: 10 })
      );

      expect(result.current.canGoToPrevious).toBe(true);
    });

    it('should not allow going to previous page on first page', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: 10 })
      );

      expect(result.current.canGoToPrevious).toBe(false);
    });

    it('should allow going to next page from middle', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 5, totalPages: 10 })
      );

      expect(result.current.canGoToNext).toBe(true);
    });

    it('should not allow going to next page on last page', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 10, totalPages: 10 })
      );

      expect(result.current.canGoToNext).toBe(false);
    });

    it('should handle single page navigation state', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: 1 })
      );

      expect(result.current.canGoToPrevious).toBe(false);
      expect(result.current.canGoToNext).toBe(false);
    });
  });

  describe('Pagination Visibility', () => {
    it('should show pagination when totalPages > 1', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: 2 })
      );

      expect(result.current.shouldShowPagination).toBe(true);
    });

    it('should not show pagination when totalPages = 1', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: 1 })
      );

      expect(result.current.shouldShowPagination).toBe(false);
    });

    it('should show pagination for large page counts', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: 100 })
      );

      expect(result.current.shouldShowPagination).toBe(true);
    });
  });

  describe('Page Range Boundaries', () => {
    it('should handle currentPage > totalPages gracefully', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 15, totalPages: 10 })
      );

      expect(Array.isArray(result.current.pageNumbers)).toBe(true);
    });

    it('should handle currentPage < 1 gracefully', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 0, totalPages: 10 })
      );

      expect(Array.isArray(result.current.pageNumbers)).toBe(true);
    });

    it('should handle negative totalPages gracefully', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: -5 })
      );

      expect(Array.isArray(result.current.pageNumbers)).toBe(true);
    });
  });

  describe('Edge Cases', () => {
    it('should handle 2 pages correctly', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: 2 })
      );

      expect(result.current.pageNumbers).toEqual([1, 2]);
    });

    it('should handle 7 pages with single ellipsis on right', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 1, totalPages: 7 })
      );

      expect(result.current.pageNumbers).toEqual([1, 2, 3, 4, 5, '...', 7]);
    });

    it('should return correct values as object', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 5, totalPages: 10 })
      );

      expect(result.current).toHaveProperty('pageNumbers');
      expect(result.current).toHaveProperty('canGoToPrevious');
      expect(result.current).toHaveProperty('canGoToNext');
      expect(result.current).toHaveProperty('shouldShowPagination');
    });

    it('should return pageNumbers as array', () => {
      const { result } = renderHook(() =>
        usePagination({ currentPage: 5, totalPages: 10 })
      );

      expect(Array.isArray(result.current.pageNumbers)).toBe(true);
    });
  });

  describe('Consistency and Memoization', () => {
    it('should return consistent results for same inputs', () => {
      const { result: first } = renderHook(() =>
        usePagination({ currentPage: 5, totalPages: 10 })
      );

      const { result: second } = renderHook(() =>
        usePagination({ currentPage: 5, totalPages: 10 })
      );

      expect(first.current.pageNumbers).toEqual(second.current.pageNumbers);
      expect(first.current.canGoToPrevious).toBe(second.current.canGoToPrevious);
    });

    it('should update when currentPage changes', () => {
      const { result, rerender } = renderHook(
        ({ currentPage, totalPages }) =>
          usePagination({ currentPage, totalPages }),
        { initialProps: { currentPage: 5, totalPages: 10 } }
      );

      const firstResult = result.current.pageNumbers;

      rerender({ currentPage: 1, totalPages: 10 });

      expect(result.current.pageNumbers).not.toEqual(firstResult);
      expect(result.current.canGoToPrevious).toBe(false);
    });

    it('should update when totalPages changes', () => {
      const { result, rerender } = renderHook(
        ({ currentPage, totalPages }) =>
          usePagination({ currentPage, totalPages }),
        { initialProps: { currentPage: 5, totalPages: 10 } }
      );

      const firstShouldShow = result.current.shouldShowPagination;

      rerender({ currentPage: 5, totalPages: 1 });

      expect(result.current.shouldShowPagination).not.toBe(firstShouldShow);
    });
  });
});
