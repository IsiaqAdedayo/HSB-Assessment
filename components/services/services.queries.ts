import { useQuery } from "@tanstack/react-query";

import { getServiceById, getServices } from "./services.api";

import type { ServiceListRequest } from "./types";

export const serviceKeys = {
  all: ["services"] as const,

  lists: () => [...serviceKeys.all, "list"] as const,

  list: (filters: ServiceListRequest) =>
    [...serviceKeys.lists(), filters] as const,

  details: () => [...serviceKeys.all, "detail"] as const,

  detail: (id: string) => [...serviceKeys.details(), id] as const,
};

export function useServices(payload: ServiceListRequest) {
  return useQuery({
    queryKey: serviceKeys.list(payload),
    queryFn: () => getServices(payload),
    placeholderData: (previousData) => previousData,
  });
}

export function useService(id: string) {
  return useQuery({
    queryKey: serviceKeys.detail(id),
    queryFn: () => getServiceById(id),
    enabled: Boolean(id),
  });
}
