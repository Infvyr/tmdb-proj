import { useMemo } from 'react';

interface UsePaginationParams {
  currentPage: number;
  totalPages: number;
}

export const usePagination = ({ currentPage, totalPages }: UsePaginationParams) => {
  const getPageNumbers = useMemo(() => {
    return (current: number, total: number): (number | string)[] => {
      const pages: (number | string)[] = [];
      const maxPagesToShow = 5;
      const halfWindow = Math.floor(maxPagesToShow / 2);

      let startPage = Math.max(1, current - halfWindow);
      const endPage = Math.min(total, startPage + maxPagesToShow - 1);

      if (endPage - startPage + 1 < maxPagesToShow) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
      }

      if (startPage > 1) {
        pages.push(1);
        if (startPage > 2) {
          pages.push('...');
        }
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      if (endPage < total) {
        if (endPage < total - 1) {
          pages.push('...');
        }
        pages.push(total);
      }

      return pages;
    };
  }, []);

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  const canGoToPrevious = currentPage > 1;
  const canGoToNext = currentPage < totalPages;
  const shouldShowPagination = totalPages > 1;

  return {
    pageNumbers,
    canGoToPrevious,
    canGoToNext,
    shouldShowPagination,
  };
};
