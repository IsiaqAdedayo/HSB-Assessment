import { PaginationMetadata } from "@/lib/api/types";
import type { ServiceCategory } from "../categories/types";

export interface ServiceProvider {
  id: string;
  name: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  price: number;
  provider: ServiceProvider;
  imageUrls: string[];
}

export interface ServiceDetails extends Service {
  category: ServiceCategory;
}

export interface ServiceFilters {
  serviceIds?: string[];
  providerIds?: string[];
  categoryIds?: string[];
  price?: {
    min?: number;
    max?: number;
  };
}

export interface ServicePaginationRequest {
  page: number;
  perPage: number;
}

export interface ServiceListRequest {
  filters?: ServiceFilters;
  pagination?: ServicePaginationRequest;
}

export interface ServiceListResponse {
  data: Service[];
  pagination: PaginationMetadata;
}
