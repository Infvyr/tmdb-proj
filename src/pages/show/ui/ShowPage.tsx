import { Heading, Skeleton } from '@radix-ui/themes';
import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';
import { getErrorMessage } from '../../../lib/errors';
import { useGetShowQuery } from '../../../shared/api/showsApi';
import type { CustomError } from '../../../shared/types/apiTypes';

export default function ShowPage() {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return <div>This show is not available!</div>;
  }

  const { data: show, isError, error, isLoading, isFetching, refetch } = useGetShowQuery(id);

  if (isLoading) {
    return <Skeleton loading>Loading show...</Skeleton>;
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

  if (!show) {
    return <div>No show found!</div>;
  }

  return (
    <section>
      <Heading>{show.name}</Heading>
      <Link to={ROUTES.SHOWS}>Navigate to shows page</Link>
    </section>
  );
}
