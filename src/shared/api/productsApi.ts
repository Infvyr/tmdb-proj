import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product } from '../../entities';

const baseQuery = fetchBaseQuery({
  baseUrl: 'https://jsonplaceholder.typicode.com/',
});

export const productsApi = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Post'],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => 'posts',
      providesTags: ['Post'],
    }),
    getProduct: builder.query<Product, string>({
      query: (postId) => `posts/${postId}`,
      providesTags: (result, error, postId) => [{ type: 'Post', id: postId }],
    }),
    updateProduct: builder.mutation({
      query: (post) => ({
        url: `posts/${post.id}`,
        method: 'PUT',
        body: post,
      }),
      invalidatesTags: (result, error, post) => [{ type: 'Post', id: post.id }],
    }),
  }),
});

export const { useGetProductsQuery, useGetProductQuery } = productsApi;
