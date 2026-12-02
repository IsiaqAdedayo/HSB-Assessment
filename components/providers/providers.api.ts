import type {
  ProviderDetails,
  ProviderListRequest,
  ProviderListResponse,
} from "./types";
import { HSBApi } from "@/lib/api/api";

const ENDPOINT = "/api/v1/fe/hiring/providers";

export const getProviders = async (
  payload: ProviderListRequest,
): Promise<ProviderListResponse> => {
  const response = await HSBApi.post<ProviderListResponse>(
    `${ENDPOINT}/list`,
    payload,
  );

  return response.data;
};

export const getProviderById = async (id: string): Promise<ProviderDetails> => {
  const response = await HSBApi.get<ProviderDetails>(
    `${ENDPOINT}/${encodeURIComponent(id)}`,
  );

  return response.data;
};
