import { useQuery } from "@tanstack/react-query";
import { getServiceCategories } from "./categories.api";
import type { CategoryListRequest } from "./types";

export const categoryKeys = {
  all: ["service-categories"] as const,
  lists: () => [...categoryKeys.all, "list"] as const,
  list: (payload: CategoryListRequest) =>
    [...categoryKeys.lists(), payload] as const,
};

export function useServiceCategories(payload: CategoryListRequest = {}) {
  return useQuery({
    queryKey: categoryKeys.list(payload),
    queryFn: () => getServiceCategories(payload),
  });
}
