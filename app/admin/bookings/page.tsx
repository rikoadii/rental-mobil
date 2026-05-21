import type { Metadata } from "next";
import BookingsView from "@/src/admin/components/BookingsView";

export const metadata: Metadata = { title: "Bookings" };

export default function AdminBookingsPage() {
  return (
    <>
      <header className="mb-6">
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          Booking Management
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Review and manage all vehicle reservations.
        </p>
      </header>
      <BookingsView />
    </>
  );
}
