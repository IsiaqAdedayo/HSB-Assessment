export interface PaginationMetadata {
  total: number;
  perPage: number;
  page: number;
  totalPages: number;
  isFirst: boolean;
  isLast: boolean;
  nextPage: number | null;
  previousPage: number | null;
}
