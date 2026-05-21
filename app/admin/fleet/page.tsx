import type { Metadata } from "next";
import { Suspense } from "react";
import FleetView from "@/src/admin/components/FleetView";

export const metadata: Metadata = { title: "Fleet" };

export default function AdminFleetPage() {
  return (
    <>
      <header className="mb-6">
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          Fleet Management
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Monitor, add, and manage your vehicle inventory.
        </p>
      </header>
      <Suspense fallback={null}>
        <FleetView />
      </Suspense>
    </>
  );
}
