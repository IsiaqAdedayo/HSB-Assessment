"use client";

import axios from "axios";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import * as Yup from "yup";

import type { AvailableSlot, CreateBookingResponse } from "../types";
import { useCreateBooking } from "../booking.mutations";
import { bookingKeys } from "../booking.queries";
import { OrbProgressLabel } from "@/components/ThinkingLoader";

import {
  BookingDialog,
  BookingFormContainer,
  BookingDialogHeader,
  CloseButton,
  BookingSummary,
  CelebrationIcon,
  FeedbackMessage,
  FormField,
  SubmitButton,
} from "./BookingForm.styles";

interface BookingFormProps {
  providerId: string;
  serviceId: string;
  date: string;
  slot: AvailableSlot;
  serviceName: string;
  providerName: string;
  price: number;
  isOpen: boolean;
  onClose: () => void;
}

interface BookingFormValues {
  email: string;
}

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email address is required"),
});

export default function BookingForm({
  providerId,
  serviceId,
  date,
  slot,
  serviceName,
  providerName,
  price,
  isOpen,
  onClose,
}: BookingFormProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const bookingMutation = useCreateBooking(providerId);
  const queryClient = useQueryClient();

  const attemptRef = useRef<{
    fingerprint: string;
    key: string;
  } | null>(null);

  const [booking, setBooking] = useState<CreateBookingResponse | null>(null);

  const [bookingError, setBookingError] = useState("");

  // Open and close the native dialog when the parent controls isOpen.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Redirect after the confirmation has been visible for a few seconds.
  useEffect(() => {
    if (!booking) return;

    const timeout = window.setTimeout(() => {
      router.push("/");
    }, 7000);

    return () => window.clearTimeout(timeout);
  }, [booking, router]);

  const handleSubmit = async (values: BookingFormValues) => {
    setBookingError("");

    // API slots are HH:mm strings. Convert the selected local date/time
    // into the ISO timestamp expected by the booking endpoint.
    const localDateTime = new Date(`${date}T${slot.start}:00`);

    if (Number.isNaN(localDateTime.getTime())) {
      setBookingError("Unable to process the selected appointment time.");
      return;
    }

    const startsAt = localDateTime.toISOString();

    // Reuse the idempotency key for the exact same booking attempt.
    const fingerprint = JSON.stringify({
      providerId,
      serviceId,
      date,
      start: slot.start,
      email: values.email,
    });

    if (attemptRef.current?.fingerprint !== fingerprint) {
      attemptRef.current = {
        fingerprint,
        key: crypto.randomUUID(),
      };
    }

    try {
      const result = await bookingMutation.mutateAsync({
        serviceId,
        idempotencyKey: attemptRef.current.key,
        startsAt,
        email: values.email,
      });

      setBooking(result);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const backendMessage = error.response?.data?.message;

        if (status === 409) {
          setBookingError(
            backendMessage ||
              "This appointment slot is no longer available. Please select another time.",
          );

          await queryClient.invalidateQueries({
            queryKey: bookingKeys.slots(),
          });

          return;
        }

        if (status && status >= 400 && status < 500) {
          setBookingError(backendMessage || "Unable to complete your booking.");

          return;
        }
      }

      setBookingError(
        "We couldn't confirm the booking response. Your booking may still have been created. Please check before attempting another booking.",
      );
    }
  };

  const handleDialogCancel = (
    event: React.SyntheticEvent<HTMLDialogElement>,
  ) => {
    event.preventDefault();

    // Keep the confirmation visible once the booking has succeeded.
    if (!booking) {
      onClose();
    }
  };

  return (
    <BookingDialog
      ref={dialogRef}
      aria-labelledby="booking-dialog-title"
      onCancel={handleDialogCancel}
      onClick={(event) => {
        if (event.target === event.currentTarget && !booking) {
          onClose();
        }
      }}
    >
      <BookingFormContainer>
        {booking ? (
          <>
            <BookingDialogHeader>
              <div>
                <CelebrationIcon
                  viewBox="0 0 64 64"
                  role="img"
                  aria-label="Congratulations"
                >
                  <circle className="badge" cx="32" cy="32" r="22" />
                  <path className="check" d="m21 32 8 8 15-17" />
                  <path className="spark" d="M32 2v7M32 55v7M2 32h7M55 32h7" />
                </CelebrationIcon>
                <h3 id="booking-dialog-title">
                  Your appointment is confirmed!
                </h3>
                <p>We&lsquo;ve successfully reserved your appointment.</p>
              </div>
            </BookingDialogHeader>

            <BookingSummary>
              <strong>{serviceName}</strong>
              <p>Provider: {providerName}</p>
              <p>
                Appointment:{" "}
                {new Date(booking.startsAt).toLocaleString("en-NG", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
              <p>Amount: ₦{price.toLocaleString("en-NG")}</p>
              <p>Booking reference: {booking.id}</p>
            </BookingSummary>

            <FeedbackMessage role="status" aria-live="polite">
              You’ll be redirected to browse services shortly.
            </FeedbackMessage>

            <SubmitButton type="button" onClick={() => router.push("/")}>
              Browse more services
            </SubmitButton>
          </>
        ) : (
          <>
            <BookingDialogHeader>
              <div>
                <h3 id="booking-dialog-title">Complete your booking</h3>
                <p>Enter your email to confirm this appointment.</p>
              </div>

              <CloseButton
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
              >
                ×
              </CloseButton>
            </BookingDialogHeader>

            <BookingSummary>
              <strong>{serviceName}</strong>
              <p>Provider: {providerName}</p>
              <p>
                Date:{" "}
                {new Date(`${date}T00:00:00`).toLocaleDateString("en-NG", {
                  dateStyle: "long",
                })}
              </p>
              <p>
                Time: {slot.start} – {slot.end}
              </p>
              <p>Price: ₦{price.toLocaleString("en-NG")}</p>
            </BookingSummary>

            <Formik
              initialValues={{ email: "" }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form>
                  <FormField>
                    <label htmlFor="booking-email">Email address</label>

                    <Field
                      id="booking-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                    />

                    <ErrorMessage name="email" component="span" />
                  </FormField>

                  {bookingError && (
                    <FeedbackMessage role="alert">
                      {bookingError}
                    </FeedbackMessage>
                  )}

                  <SubmitButton
                    type="submit"
                    disabled={isSubmitting || bookingMutation.isPending}
                  >
                    {bookingMutation.isPending ? (
                      <OrbProgressLabel state="working">
                        Confirming booking...
                      </OrbProgressLabel>
                    ) : (
                      "Confirm booking"
                    )}
                  </SubmitButton>
                </Form>
              )}
            </Formik>
          </>
        )}
      </BookingFormContainer>
    </BookingDialog>
  );
}
