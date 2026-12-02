import { useMutation } from "@tanstack/react-query";
import { createBooking } from "./booking.api";
import type { CreateBookingRequest } from "./types";

export function useCreateBooking(providerId: string) {
  return useMutation({
    mutationFn: (payload: CreateBookingRequest) =>
      createBooking(providerId, payload),

    // Never automatically retry a booking request.
    retry: false,
  });
}
