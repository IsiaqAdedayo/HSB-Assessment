import { useQuery } from "@tanstack/react-query";
import { getProviderById, getProviders } from "./providers.api";
import type { ProviderListRequest } from "./types";

export const providerKeys = {
  all: ["providers"] as const,
  lists: () => [...providerKeys.all, "list"] as const,
  list: (payload: ProviderListRequest) =>
    [...providerKeys.lists(), payload] as const,
  details: () => [...providerKeys.all, "detail"] as const,
  detail: (id: string) => [...providerKeys.details(), id] as const,
};

export function useProviders(payload: ProviderListRequest = {}) {
  return useQuery({
    queryKey: providerKeys.list(payload),
    queryFn: () => getProviders(payload),
  });
}

export function useProvider(id: string, enabled = true) {
  return useQuery({
    queryKey: providerKeys.detail(id),
    queryFn: () => getProviderById(id),
    enabled: Boolean(id) && enabled,
  });
}
