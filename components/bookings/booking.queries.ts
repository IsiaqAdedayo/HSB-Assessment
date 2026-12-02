import { useQuery } from "@tanstack/react-query";

import { getAvailabilityCalendar, getAvailableSlots } from "./booking.api";

import type {
  AvailabilityCalendarRequest,
  AvailableSlotsRequest,
} from "./types";

export const bookingKeys = {
  all: ["bookings"] as const,

  calendars: () => [...bookingKeys.all, "calendar"] as const,

  calendar: (providerId: string, payload: AvailabilityCalendarRequest) =>
    [...bookingKeys.calendars(), providerId, payload] as const,

  slots: () => [...bookingKeys.all, "slots"] as const,

  availableSlots: (providerId: string, payload: AvailableSlotsRequest) =>
    [...bookingKeys.slots(), providerId, payload] as const,
};

export function useAvailabilityCalendar(
  providerId: string,
  payload: AvailabilityCalendarRequest,
) {
  return useQuery({
    queryKey: bookingKeys.calendar(providerId, payload),
    queryFn: () => getAvailabilityCalendar(providerId, payload),
    enabled: Boolean(providerId && payload.items.length),
    placeholderData: (previousData) => previousData,
  });
}

export function useAvailableSlots(
  providerId: string,
  payload: AvailableSlotsRequest,
  enabled = true,
) {
  return useQuery({
    queryKey: bookingKeys.availableSlots(providerId, payload),
    queryFn: () => getAvailableSlots(providerId, payload),
    enabled: Boolean(
      providerId && payload.date && payload.items.length && enabled,
    ),
  });
}
