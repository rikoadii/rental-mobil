/**
 * Admin-domain types — separate from the public-facing types in
 * `src/types.ts` because the admin console maps closer to the eventual
 * Laravel database schema (snake_case fields, numeric IDs, etc.).
 */

export type AdminCarStatus = "available" | "rented" | "maintenance";
export type AdminTransmission = "Manual" | "Automatic";
export type AdminCarCategory = "MPV" | "SUV" | "City Car" | "Luxury";

export interface AdminCar {
  id: number;
  name: string;
  brand: string;
  type: AdminCarCategory | string;
  transmission: AdminTransmission;
  fuel_type: string;
  seats: number;
  price_per_day_without_driver: number;
  price_per_day_with_driver: number;
  image_url: string;
  status: AdminCarStatus;
  slug?: string;
}

export interface AdminUser {
  id: number;
  name: string;
  email?: string;
  phone?: string;
}

export type AdminRentalType = "lepas_kunci" | "dengan_sopir";

export type AdminBookingStatus =
  | "pending"
  | "confirmed"
  | "on_journey"
  | "returned"
  | "completed"
  | "cancelled";

export interface AdminBooking {
  id: number;
  booking_code: string;
  user_id: number;
  car_id: number;
  user?: AdminUser;
  car?: AdminCar;
  rental_type: AdminRentalType;
  start_date: string;
  end_date: string;
  pickup_time: string;
  pickup_location: string;
  dropoff_location: string;
  total_days: number;
  status: AdminBookingStatus;
  base_amount: number;
  driver_amount: number;
  deposit_amount: number;
  grand_total: number;
  deposit_status?: "holding" | "refunded";
  deposit_refund_receipt?: string;
}

export type AdminPaymentStatus = "success" | "settled" | "pending" | "failed";

export interface AdminPayment {
  id: number;
  transaction_id?: string;
  booking_id: number;
  booking?: AdminBooking;
  payment_type?: string;
  settlement_time?: string;
  gross_amount: number;
  status: AdminPaymentStatus;
}

export type AdminVerificationStatus = "pending" | "verified" | "rejected";

export interface AdminVerificationProfile {
  id: number;
  user?: AdminUser;
  status_verification: AdminVerificationStatus;
  nik?: string;
  sim_number?: string;
  social_media_url?: string;
  rejection_reason?: string;
  verified_at?: string;
}
