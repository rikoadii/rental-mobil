"use client";

import {
  CalendarRange,
  Car as CarIcon,
  CheckCircle,
  Clock,
  Heart,
  History,
  LayoutDashboard,
  Plus,
  Settings as SettingsIcon,
  ShieldAlert,
  Trash2,
  XCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "@/src/app-context";
import { formatPrice } from "@/src/data";
import type { Booking, BookingStatus } from "@/src/types";

const HISTORICAL_BOOKINGS: Booking[] = [
  {
    id: "BK-8842",
    carId: "honda-brio",
    carName: "Honda Brio RS",
    carImage: "/images/Honda Brio Yellow.png",
    carType: "City Car",
    transmission: "Matik",
    startDate: "2026-04-10",
    endDate: "2026-04-12",
    pickupLocation: "Jakarta (CGK Airport)",
    duration: 2,
    totalPrice: 900_000,
    status: "Completed",
    createdAt: "2026-04-09T10:00:00Z",
  },
  {
    id: "BK-2291",
    carId: "toyota-fortuner",
    carName: "Toyota Fortuner 4x4",
    carImage: "/images/Toyota Fortuner.png",
    carType: "SUV",
    transmission: "Matik",
    startDate: "2026-03-01",
    endDate: "2026-03-04",
    pickupLocation: "Surabaya Gubeng",
    duration: 3,
    totalPrice: 3_600_000,
    status: "Completed",
    createdAt: "2026-02-28T08:00:00Z",
  },
];

function getStatusBadge(status: BookingStatus) {
  switch (status) {
    case "Waiting Verification":
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-50 text-yellow-700 text-xs font-bold rounded-full border border-yellow-200">
          <Clock className="w-3.5 h-3.5 text-yellow-600" />
          Waiting Verification
        </span>
      );
    case "Active":
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full border border-blue-200">
          <CarIcon className="w-3.5 h-3.5 text-blue-600" />
          Sedang Jalan (Active)
        </span>
      );
    case "Completed":
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-200">
          <CheckCircle className="w-3.5 h-3.5 text-green-600" />
          Selesai (Completed)
        </span>
      );
    case "Cancelled":
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-full border border-red-200">
          <XCircle className="w-3.5 h-3.5 text-red-600" />
          Dibatalkan
        </span>
      );
    default:
      return null;
  }
}

const TABS = [
  { id: "Overview", label: "Overview", icon: LayoutDashboard },
  { id: "My Bookings", label: "My Bookings", icon: CalendarRange },
  { id: "Vehicle History", label: "Vehicle History", icon: History },
  { id: "Saved Cars", label: "Saved Cars", icon: Heart },
  { id: "Settings", label: "Settings", icon: SettingsIcon },
] as const;

export default function DashboardView() {
  const router = useRouter();
  const { bookings, cancelBooking, isLoggedIn, userProfile } = useApp();

  const [activeTab, setActiveTab] = useState<string>("Overview");

  // Redirect to sign-in if user is not authenticated.
  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/signin");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn || !userProfile) {
    // Render nothing while the redirect kicks in to avoid flashing protected UI.
    return null;
  }

  function navigateBrowse() {
    router.push("/browse");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCancel(id: string) {
    if (window.confirm("Apakah Anda yakin ingin membatalkan pesanan ini?")) {
      cancelBooking(id);
    }
  }

  const allBookings = [...bookings, ...HISTORICAL_BOOKINGS];
  const pendingCount = bookings.filter(
    (b) => b.status === "Waiting Verification",
  ).length;

  return (
    <div
      className="flex-grow flex h-screen overflow-hidden bg-slate-50 border-t border-gray-200"
      id="dashboard-wrapper"
    >
      {/* Sidebar (desktop) */}
      <nav
        className="h-full w-64 border-r border-gray-200 bg-white flex-col py-8 px-4 gap-2 shrink-0 hidden md:flex"
        id="dash-sidebar"
      >
        <div className="mb-6 px-3">
          <h1 className="text-xl font-extrabold text-blue-600 flex items-center gap-2">
            <CarIcon className="w-6 h-6 shrink-0 text-blue-600" />
            BukaMobil
          </h1>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
            Sistem Konsol Member
          </p>
        </div>

        <div
          className="flex items-center gap-3 px-3 mb-8 pb-6 border-b border-gray-100"
          id="dash-user-badge"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={userProfile.avatarUrl}
            alt={userProfile.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-blue-100"
            referrerPolicy="no-referrer"
          />
          <div>
            <p className="text-sm font-bold text-gray-800">{userProfile.name}</p>
            <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-sm">
              {userProfile.membership}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 flex-grow" id="dash-tabs-nav">
          {TABS.map((t) => {
            const active = activeTab === t.id;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`w-full text-left rounded-lg font-semibold flex items-center gap-3 px-4 py-2.5 text-sm transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-xs font-bold"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-950"
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
                {t.id === "My Bookings" && pendingCount > 0 ? (
                  <span className="ml-auto bg-yellow-500 text-yellow-950 text-[9px] font-bold px-2 py-0.5 rounded-full">
                    {pendingCount}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <button
          onClick={navigateBrowse}
          className="bg-blue-50 text-blue-700 font-bold rounded-lg py-3 text-xs flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors border border-blue-200 shadow-3xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Sewa Mobil Baru
        </button>
      </nav>

      {/* Main */}
      <div className="flex-1 overflow-y-auto" id="dash-panel-main">
        {/* Mobile header */}
        <header className="bg-white border-b border-gray-200 shadow-3xs w-full py-4 px-6 sticky top-0 z-10 md:hidden flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <CarIcon className="w-6 h-6 text-blue-600" />
            <h1 className="text-lg font-bold text-gray-900">Konsol BukaMobil</h1>
          </div>
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={userProfile.avatarUrl}
              alt={userProfile.name}
              className="w-9 h-9 rounded-full object-cover border"
              referrerPolicy="no-referrer"
            />
          </div>
        </header>

        <div className="p-6 md:p-8 max-w-5xl mx-auto w-full pb-20">
          <div className="mb-8" id="dash-tab-title-group">
            <h2 className="text-2xl font-extrabold text-gray-900">
              Dashboard Overview - {activeTab}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Pantau &amp; kelola sejarah rental, verifikasi data jaminan, serta
              unduh rincian faktur digital.
            </p>
          </div>

          {activeTab === "Overview" && (
            <div
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              id="overview-grid"
            >
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden flex flex-col">
                  <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/40">
                    <h3 className="text-base font-bold text-gray-800">
                      Recent Bookings
                    </h3>
                    <button
                      onClick={() => setActiveTab("My Bookings")}
                      className="text-xs text-blue-600 hover:underline font-bold"
                    >
                      Lihat Semua
                    </button>
                  </div>
                  <div className="p-4 flex flex-col gap-4">
                    {allBookings.length === 0 ? (
                      <div className="text-center py-10" id="dash-empty-bookings">
                        <CalendarRange className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h4 className="font-bold text-gray-800 text-sm">
                          Belum Ada Aktivitas Rental
                        </h4>
                        <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto mb-4">
                          Mulai perjalanan perdana Anda bersama sistem proteksi
                          premium BukaMobil sekarang.
                        </p>
                        <button
                          onClick={navigateBrowse}
                          className="bg-blue-600 text-white font-semibold text-xs px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                          Cari Mobil Sekarang
                        </button>
                      </div>
                    ) : (
                      allBookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="flex flex-col sm:flex-row gap-4 items-start sm:items-center p-4 rounded-xl border border-gray-200 hover:bg-slate-50/50 transition duration-150"
                        >
                          <div className="w-full sm:w-28 h-16 rounded-lg overflow-hidden shrink-0 border border-gray-200 bg-gray-50">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={booking.carImage}
                              alt={booking.carName}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h4 className="text-sm font-bold text-gray-900">
                                {booking.carName}
                              </h4>
                              <span className="text-[9px] text-gray-400 select-none bg-gray-100 px-1.5 py-0.5 rounded-sm uppercase font-bold">
                                {booking.id}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1 uppercase font-semibold text-[10px]">
                              {booking.pickupLocation} • {booking.startDate} s/d{" "}
                              {booking.endDate}
                            </p>
                            <p className="text-xs font-bold text-blue-700 mt-1">
                              {formatPrice(booking.totalPrice)}
                            </p>
                          </div>
                          <div className="flex sm:flex-col items-start sm:items-end gap-3 w-full sm:w-auto shrink-0 justify-between">
                            {getStatusBadge(booking.status)}
                            {booking.status === "Waiting Verification" && (
                              <button
                                onClick={() => handleCancel(booking.id)}
                                className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1 cursor-pointer"
                                title="Batalkan Pesanan"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Batalkan
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-6">
                  <h3 className="text-base font-bold text-gray-900 mb-2">
                    Panduan Pengembalian Kendaraan
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-500 leading-relaxed mt-4">
                    <div className="bg-slate-50 p-4 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-xs mb-1 flex items-center gap-1.5">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        Aturan BBM Full-to-Full
                      </h4>
                      <p>
                        Mobil diserahkan dalam keadaan bensin penuh dan harus
                        dikembalikan dengan takaran bensin penuh pula.
                      </p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-xs mb-1 flex items-center gap-1.5">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        Toleransi Jam Pengembalian
                      </h4>
                      <p>
                        Dapatkan kelonggaran hingga 1 jam dari durasi resmi purna
                        sewa. Lebih dari itu dikenakan tarif tambahan
                        proporsional per jam.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div
                  className="bg-white rounded-xl shadow-xs border border-gray-200 p-6"
                  id="overview-doc-card"
                >
                  <h3 className="text-base font-bold text-gray-900 mb-4">
                    Document Status
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50/35">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-green-50 text-green-600 flex items-center justify-center">
                          <CheckCircle className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-800">
                            E-KTP Identitas
                          </p>
                          <p className="text-[10px] text-gray-400 font-medium">
                            Verified on Jan 2026
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">
                        Aktif
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50/35">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-red-50 text-red-600 flex items-center justify-center">
                          <ShieldAlert className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-800">
                            SIM A Berkendara
                          </p>
                          <p className="text-[10px] text-red-600 font-bold">
                            Masa tenggang 30 Hari
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded-full">
                        Warning
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      window.alert(
                        "Fitur pembaruan dokumen baru akan dibuka jika sudah mencapai masa kedaluwarsa 7 hari.",
                      )
                    }
                    className="w-full mt-4 py-2.5 border border-gray-300 rounded-lg text-xs font-bold text-gray-700 hover:bg-slate-50 transition cursor-pointer"
                  >
                    Perbarui Dokumen
                  </button>
                </div>

                <div className="bg-blue-600 text-white rounded-xl shadow-xs overflow-hidden relative p-6">
                  <div className="absolute -right-8 -top-8 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                  <h3 className="text-lg font-bold mb-1 relative z-10">
                    Butuh Mobil Mendadak?
                  </h3>
                  <p className="text-xs text-white/80 mb-6 leading-relaxed relative z-10">
                    Konfirmasi pemesanan instan kurang dari 5 menit tersedia
                    untuk seluruh armada &quot;Best Seller&quot;.
                  </p>
                  <button
                    onClick={navigateBrowse}
                    className="w-full py-2.5 bg-white text-blue-600 font-bold text-xs rounded-lg hover:bg-slate-100 transition-colors shadow-sm relative z-10 cursor-pointer"
                  >
                    Pesan Instan Sekarang
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "My Bookings" && (
            <div
              className="bg-white rounded-xl border border-gray-200 p-6 space-y-4"
              id="my-bookings-tab-panel"
            >
              <h3 className="text-lg font-bold text-gray-900 pb-3 border-b">
                Pemesanan Saya
              </h3>
              {allBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="p-5 border border-gray-200 rounded-xl flex flex-col md:flex-row gap-5 items-start md:items-center justify-between hover:bg-slate-50/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={booking.carImage}
                      alt={booking.carName}
                      className="w-20 h-14 object-cover rounded border bg-slate-50 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 hover:text-blue-700 transition-colors flex items-center gap-2">
                        {booking.carName}
                        <span className="text-[9px] text-gray-400 border px-1 rounded bg-slate-50">
                          {booking.id}
                        </span>
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Durasi sewa: {booking.duration} Hari ({booking.startDate}{" "}
                        s/d {booking.endDate})
                      </p>
                      <p className="text-xs text-blue-700 font-bold mt-1">
                        Total Biaya: {formatPrice(booking.totalPrice)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(booking.status)}
                    {booking.status === "Waiting Verification" && (
                      <button
                        onClick={() => handleCancel(booking.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Batalkan Booking"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Vehicle History" && (
            <div
              className="bg-white rounded-xl border border-gray-200 p-6 text-center shadow-xs"
              id="history-tab-panel"
            >
              <History className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-bold text-gray-800 text-base">
                Riwayat Perjalanan Kendaraan
              </h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1 mb-4">
                Umpan balik rincian perjalanan, penjemputan berkala, dan klaim
                asuransi Anda di masa lalu.
              </p>
              <div className="text-left max-w-lg mx-auto bg-slate-50 p-4 rounded-lg border text-xs text-gray-600 divide-y divide-gray-200">
                <div className="py-2.5 flex justify-between">
                  <span>Avanza BK-4390 (Desember 2025)</span>
                  <span className="font-bold text-blue-700">Lunas • Selesai</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span>Innova BK-3351 (November 2025)</span>
                  <span className="font-bold text-blue-700">Lunas • Selesai</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Saved Cars" && (
            <div
              className="bg-white rounded-xl border border-gray-200 p-8 text-center shadow-xs"
              id="saved-tab-panel"
            >
              <Heart className="w-12 h-12 text-red-400 animate-pulse mx-auto mb-3" />
              <h3 className="font-bold text-gray-800 text-base">
                Saved &amp; Wishlist Cars
              </h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1 mb-4">
                Simpan mobil terfavorit Anda untuk mempercepat penelusuran di
                kemudian hari.
              </p>
              <button
                onClick={navigateBrowse}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition"
              >
                Cari &amp; Tandai Klik Hati
              </button>
            </div>
          )}

          {activeTab === "Settings" && (
            <div
              className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs"
              id="settings-tab-panel"
            >
              <h3 className="text-lg font-bold text-gray-900 pb-3 border-b mb-6">
                Pengaturan Profil Akun
              </h3>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    readOnly
                    type="text"
                    value={userProfile.name}
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-gray-50 text-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Email
                  </label>
                  <input
                    readOnly
                    type="email"
                    value={userProfile.email}
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-gray-50 text-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Skema Keanggotaan
                  </label>
                  <input
                    readOnly
                    type="text"
                    value={userProfile.membership}
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-gray-50 text-gray-700"
                  />
                </div>
                <button
                  onClick={() =>
                    window.alert("Profil berhasil disimulasikan up-to-date.")
                  }
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
