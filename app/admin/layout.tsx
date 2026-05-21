import type { Metadata } from "next";
import { AdminProvider } from "@/src/admin/admin-context";
import AdminHeader from "@/src/admin/components/AdminHeader";
import AdminSidebar from "@/src/admin/components/AdminSidebar";

export const metadata: Metadata = {
  title: {
    default: "BukaMobil Admin",
    template: "%s · BukaMobil Admin",
  },
  description: "BukaMobil internal management portal.",
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <AdminProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <AdminSidebar />
        <AdminHeader />
        <main className="ml-64 pt-16">
          <div className="p-6 md:p-8 max-w-7xl">{children}</div>
        </main>
      </div>
    </AdminProvider>
  );
}
