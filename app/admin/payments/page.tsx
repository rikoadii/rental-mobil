import type { Metadata } from "next";
import PaymentsView from "@/src/admin/components/PaymentsView";

export const metadata: Metadata = { title: "Payments" };

export default function AdminPaymentsPage() {
  return (
    <>
      <header className="mb-6">
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          Financial Management
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Overview of all incoming payments and outgoing deposit refunds.
        </p>
      </header>
      <PaymentsView />
    </>
  );
}
