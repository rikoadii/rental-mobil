import type { Metadata } from "next";
import DashboardView from "@/src/components/DashboardView";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Pantau pemesanan, status verifikasi dokumen, dan riwayat sewa.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
