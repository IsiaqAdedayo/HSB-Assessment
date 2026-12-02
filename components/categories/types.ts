import { PaginationMetadata } from "@/lib/api/types";

export interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
}

export interface CategoryListRequest {
  filters?: {
    categoryIds?: string[];
  };
  pagination?: {
    page: number;
    perPage: number;
  };
}

export interface CategoryListResponse {
  data: ServiceCategory[];
  pagination: PaginationMetadata;
}
