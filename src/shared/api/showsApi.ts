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
    getShow: builder.query<Show, number>({
      query: (showId) => `shows/${showId}`,
      providesTags: (_result, _error, showId) => [{ type: 'Show', id: showId }],
    }),
    searchShow: builder.query<Show[], string>({
      query: (input) => `search/shows?q=${input.trim()}`,
      transformResponse: (response: { show: Show }[]) => response.map((item) => item.show),
      providesTags: (result) =>
        result ? result.map((show) => ({ type: 'Show', id: show.id })) : ['Show'],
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

export const { useGetShowsQuery, useGetShowQuery, useSearchShowQuery } = showsApi;
