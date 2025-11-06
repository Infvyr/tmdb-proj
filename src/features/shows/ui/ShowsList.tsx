import { Grid } from '@radix-ui/themes';
import React, { useMemo } from 'react';
import { getErrorMessage } from '../../../lib/errors';
import { useGetShowsQuery } from '../../../shared/api/showsApi';
import type { CustomError } from '../../../shared/types/apiTypes';
import ShowCard from '../../show-card/ui/ShowCard';
import ShowCardSkeleton from '../../show-card/ui/ShowCardSkeleton';

export const ShowsList: React.FC = () => {
  const { data: shows, isLoading, isError, error, refetch, isFetching } = useGetShowsQuery();

  const sortedShows = useMemo(() => {
    if (!shows || !Array.isArray(shows)) return [];
    return [...shows]
      .sort((a, b) => {
        const aRunning = a.status?.toLowerCase() === 'Running' ? 0 : 1;
        const bRunning = b.status?.toLowerCase() === 'Running' ? 0 : 1;
        if (aRunning !== bRunning) return aRunning - bRunning;

        const aDate = new Date(a.premiered).getTime();
        const bDate = new Date(b.premiered).getTime();
        return bDate - aDate;
      })
      .slice(0, 12);
  }, [shows]);

  if (isLoading) {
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

  if (isError) {
    const errorMessage = getErrorMessage(error as CustomError);

    return (
      <div className="">
        <p className="">An error occurred while retrieving data.</p>
        <p className="">Details: {errorMessage}</p>
        <button onClick={refetch} className="f" disabled={isFetching}>
          {isFetching ? 'Reloading...' : 'Retry'}
          {/* <RefreshCcw className={`w-4 h-4 ml-2 ${isFetching ? 'animate-spin' : ''}`} /> */}
        </button>
      </div>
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
