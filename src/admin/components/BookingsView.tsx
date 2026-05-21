"use client";

import {
  Calendar,
  ClipboardList,
  Clock,
  Compass,
  Key,
  MapPin,
  Plus,
  Printer,
  Search,
  User as UserIcon,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAdmin } from "@/src/admin/admin-context";
import { adminFormatRupiah } from "@/src/admin/data";
import type { AdminBooking, AdminBookingStatus } from "@/src/admin/types";

export default function BookingsView() {
  const { bookings, cars, addBooking, updateBookingStatus } = useAdmin();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState<AdminBooking | null>(
    null,
  );

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [formCarId, setFormCarId] = useState("");
  const [formStartDate, setFormStartDate] = useState("2026-05-24");
  const [formEndDate, setFormEndDate] = useState("2026-05-26");
  const [formPickupTime, setFormPickupTime] = useState("10:00");
  const [formPickupLocation, setFormPickupLocation] = useState("");
  const [formDropoffLocation, setFormDropoffLocation] = useState("");
  const [formRentalType, setFormRentalType] = useState<
    "lepas_kunci" | "dengan_sopir"
  >("lepas_kunci");

  function handleCreateBooking(e: React.FormEvent) {
    e.preventDefault();
    if (!formCarId) {
      window.alert("Please select a vehicle first.");
      return;
    }
    addBooking({
      user_id: 1,
      car_id: Number(formCarId),
      rental_type: formRentalType,
      start_date: formStartDate,
      end_date: formEndDate,
      pickup_time: formPickupTime,
      pickup_location: formPickupLocation || "BukaMobil Office Jakarta",
      dropoff_location: formDropoffLocation || "BukaMobil Office Jakarta",
    });
    setIsCreateOpen(false);
    setFormCarId("");
    setFormPickupLocation("");
    setFormDropoffLocation("");
  }

  const filteredBookings = bookings.filter((b) => {
    const custName = b.user?.name || "";
    const carName = b.car?.name || "";
    const matchesSearch =
      b.booking_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      custName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  function statusBadgeClass(status: string): string {
    switch (status) {
      case "pending":
        return "bg-gray-100 text-gray-700 border border-gray-300";
      case "confirmed":
        return "bg-emerald-50 text-emerald-700 border border-emerald-200";
      case "on_journey":
        return "bg-blue-50 text-blue-700 border border-blue-200";
      case "returned":
        return "bg-purple-50 text-purple-700 border border-purple-200";
      case "completed":
        return "bg-teal-50 text-teal-700 border border-teal-200";
      case "cancelled":
        return "bg-red-50 text-red-700 border border-red-200";
      default:
        return "bg-slate-100 text-slate-700";
    }
  }

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600"
              placeholder="Search booking ID or customer..."
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
              <span className="text-slate-400">Filters:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent border-none outline-none font-bold text-slate-800 cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending Approval</option>
                <option value="confirmed">Confirmed</option>
                <option value="on_journey">On Journey</option>
                <option value="returned">Returned</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <button
              onClick={() => setIsCreateOpen(true)}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs shadow-md shadow-blue-500/10 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create Reservation</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: list + detail */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div
          className={
            selectedBooking
              ? "xl:col-span-2 space-y-4"
              : "xl:col-span-3 space-y-4"
          }
        >
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-blue-600" />
                <span>Reservations Log</span>
              </h3>
              <span className="text-xs text-slate-400 font-bold">
                {filteredBookings.length} bookings found
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left table-auto">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                    <th className="py-4 px-6">Booking Details</th>
                    <th className="py-4 px-4">User Contact</th>
                    <th className="py-4 px-4">Period</th>
                    <th className="py-4 px-4">Status</th>
                    <th className="py-4 px-4">Amount</th>
                    <th className="py-4 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-12 text-center text-slate-400 font-bold"
                      >
                        No reservations registered yet.
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map((b) => (
                      <tr
                        key={b.id}
                        className={`hover:bg-slate-50 transition-colors ${
                          selectedBooking?.id === b.id
                            ? "bg-blue-50/45 text-blue-900 border-l-4 border-blue-600"
                            : ""
                        }`}
                      >
                        <td className="py-4 px-6">
                          <div>
                            <button
                              onClick={() => setSelectedBooking(b)}
                              className="font-extrabold text-blue-600 hover:underline cursor-pointer block text-sm text-left"
                            >
                              #{b.booking_code}
                            </button>
                            <span className="text-slate-900 font-extrabold mt-0.5 block">
                              {b.car?.name || "Toyota Avanza"}
                            </span>
                            <span className="text-[10px] uppercase text-slate-400 font-bold block mt-1">
                              {b.rental_type === "lepas_kunci"
                                ? "🚗 Lepas Kunci"
                                : "👤 Dengan Sopir"}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-slate-600">
                          <p className="font-extrabold text-slate-900">
                            {b.user?.name}
                          </p>
                          <p className="text-[10px] mt-0.5">{b.user?.phone}</p>
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-bold text-slate-800">
                            {b.start_date}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1">
                            S/D {b.end_date}
                          </p>
                          <span className="inline-block mt-1 px-1.5 py-0.5 bg-slate-100 text-slate-600 font-bold rounded text-[9px]">
                            {b.total_days} Hari
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tight ${statusBadgeClass(
                              b.status,
                            )}`}
                          >
                            {b.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-black text-slate-950">
                          {adminFormatRupiah(b.grand_total)}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => setSelectedBooking(b)}
                            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold rounded-lg text-[10px] uppercase transition-colors select-none cursor-pointer"
                          >
                            Rincian
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {selectedBooking && (
          <div className="xl:col-span-1 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-md p-6 relative">
              <button
                onClick={() => setSelectedBooking(null)}
                className="absolute top-4 right-4 p-1.5 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-5">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">
                  KODE RESERVASI
                </span>
                <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5 mt-0.5">
                  #{selectedBooking.booking_code}
                </h3>
                <span
                  className={`inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wide leading-none ${statusBadgeClass(
                    selectedBooking.status,
                  )}`}
                >
                  {selectedBooking.status.replace("_", " ")}
                </span>
              </div>

              {/* Status update */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl mb-4 space-y-2">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  Perbarui Status Pembagian Kendaraan
                </p>
                <div className="flex gap-2">
                  <select
                    value={selectedBooking.status}
                    onChange={(e) => {
                      const next = e.target.value as AdminBookingStatus;
                      updateBookingStatus(selectedBooking.id, next);
                      setSelectedBooking({ ...selectedBooking, status: next });
                    }}
                    className="flex-1 bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold focus:outline-none"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="on_journey">On Journey</option>
                    <option value="returned">Returned</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  {selectedBooking.status === "confirmed" && (
                    <button
                      onClick={() => {
                        updateBookingStatus(selectedBooking.id, "on_journey");
                        setSelectedBooking({
                          ...selectedBooking,
                          status: "on_journey",
                        });
                      }}
                      className="px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-black flex items-center justify-center gap-1 cursor-pointer select-none"
                      title="Serah Terima Kunci Fisik Mobil"
                    >
                      <Key className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4 mb-5 border-b border-slate-100 pb-5">
                <div className="flex gap-3 text-slate-600">
                  <Compass className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      Pengambilan
                    </h4>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">
                      {selectedBooking.pickup_location}
                    </p>
                    <p className="text-[10px] text-slate-500 font-medium mt-1">
                      Pukul {selectedBooking.pickup_time} WIB
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 text-slate-600">
                  <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      Pengembalian
                    </h4>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">
                      {selectedBooking.dropoff_location}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 text-slate-600">
                  <Calendar className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      Rent Period
                    </h4>
                    <p className="text-xs font-extrabold text-slate-900 mt-0.5">
                      {selectedBooking.start_date}{" "}
                      <span className="text-slate-400 font-medium">hingga</span>{" "}
                      {selectedBooking.end_date}
                    </p>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded mt-1.5 inline-block">
                      Duration: {selectedBooking.total_days} Hari Kalender
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-5 border-b border-slate-100 pb-5">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                  Spesifikasi Unit
                </p>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedBooking.car?.image_url}
                    alt="Vehicle"
                    className="w-16 h-11 object-cover rounded-lg border border-slate-100 shrink-0"
                  />
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">
                      {selectedBooking.car?.name}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {selectedBooking.car?.brand} •{" "}
                      {selectedBooking.car?.transmission} •{" "}
                      {selectedBooking.car?.fuel_type}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-5 border-b border-slate-100 pb-5">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                  Penyewa (Customer)
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">
                      {selectedBooking.user?.name}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {selectedBooking.user?.phone}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 bg-slate-50 p-4 border border-slate-200 rounded-xl mb-5">
                <div className="flex justify-between text-xs font-medium text-slate-600">
                  <span>Sewa Mobil ({selectedBooking.total_days} hari)</span>
                  <span>{adminFormatRupiah(selectedBooking.base_amount)}</span>
                </div>
                {selectedBooking.driver_amount > 0 && (
                  <div className="flex justify-between text-xs font-medium text-slate-600">
                    <span>Sopir Profesional</span>
                    <span>
                      {adminFormatRupiah(selectedBooking.driver_amount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-xs font-medium text-slate-600">
                  <span>Jaminan Security Deposit (Refundable)</span>
                  <span>{adminFormatRupiah(selectedBooking.deposit_amount)}</span>
                </div>
                <div className="border-t border-dashed border-slate-200 pt-2 flex justify-between text-sm font-black text-slate-950">
                  <span>Total Tagihan</span>
                  <span>{adminFormatRupiah(selectedBooking.grand_total)}</span>
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-slate-500" />
                  <span>Cetak Invoice</span>
                </button>
                {selectedBooking.status === "confirmed" && (
                  <button
                    onClick={() => {
                      updateBookingStatus(selectedBooking.id, "on_journey");
                      setSelectedBooking({
                        ...selectedBooking,
                        status: "on_journey",
                      });
                    }}
                    className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow"
                  >
                    <Key className="w-4 h-4" />
                    <span>Serah Kunci</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Manual booking modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex justify-between items-center">
              <h3 className="text-base font-extrabold text-slate-900">
                Buat Reservasi Manual (Admin)
              </h3>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="text-slate-400 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateBooking} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  Pilih Unit Kendaraan
                </label>
                <select
                  required
                  value={formCarId}
                  onChange={(e) => setFormCarId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs font-semibold focus:outline-none"
                >
                  <option value="">-- Silakan Pilih Mobil --</option>
                  {cars
                    .filter((c) => c.status === "available")
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.type}) -{" "}
                        {adminFormatRupiah(c.price_per_day_without_driver)}/hari
                      </option>
                    ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                    Mulai Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={formStartDate}
                    onChange={(e) => setFormStartDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                    Selesai Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={formEndDate}
                    onChange={(e) => setFormEndDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                    Opsi Sewa
                  </label>
                  <select
                    value={formRentalType}
                    onChange={(e) =>
                      setFormRentalType(
                        e.target.value as "lepas_kunci" | "dengan_sopir",
                      )
                    }
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold focus:outline-none"
                  >
                    <option value="lepas_kunci">Lepas Kunci</option>
                    <option value="dengan_sopir">
                      Dengan Sopir (+ Rp 150.000/hari)
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                    Waktu Jemput
                  </label>
                  <input
                    type="time"
                    required
                    value={formPickupTime}
                    onChange={(e) => setFormPickupTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  Lokasi Penjemputan
                </label>
                <input
                  type="text"
                  required
                  placeholder="Bandara Soekarno Hatta T3 atau alamat kantor"
                  value={formPickupLocation}
                  onChange={(e) => setFormPickupLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  Lokasi Pengembalian
                </label>
                <input
                  type="text"
                  placeholder="(opsional, default = lokasi pengambilan)"
                  value={formDropoffLocation}
                  onChange={(e) => setFormDropoffLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs font-semibold"
                />
              </div>
              <div className="bg-slate-50 p-4 border border-slate-200 rounded-xl space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                  ALOKASI OTOMATIS CUSTOMER
                </p>
                <p className="text-xs font-extrabold text-slate-800">
                  Budi Santoso (Loyal Customer)
                </p>
                <p className="text-[10px] text-slate-500 font-medium">
                  +62 812-3456-7890 • budi.santoso@email.com
                </p>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex gap-2.5 items-start text-xs text-amber-800">
                <Clock className="w-4 h-4 mt-0.5" />
                <span>
                  Pembayaran disimulasikan otomatis lunas via virtual account BCA
                  untuk keperluan review.
                </span>
              </div>
              <div className="border-t border-slate-200 pt-4 flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 bg-white border border-slate-200 rounded-xl font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow cursor-pointer"
                >
                  Konfirmasi Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
