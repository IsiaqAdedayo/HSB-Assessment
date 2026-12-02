import axios, { type AxiosInstance } from "axios";

export const HSBApi: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 20_000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

interface ApiErrorResponse {
  message?: string | string[];
}

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const status = error.response?.status;
    const backendMessage = error.response?.data?.message;

    if (!error.response) {
      if (error.code === "ECONNABORTED") {
        return "The request took too long. Please try again.";
      }

      return "Unable to connect. Please check your connection and try again.";
    }

    switch (status) {
      case 400:
        return (
          extractMessage(backendMessage) ??
          "The request could not be processed. Please check your details."
        );

      case 404:
        return (
          extractMessage(backendMessage) ??
          "The requested resource could not be found."
        );

      case 409:
        return (
          extractMessage(backendMessage) ??
          "This appointment is no longer available. Please choose another."
        );

      case 429:
        return "Too many requests. Please wait a moment and try again.";

      default:
        if (status && status >= 500) {
          return "Something went wrong on our end. Please try again.";
        }

        return (
          extractMessage(backendMessage) ??
          "Something went wrong. Please try again."
        );
    }
  }

  return "An unexpected error occurred. Please try again.";
}

function extractMessage(message?: string | string[]): string | undefined {
  if (Array.isArray(message)) {
    return message.length > 0 ? message.join(". ") : undefined;
  }

  return typeof message === "string" && message.trim() ? message : undefined;
}
