import { HSBApi } from "@/lib/api/api";
import type { CategoryListRequest, CategoryListResponse } from "./types";

const ENDPOINT = "/api/v1/fe/hiring/service-categories";

export const getServiceCategories = async (
  payload: CategoryListRequest,
): Promise<CategoryListResponse> => {
  const response = await HSBApi.post<CategoryListResponse>(
    `${ENDPOINT}/list`,
    payload,
  );

  return response.data;
};
