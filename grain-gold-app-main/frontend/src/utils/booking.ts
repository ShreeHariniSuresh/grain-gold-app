import { Booking } from "@/types/booking";

const KEY = "warehouse_bookings";

export function getBookings(): Booking[] {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function saveBookings(bookings: Booking[]) {
  localStorage.setItem(KEY, JSON.stringify(bookings));
}
