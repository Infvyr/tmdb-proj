import { Box, Grid, Text } from '@radix-ui/themes';
import React, { useMemo } from 'react';
import type { Show } from '../../../entities/Show';
import { getErrorMessage } from '../../../lib/errors';
import { useGetShowsQuery } from '../../../shared/api/showsApi';
import type { CustomError } from '../../../shared/types/apiTypes';
import ShowCard from '../../show-card/ui/ShowCard';
import ShowCardSkeleton from '../../show-card/ui/ShowCardSkeleton';

interface ShowsListProps {
  searchResults?: Show[] | null;
}

const ShowsListComponent: React.FC<ShowsListProps> = ({ searchResults }) => {
  const { data: shows, isLoading, isError, error, refetch, isFetching } = useGetShowsQuery();

  const displayShows = searchResults ?? shows;
  const isSearching = searchResults !== null && searchResults !== undefined;

  const sortedShows = useMemo(() => {
    if (!displayShows || !Array.isArray(displayShows)) return [];

    const sortedShows = [...displayShows].sort((a, b) => {
      const aIsRunning = a.status === 'Running';
      const bIsRunning = b.status === 'Running';

      if (aIsRunning !== bIsRunning) {
        return aIsRunning ? -1 : 1;
      }

      const aTime = new Date(a.premiered).getTime();
      const bTime = new Date(b.premiered).getTime();
      return bTime - aTime;
    });

    return isSearching ? sortedShows : sortedShows.slice(0, 12);
  }, [displayShows, isSearching]);

  if (isLoading && !isSearching) {
    return (
      <Grid
        columns={{
          initial: '1',
          xs: '1',
          sm: '2',
          md: '3',
          lg: '4',
        }}
        gap="4"
        width="100%"
      >
        {[...Array(12)].map((_, idx) => (
          <ShowCardSkeleton key={idx} />
        ))}
      </Grid>
    );
  }

  if (isError && !isSearching) {
    const errorMessage = getErrorMessage(error as CustomError);

    return (
      <Box>
        <Text>An error occurred while retrieving data.</Text>
        <Text color="gray">Details: {errorMessage}</Text>
        <button onClick={refetch} disabled={isFetching}>
          {isFetching ? 'Reloading...' : 'Retry'}
        </button>
      </Box>
    );
  }

  if (isSearching && sortedShows.length === 0) {
    return (
      <Box>
        <Text color="gray">No shows found. Try a different search term.</Text>
      </Box>
    );
  }

  return (
    <Grid
      columns={{
        initial: '1',
        xs: '1',
        sm: '2',
        md: '3',
        lg: '4',
      }}
      gap="4"
      width="100%"
    >
      {sortedShows.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </Grid>
  );
};

export const ShowsList = React.memo(ShowsListComponent);
