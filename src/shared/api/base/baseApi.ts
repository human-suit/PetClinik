import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_URL } from '@/shared/config/env';

export const tagTypes = ['Auth'] as const;

export const setHeaders = (headers: Headers) => {
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const token = localStorage.getItem('token');

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  return headers;
};

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: setHeaders,
  }),
  tagTypes,
  endpoints: () => ({}),
  refetchOnReconnect: true,
  refetchOnFocus: false,
});
