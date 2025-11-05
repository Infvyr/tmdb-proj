import { Flex, Skeleton } from '@radix-ui/themes';
import React from 'react';
import { getErrorMessage } from '../../../lib/errors';
import { useGetShowsQuery } from '../../../shared/api/showsApi';
import type { CustomError } from '../../../shared/types/apiTypes';
import ShowCard from '../../show-card/ui/ShowCard';

export const ShowsList: React.FC = () => {
  const { data: shows, isLoading, isError, error, refetch, isFetching } = useGetShowsQuery();

  if (isLoading) {
    return (
      <Flex direction="column" gapY="2">
        {[...Array(10)].map((_, idx) => (
          <Skeleton key={idx} loading width="100%" minHeight="30px" />
        ))}
      </Flex>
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
    <ul>
      {shows &&
        Array.isArray(shows) &&
        shows.slice(0, 10).map((show) => {
          return (
            <li key={show.id}>
              <ShowCard show={show} />
            </li>
          );
        })}
    </ul>
  );
};
