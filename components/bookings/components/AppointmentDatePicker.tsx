"use client";

import { Calendar } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { useMemo, useState } from "react";

import { useAvailabilityCalendar } from "../booking.queries";
import ThinkingLoader, { OrbProgressLabel } from "@/components/ThinkingLoader";
import {
  CalendarContainer,
  CalendarLegend,
  CalendarLegendItem,
  CalendarLegendSwatch,
  FeedbackMessage,
} from "./AppointmentDatePicker.styles";

interface AppointmentDatePickerProps {
  providerId: string;
  serviceId: string;
  selectedDate: string | null;
  onDateSelect: (date: string) => void;
}

export default function AppointmentDatePicker({
  providerId,
  serviceId,
  selectedDate,
  onDateSelect,
}: AppointmentDatePickerProps) {
  const [calendarValue, setCalendarValue] = useState<Dayjs>(() => dayjs());

  const calendarPayload = useMemo(
    () => ({
      month: calendarValue.month() + 1,
      year: calendarValue.year(),
      items: [{ serviceId, quantity: 1 }],
    }),
    [calendarValue, serviceId],
  );

  const { data, isPending, isError, error, refetch, isFetching } =
    useAvailabilityCalendar(providerId, calendarPayload);

  const availableDates = useMemo(
    () =>
      new Set(
        (data?.calendar ?? [])
          .filter((day) => day.status === "available")
          .map((day) => day.date),
      ),
    [data],
  );

  const handleMonthChange = (date: Dayjs) => {
    setCalendarValue(date);
  };

  const handleDateSelect = (date: Dayjs) => {
    const dateString = date.format("YYYY-MM-DD");

    if (isFetching || !availableDates.has(dateString)) return;

    setCalendarValue(date);
    onDateSelect(dateString);
  };

  const isDateDisabled = (date: Dayjs) => {
    return !availableDates.has(date.format("YYYY-MM-DD"));
  };

  return (
    <CalendarContainer>
      <h2>Select an appointment date</h2>

      {isPending && <ThinkingLoader label="Loading available dates..." />}

      {isError && (
        <FeedbackMessage role="alert">
          {error instanceof Error
            ? error.message
            : "Unable to load available dates."}
          <button type="button" onClick={() => refetch()} disabled={isFetching}>
            {isFetching ? (
              <OrbProgressLabel>Retrying...</OrbProgressLabel>
            ) : (
              "Try again"
            )}
          </button>
        </FeedbackMessage>
      )}

      {isFetching && !isPending && (
        <ThinkingLoader label="Updating available dates..." />
      )}

      <Calendar
        fullscreen={false}
        value={calendarValue}
        onPanelChange={handleMonthChange}
        onSelect={handleDateSelect}
        disabledDate={(date) =>
          isFetching || !availableDates.has(date.format("YYYY-MM-DD"))
        }
      />

      <CalendarLegend role="group" aria-label="Calendar availability legend">
        <CalendarLegendItem>
          <CalendarLegendSwatch $status="available" />
          Available
        </CalendarLegendItem>

        <CalendarLegendItem>
          <CalendarLegendSwatch $status="selected" />
          Selected
        </CalendarLegendItem>

        <CalendarLegendItem>
          <CalendarLegendSwatch $status="unavailable" />
          Unavailable
        </CalendarLegendItem>

        <CalendarLegendItem>
          <CalendarLegendSwatch $status="today" />
          Today
        </CalendarLegendItem>
      </CalendarLegend>
    </CalendarContainer>
  );
}
