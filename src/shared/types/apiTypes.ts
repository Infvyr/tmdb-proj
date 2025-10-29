import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

export type CustomError = FetchBaseQueryError | { error: string };
