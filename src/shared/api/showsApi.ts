import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Show } from '../../entities/Show';

const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.tvmaze.com/',
});

export const showsApi = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Show'],
  endpoints: (builder) => ({
    getShows: builder.query<Show[], void>({
      query: () => 'shows',
      providesTags: ['Show'],
    }),
    getShow: builder.query<Show, string>({
      query: (showId) => `shows/${showId}`,
      providesTags: (result, error, showId) => [{ type: 'Show', id: showId }],
    }),
    searchShow: builder.query<Show, string>({
      query: (input) => `search/shows?q=${input.trim()}`,
      providesTags: (result, error, show) => [{ type: 'Show', input: show }],
    }),
    // updateShow: builder.mutation({
    //   query: (show) => ({
    //     url: `shows/${show.id}`,
    //     method: 'PUT',
    //     body: show,
    //   }),
    //   invalidatesTags: (result, error, show) => [{ type: 'Show', id: show.id }],
    // }),
  }),
});

export const { useGetShowsQuery, useGetShowQuery } = showsApi;
