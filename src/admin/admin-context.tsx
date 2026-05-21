"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  ADMIN_BOOKINGS,
  ADMIN_CARS,
  ADMIN_PAYMENTS,
  ADMIN_VERIFICATIONS,
} from "./data";
import type {
  AdminBooking,
  AdminBookingStatus,
  AdminCar,
  AdminPayment,
  AdminVerificationProfile,
} from "./types";

interface AdminContextValue {
  cars: AdminCar[];
  bookings: AdminBooking[];
  payments: AdminPayment[];
  verifications: AdminVerificationProfile[];

  // Fleet
  addCar: (car: Omit<AdminCar, "id" | "slug">) => void;
  updateCar: (car: AdminCar) => void;
  deleteCar: (id: number) => void;

  // Bookings
  addBooking: (input: NewBookingInput) => void;
  updateBookingStatus: (id: number, status: AdminBookingStatus) => void;

  // Payments / Deposits
  refundDeposit: (bookingId: number) => void;

  // Verifications
  approveVerification: (id: number) => void;
  rejectVerification: (id: number, reason: string) => void;
}

interface NewBookingInput {
  user_id: number;
  car_id: number;
  rental_type: "lepas_kunci" | "dengan_sopir";
  start_date: string;
  end_date: string;
  pickup_time: string;
  pickup_location: string;
  dropoff_location: string;
}

const AdminContext = createContext<AdminContextValue | null>(null);

function diffDaysInclusive(startISO: string, endISO: string): number {
  const start = new Date(startISO);
  const end = new Date(endISO);
  const ms = end.getTime() - start.getTime();
  return Math.max(1, Math.round(ms / (24 * 60 * 60 * 1000)) + 1);
}

const DEFAULT_USER = {
  id: 1,
  name: "Budi Santoso",
  email: "budi.santoso@email.com",
  phone: "+62 812-3456-7890",
};

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [cars, setCars] = useState<AdminCar[]>(ADMIN_CARS);
  const [bookings, setBookings] = useState<AdminBooking[]>(ADMIN_BOOKINGS);
  const [payments] = useState<AdminPayment[]>(ADMIN_PAYMENTS);
  const [verifications, setVerifications] = useState<AdminVerificationProfile[]>(
    ADMIN_VERIFICATIONS,
  );

  /* ---------------- Fleet ---------------- */
  const addCar = useCallback((car: Omit<AdminCar, "id" | "slug">) => {
    setCars((prev) => {
      const nextId = prev.reduce((max, c) => Math.max(max, c.id), 0) + 1;
      return [
        {
          ...car,
          id: nextId,
          slug: car.name.toLowerCase().replace(/\s+/g, "-"),
        },
        ...prev,
      ];
    });
  }, []);

  const updateCar = useCallback((car: AdminCar) => {
    setCars((prev) => prev.map((c) => (c.id === car.id ? car : c)));
  }, []);

  const deleteCar = useCallback((id: number) => {
    setCars((prev) => prev.filter((c) => c.id !== id));
  }, []);

  /* ---------------- Bookings ---------------- */
  const addBooking = useCallback(
    (input: NewBookingInput) => {
      setBookings((prev) => {
        const nextId = prev.reduce((max, b) => Math.max(max, b.id), 0) + 1;
        const car = cars.find((c) => c.id === input.car_id);
        if (!car) return prev;

        const totalDays = diffDaysInclusive(input.start_date, input.end_date);
        const baseAmount = car.price_per_day_without_driver * totalDays;
        const driverAmount =
          input.rental_type === "dengan_sopir" ? 150_000 * totalDays : 0;
        const depositAmount = car.type === "Luxury" ? 1_000_000 : 500_000;

        const newBooking: AdminBooking = {
          id: nextId,
          booking_code: `BM-${1000 + nextId}`,
          user_id: input.user_id,
          car_id: input.car_id,
          user: DEFAULT_USER,
          car,
          rental_type: input.rental_type,
          start_date: input.start_date,
          end_date: input.end_date,
          pickup_time: input.pickup_time,
          pickup_location: input.pickup_location,
          dropoff_location: input.dropoff_location,
          total_days: totalDays,
          status: "pending",
          base_amount: baseAmount,
          driver_amount: driverAmount,
          deposit_amount: depositAmount,
          grand_total: baseAmount + driverAmount + depositAmount + 25_000,
          deposit_status: "holding",
        };
        return [newBooking, ...prev];
      });
    },
    [cars],
  );

  const updateBookingStatus = useCallback(
    (id: number, status: AdminBookingStatus) => {
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status } : b)),
      );
    },
    [],
  );

  /* ---------------- Deposit ---------------- */
  const refundDeposit = useCallback((bookingId: number) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              deposit_status: "refunded",
              deposit_refund_receipt: `RECP-${Math.floor(
                100000 + Math.random() * 900000,
              )}`,
            }
          : b,
      ),
    );
  }, []);

  /* ---------------- Verifications ---------------- */
  const approveVerification = useCallback((id: number) => {
    setVerifications((prev) =>
      prev.map((v) =>
        v.id === id
          ? {
              ...v,
              status_verification: "verified",
              verified_at: new Date().toISOString(),
              rejection_reason: undefined,
            }
          : v,
      ),
    );
  }, []);

  const rejectVerification = useCallback((id: number, reason: string) => {
    setVerifications((prev) =>
      prev.map((v) =>
        v.id === id
          ? {
              ...v,
              status_verification: "rejected",
              rejection_reason: reason,
            }
          : v,
      ),
    );
  }, []);

  const value = useMemo<AdminContextValue>(
    () => ({
      cars,
      bookings,
      payments,
      verifications,
      addCar,
      updateCar,
      deleteCar,
      addBooking,
      updateBookingStatus,
      refundDeposit,
      approveVerification,
      rejectVerification,
    }),
    [
      cars,
      bookings,
      payments,
      verifications,
      addCar,
      updateCar,
      deleteCar,
      addBooking,
      updateBookingStatus,
      refundDeposit,
      approveVerification,
      rejectVerification,
    ],
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin must be used inside <AdminProvider>");
  }
  return ctx;
}
