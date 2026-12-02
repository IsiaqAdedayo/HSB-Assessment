import { ServiceListRequest } from "@/components/services/types";
import type { DiscoveryFilters } from "./discovery.types";

export function getDiscoveryFilters(
  searchParams: URLSearchParams,
): DiscoveryFilters {
  const page = Number(searchParams.get("page") ?? 1);

  return {
    categoryId: searchParams.get("category") ?? "",
    minPrice: searchParams.get("minPrice") ?? "",
    maxPrice: searchParams.get("maxPrice") ?? "",
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

export function buildServiceRequest(
  filters: DiscoveryFilters,
): ServiceListRequest {
  const min = Number(filters.minPrice);
  const max = Number(filters.maxPrice);

  const price =
    filters.minPrice !== "" || filters.maxPrice !== ""
      ? {
          ...(filters.minPrice !== "" && Number.isFinite(min) ? { min } : {}),
          ...(filters.maxPrice !== "" && Number.isFinite(max) ? { max } : {}),
        }
      : undefined;

  return {
    filters: {
      ...(filters.categoryId ? { categoryIds: [filters.categoryId] } : {}),
      ...(price ? { price } : {}),
    },
    pagination: {
      page: filters.page,
      perPage: 12,
    },
  };
}
