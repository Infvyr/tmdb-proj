import { useMemo } from 'react';
import type { Show } from '../../../entities/Show';
import { useGetShowsQuery } from '../../../shared/api/showsApi';
import { useSortByFilter } from '../../../shared/providers/SortByFilterProvider';
import { sortShows } from '../model/sortShows';

interface UseShowsListParams {
  searchResults?: Show[] | null;
}

export const useShowsList = ({ searchResults }: UseShowsListParams) => {
  const { data: shows, isLoading, isError, error, refetch, isFetching } = useGetShowsQuery();
  const { sortFilter } = useSortByFilter();

  const displayShows = searchResults ?? shows;
  const isSearching = searchResults !== null && searchResults !== undefined;

  const sortedShows = useMemo(() => {
    if (!displayShows || !Array.isArray(displayShows)) return [];

    const sorted = sortShows(displayShows, sortFilter);
    return isSearching ? sorted : sorted.slice(0, 12);
  }, [displayShows, isSearching, sortFilter]);

  return {
    sortedShows,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
    isSearching,
  };
};
