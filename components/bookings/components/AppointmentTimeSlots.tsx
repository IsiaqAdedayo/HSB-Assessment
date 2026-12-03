"use client";

import { useAvailableSlots } from "../booking.queries";
import ThinkingLoader from "@/components/ThinkingLoader";
import { AvailableSlot } from "../types";
import {
  SlotsContainer,
  SlotsGrid,
  SlotButton,
  FeedbackMessage,
} from "./AppointmentTimeSlots.styles";

interface AppointmentTimeSlotsProps {
  providerId: string;
  serviceId: string;
  date: string;
  selectedSlot: AvailableSlot | null;
  onSlotSelect: (slot: AvailableSlot) => void;
}

export default function AppointmentTimeSlots({
  providerId,
  serviceId,
  date,
  selectedSlot,
  onSlotSelect,
}: AppointmentTimeSlotsProps) {
  const { data, isPending, isError, isFetching, refetch } = useAvailableSlots(
    providerId,
    {
      date,
      items: [{ serviceId, quantity: 1 }],
    },
  );

  const slots = data?.slots ?? [];

  return (
    <SlotsContainer>
      <h3>Available time slots</h3>

      {isPending && (
        <ThinkingLoader label="Loading available times..." />
      )}

      {isError && (
        <FeedbackMessage role="alert">
          Unable to load available times.
          <button type="button" onClick={() => refetch()}>
            Try again
          </button>
        </FeedbackMessage>
      )}

      {!isPending && !isError && !slots.length && (
        <FeedbackMessage>
          No available time slots for this date. Please choose another date.
        </FeedbackMessage>
      )}

      {slots.length > 0 && (
        <>
          {isFetching && (
            <ThinkingLoader label="Updating available times..." />
          )}

          <SlotsGrid>
            {slots.map((slot) => {
              const isSelected = selectedSlot?.start === slot.start;

              return (
                <SlotButton
                  key={slot.start}
                  type="button"
                  $selected={isSelected}
                  disabled={isFetching}
                  onClick={() => onSlotSelect(slot)}
                >
                  {slot.start} – {slot.end}
                </SlotButton>
              );
            })}
          </SlotsGrid>
        </>
      )}
    </SlotsContainer>
  );
}
