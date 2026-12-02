import type { ServiceCategory } from "../categories/types";
import { PaginationMetadata } from "@/lib/api/types";

export interface Provider {
  id: string;
  name: string;
  slug: string;
}

export interface ProviderDetails extends Provider {
  serviceCategories: ServiceCategory[];

  // The supplied API documentation doesn't define this object's structure.
  availability: unknown[];
}

export interface ProviderListRequest {
  filters?: {
    providerIds?: string[];
    categoryIds?: string[];
  };
  pagination?: {
    page: number;
    perPage: number;
  };
}

export interface ProviderListResponse {
  data: Provider[];
  pagination: PaginationMetadata;
}
