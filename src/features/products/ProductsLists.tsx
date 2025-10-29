import React from 'react';
import { useGetProductsQuery } from '../../shared/api/productsApi';
import type { CustomError } from '../../shared/types/apiTypes';

export const ProductsLists: React.FC = () => {
  const { data: products, isLoading, isError, error, refetch, isFetching } = useGetProductsQuery();

  const getErrorMessage = (err: CustomError): string => {
    if ('status' in err) {
      return `Status ${err.status}: ${JSON.stringify(err.data)}`;
    }
    return err.error || 'Eroare necunoscută.';
  };

  if (isLoading) {
    return <h2>Loading products...</h2>;
  }

  if (isError) {
    const errorMessage = getErrorMessage(error as CustomError);
    return (
      <div className="">
        <p className="">A apărut o eroare la preluarea datelor.</p>
        <p className="">Detalii: {errorMessage}</p>
        <button onClick={refetch} className="f" disabled={isFetching}>
          {isFetching ? 'Se reîncarcă...' : 'Reîncearcă'}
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
          return <li key={product.id}>{product.title}</li>;
        })}
    </ul>
  );
};
