"use client";

import {
  Calendar,
  Car,
  ClipboardList,
  CreditCard,
  Plus,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAdmin } from "@/src/admin/admin-context";

const ITEMS = [
  { href: "/admin/fleet", label: "Fleet", icon: Car },
  { href: "/admin/bookings", label: "Bookings", icon: ClipboardList },
  { href: "/admin/calendar", label: "Calendar", icon: Calendar },
  {
    href: "/admin/verification",
    label: "Document Verification",
    icon: ShieldCheck,
  },
  { href: "/admin/payments", label: "Payments", icon: CreditCard },
];

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(href + "/");
}

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { verifications } = useAdmin();
  const pendingCount = verifications.filter(
    (v) => v.status_verification === "pending",
  ).length;

  return (
    <aside
      className="bg-slate-900 text-slate-100 w-64 fixed left-0 top-0 h-screen border-r border-slate-800 flex flex-col pt-6 pb-6 z-40"
      id="side-navbar"
    >
      <Link
        href="/admin"
        className="px-6 mb-8 flex items-center gap-3 hover:opacity-90 transition-opacity"
      >
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
          <Car className="w-6 h-6" strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-lg font-extrabold tracking-tight text-white leading-none">
            BukaMobil
          </h1>
          <p className="text-xs text-slate-400 font-medium">Management Portal</p>
        </div>
      </Link>

      <nav className="flex-1 px-3 space-y-1">
        {ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          const badge =
            item.href === "/admin/verification" && pendingCount > 0
              ? pendingCount
              : undefined;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group relative ${
                active
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "text-slate-400 hover:text-slate-100 hover:bg-slate-800"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                    active
                      ? "text-current"
                      : "text-slate-400 group-hover:text-slate-100"
                  }`}
                />
                <span>{item.label}</span>
              </div>
              {badge !== undefined && (
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-bold leading-none ${
                    active
                      ? "bg-white text-blue-600"
                      : "bg-blue-600/30 text-blue-400"
                  }`}
                >
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 mt-4">
        <button
          onClick={() => router.push("/admin/fleet?new=1")}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-500/20 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add New Fleet
        </button>
      </div>
    </aside>
  );
}
