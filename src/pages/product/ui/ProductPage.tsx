import { Heading, Skeleton } from '@radix-ui/themes';
import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';
import { getErrorMessage } from '../../../lib/errors';
import { useGetProductQuery } from '../../../shared/api/productsApi';
import type { CustomError } from '../../../shared/types/apiTypes';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return <div>Post ID is not available.</div>;
  }

  const { data: product, isError, error, isLoading, isFetching, refetch } = useGetProductQuery(id);

  if (isLoading) {
    return <Skeleton loading>Loading product...</Skeleton>;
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

  if (!product) {
    return <div>No product found.</div>;
  }

  return (
    <section>
      <Heading>{product.title}</Heading>
      <Link to={ROUTES.PRODUCTS}>Navigate to products page</Link>
    </section>
  );
}
