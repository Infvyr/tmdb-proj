import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product } from '../../entities';

export const productsApi = createApi({
  // The cache reducer expects to be added at `state.api` (already default - this is optional)
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/' }),
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => 'posts',
    }),
    getProduct: builder.query<Product, string>({
      query: (postId) => `post/${postId}`,
    }),
  }),
});

export const { useGetProductsQuery, useGetProductQuery } = productsApi;
