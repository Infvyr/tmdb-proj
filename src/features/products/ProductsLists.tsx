import { Flex, Skeleton } from '@radix-ui/themes';
import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../app/routes';
import { getErrorMessage } from '../../lib/errors';
import { useGetProductsQuery } from '../../shared/api/productsApi';
import type { CustomError } from '../../shared/types/apiTypes';

export const ProductsLists: React.FC = () => {
  const { data: products, isLoading, isError, error, refetch, isFetching } = useGetProductsQuery();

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
      {products &&
        Array.isArray(products) &&
        products.slice(0, 10).map((product) => {
          return (
            <li key={product.id}>
              <Link to={ROUTES.PRODUCT_DETAILS(product.id)}>{product.title}</Link>
            </li>
          );
        })}
    </ul>
  );
};
