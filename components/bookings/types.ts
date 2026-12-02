export interface BookingItem {
  serviceId: string;
  quantity: number;
}

export interface AvailabilityCalendarRequest {
  month: number;
  year: number;
  items: BookingItem[];
}

export interface CalendarDay {
  date: string;
  status: string;
}

export interface AvailabilityCalendarResponse {
  calendar: CalendarDay[];
}

export interface AvailableSlotsRequest {
  date: string;
  items: BookingItem[];
}

export interface AvailableSlot {
  start: string;
  end: string;
}

export interface AvailableSlotsResponse {
  slots: AvailableSlot[];
}

export interface CreateBookingRequest {
  serviceId: string;
  idempotencyKey: string;
  startsAt: string;
  email: string;
}

export interface BookingResponse {
  providerId: string;
  id: string;
  serviceId: string;
  startsAt: string;
}

export interface AvailabilityCalendarRequest {
  month: number;
  year: number;
  items: {
    serviceId: string;
    quantity: number;
  }[];
}

export interface AvailabilityCalendarDay {
  date: string;
  status: string;
}

export interface AvailabilityCalendarResponse {
  calendar: AvailabilityCalendarDay[];
}

export interface AvailableSlotsRequest {
  date: string;
  items: {
    serviceId: string;
    quantity: number;
  }[];
}

export interface AvailableSlot {
  start: string;
  end: string;
}

export interface AvailableSlotsResponse {
  slots: AvailableSlot[];
}

export interface AvailabilityCalendarRequest {
  month: number; // 1 = January, 12 = December
  year: number;
  items: {
    serviceId: string;
    quantity: number;
  }[];
}

export interface CreateBookingRequest {
  serviceId: string;
  idempotencyKey: string;
  startsAt: string;
  email: string;
}

export interface CreateBookingResponse {
  providerId: string;
  id: string;
  serviceId: string;
  startsAt: string;
}
