import { Box, Button, Grid, Text } from '@radix-ui/themes';
import React, { memo } from 'react';

import type { Show } from '../../../entities/Show';
import { getErrorMessage } from '../../../lib/errors';
import type { CustomError } from '../../../shared/types/apiTypes';
import PaginationControls from '../../pagination/ui/PaginationControls';
import ShowCard from '../../show-card/ui/ShowCard';
import ShowCardSkeleton from '../../show-card/ui/ShowCardSkeleton';
import { useShowsList } from '../hooks/useShowsList';

interface ShowsListProps {
  searchResults?: Show[] | null;
}

const GRID_CONFIG = {
  columns: {
    initial: '1' as const,
    xs: '1' as const,
    sm: '2' as const,
    md: '3' as const,
    lg: '4' as const,
  },
  gap: '4' as const,
  width: '100%' as const,
};

const LoadingState: React.FC = () => (
  <Grid {...GRID_CONFIG}>
    {[...Array(12)].map((_, idx) => (
      <ShowCardSkeleton key={idx} />
    ))}
  </Grid>
);

interface ErrorStateProps {
  error: unknown;
  isFetching: boolean;
  onRetry: () => void;
}

const ErrorState: React.FC<ErrorStateProps> = ({ error, isFetching, onRetry }) => {
  const errorMessage = getErrorMessage(error as CustomError);

  return (
    <Box>
      <Text>An error occurred while retrieving data.</Text>
      <Text color="gray">Details: {errorMessage}</Text>
      <Button onClick={onRetry} disabled={isFetching}>
        {isFetching ? 'Reloading...' : 'Retry'}
      </Button>
    </Box>
  );
};

const NoResultsState: React.FC = () => (
  <Text color="gray">No shows found. Try a different search term.</Text>
);

interface ShowsGridProps {
  shows: Show[];
}

const ShowsGrid: React.FC<ShowsGridProps> = ({ shows }) => (
  <Grid {...GRID_CONFIG}>
    {shows.map((show) => (
      <ShowCard key={show.id} show={show} />
    ))}
  </Grid>
);

const ShowsListComponent: React.FC<ShowsListProps> = ({ searchResults }) => {
  const {
    sortedShows,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
    isSearching,
    totalPages,
    currentPage,
    handlePageChange,
  } = useShowsList({ searchResults });

  if (isLoading && !isSearching) {
    return <LoadingState />;
  }

  if (isError && !isSearching) {
    return <ErrorState error={error} isFetching={isFetching} onRetry={refetch} />;
  }

  if (isSearching && sortedShows.length === 0) {
    return <NoResultsState />;
  }

  return (
    <>
      <ShowsGrid shows={sortedShows} />
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        isDisabled={isFetching}
      />
    </>
  );
};

export const ShowsList = memo(ShowsListComponent);
