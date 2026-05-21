/**
 * Domain types for the BukaMobil UI.
 *
 * Mirrors the shape used by the original Google AI Studio prototype so the
 * existing screen logic can be ported with minimal changes.
 */

export type DriverType = "Lepas Kunci" | "Dengan Sopir";

export type CarType = "City Car" | "MPV" | "SUV" | "Premium";

export type Transmission = "Matik" | "Manual";

export interface Car {
  id: string;
  name: string;
  description: string;
  type: CarType;
  transmission: Transmission;
  fuel: string;
  seats: number;
  pricePerDay: number;
  /** Optional original price (used to render a strike-through "before promo" price). */
  originalPrice?: number;
  /** Optional badge label (e.g. "Best Seller", "Family Choice"). */
  tag?: string;
  image: string;
}

export interface SearchQuery {
  pickupLocation: string;
  startDate: string;
  time: string;
  duration: number;
  driverType: DriverType;
}

export type BookingStatus =
  | "Waiting Verification"
  | "Active"
  | "Completed"
  | "Cancelled";

export interface Booking {
  id: string;
  carId: string;
  carName: string;
  carImage: string;
  carType: CarType;
  transmission: Transmission;
  startDate: string;
  endDate: string;
  pickupLocation: string;
  duration: number;
  totalPrice: number;
  status: BookingStatus;
  ktpDoc?: string;
  simDoc?: string;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  membership: string;
}
