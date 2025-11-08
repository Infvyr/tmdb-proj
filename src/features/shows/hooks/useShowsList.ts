import { useMemo, useState } from 'react';
import type { Show } from '../../../entities/Show';
import { useGetShowsQuery } from '../../../shared/api/showsApi';
import { useSortByFilter } from '../../../shared/providers/SortByFilterProvider';
import { sortShows } from '../model/sortShows';

interface UseShowsListParams {
  searchResults?: Show[] | null;
  itemsPerPage?: number;
}

export const useShowsList = ({ searchResults, itemsPerPage = 12 }: UseShowsListParams) => {
  const { data: shows, isLoading, isError, error, refetch, isFetching } = useGetShowsQuery();
  const { sortFilter } = useSortByFilter();
  const [currentPage, setCurrentPage] = useState(1);

  const displayShows = searchResults ?? shows;
  const isSearching = searchResults !== null && searchResults !== undefined;

  const sortedAndPaginatedShows = useMemo(() => {
    if (!displayShows || !Array.isArray(displayShows)) return { shows: [], totalPages: 0, totalItems: 0 };

    const sorted = sortShows(displayShows, sortFilter);
    const totalItems = sorted.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedShows = sorted.slice(startIndex, endIndex);

    return { shows: paginatedShows, totalPages, totalItems };
  }, [displayShows, sortFilter, currentPage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return {
    sortedShows: sortedAndPaginatedShows.shows,
    totalPages: sortedAndPaginatedShows.totalPages,
    totalItems: sortedAndPaginatedShows.totalItems,
    currentPage,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
    isSearching,
    handlePageChange,
  };
};
