import { HSBApi } from "@/lib/api/api";
import type {
  ServiceDetails,
  ServiceListRequest,
  ServiceListResponse,
} from "./types";

const SERVICES_ENDPOINT = "/api/v1/fe/hiring/services";

export const getServices = async (
  payload: ServiceListRequest,
): Promise<ServiceListResponse> => {
  const response = await HSBApi.post<ServiceListResponse>(
    `${SERVICES_ENDPOINT}/list`,
    payload,
  );

  return response.data;
};

export const getServiceById = async (id: string): Promise<ServiceDetails> => {
  const response = await HSBApi.get<ServiceDetails>(
    `${SERVICES_ENDPOINT}/${encodeURIComponent(id)}`,
  );

  return response.data;
};
