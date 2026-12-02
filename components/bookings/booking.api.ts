import { HSBApi } from "@/lib/api/api";
import type { CreateBookingResponse, CreateBookingRequest } from "./types";

import type {
  AvailabilityCalendarRequest,
  AvailabilityCalendarResponse,
  AvailableSlotsRequest,
  AvailableSlotsResponse,
} from "./types";

const PROVIDERS_ENDPOINT = "/api/v1/fe/hiring/providers";

export async function createBooking(
  providerId: string,
  payload: CreateBookingRequest,
): Promise<CreateBookingResponse> {
  const response = await HSBApi.post<CreateBookingResponse>(
    `${PROVIDERS_ENDPOINT}/${encodeURIComponent(providerId)}/bookings`,
    payload,
  );

  return response.data;
}

export async function getAvailabilityCalendar(
  providerId: string,
  payload: AvailabilityCalendarRequest,
): Promise<AvailabilityCalendarResponse> {
  const response = await HSBApi.post<AvailabilityCalendarResponse>(
    `${PROVIDERS_ENDPOINT}/${encodeURIComponent(providerId)}/availability-calendar`,
    payload,
  );

  return response.data;
}

export async function getAvailableSlots(
  providerId: string,
  payload: AvailableSlotsRequest,
): Promise<AvailableSlotsResponse> {
  const response = await HSBApi.post<AvailableSlotsResponse>(
    `${PROVIDERS_ENDPOINT}/${encodeURIComponent(providerId)}/available-slots`,
    payload,
  );

  return response.data;
}


