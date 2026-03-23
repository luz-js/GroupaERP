export type ApiResponse<T> = {
  error?: boolean;
  errorType?: string;
  errorCode?: string;
  message?: string;
  data?: T;
  meta?: {
    [key: string]: unknown;
    pagination?: {
      currentPage: number;
      totalPages: number;
      totalRows: number;
      count: number;
      pageSize: number;
      links?: { nextPage: string | null; previousPage: string | null };
    };
    requestId?: string;
  };
  status?: number;
};

