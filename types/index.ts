export type { ChartConfig } from "./charts";

export type ApiResponse<T> = {
  data: T;
  error?: string;
};

export type PaginatedResponse<T> = ApiResponse<T> & {
  page: number;
  pageSize: number;
  total: number;
};
