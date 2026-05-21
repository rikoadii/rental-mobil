import type { Metadata } from "next";
import CalendarView from "@/src/admin/components/CalendarView";

export const metadata: Metadata = { title: "Calendar" };

export default function AdminCalendarPage() {
  return (
    <>
      <header className="mb-6">
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          Fleet Schedule
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage vehicle availability and bookings.
        </p>
      </header>
      <CalendarView />
    </>
  );
}
