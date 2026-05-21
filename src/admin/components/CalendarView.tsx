"use client";

import {
  ArrowRight,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  User,
} from "lucide-react";
import { useState } from "react";
import { useAdmin } from "@/src/admin/admin-context";
import type { AdminBooking } from "@/src/admin/types";

const DATES = [
  { dateStr: "2026-05-24", dayNum: 24, dayName: "Mon" },
  { dateStr: "2026-05-25", dayNum: 25, dayName: "Tue" },
  { dateStr: "2026-05-26", dayNum: 26, dayName: "Wed" },
  { dateStr: "2026-05-27", dayNum: 27, dayName: "Thu" },
  { dateStr: "2026-05-28", dayNum: 28, dayName: "Fri" },
  { dateStr: "2026-05-29", dayNum: 29, dayName: "Sat" },
  { dateStr: "2026-05-30", dayNum: 30, dayName: "Sun" },
];

interface HoverInfo {
  customerName: string;
  bookingCode: string;
  carName: string;
  start: string;
  end: string;
}

export default function CalendarView() {
  const { cars, bookings } = useAdmin();
  const [hovered, setHovered] = useState<HoverInfo | null>(null);

  function bookingFor(carId: number, dateStr: string): AdminBooking | null {
    return (
      bookings.find((b) => {
        if (b.car_id !== carId) return false;
        if (b.status === "cancelled") return false;
        const date = new Date(dateStr);
        const start = new Date(b.start_date);
        const end = new Date(b.end_date);
        date.setHours(0, 0, 0, 0);
        start.setHours(0, 0, 0, 0);
        end.setHours(0, 0, 0, 0);
        return date >= start && date <= end;
      }) ?? null
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
              Live Scheduler Timeline
            </span>
          </div>
          <h3 className="text-lg font-black text-slate-900 tracking-tight">
            Alokasi & Pemakaian Armada
          </h3>
          <p className="text-xs text-slate-400">
            Gantt-style scheduler for tracking active rentals, drivers
            availability, and workshop schedules.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 border border-slate-200 rounded-xl text-xs font-bold text-slate-700">
            <span className="px-3.5 py-1.5 bg-white text-slate-900 shadow-sm rounded-lg">
              Bulan Mei 2026
            </span>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 p-1 rounded-xl">
            <button className="p-1.5 hover:bg-white rounded-lg text-slate-600 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-1.5 hover:bg-white rounded-lg text-slate-600 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[800px] divide-y divide-slate-100">
              <div className="grid grid-cols-10 bg-slate-50/50 text-center text-xs font-black text-slate-400 py-3.5 uppercase tracking-wider border-b border-slate-200">
                <div className="col-span-3 text-left pl-6">Armada Mobil</div>
                {DATES.map((d, idx) => (
                  <div
                    key={idx}
                    className="col-span-1 border-l border-slate-200 py-1 font-extrabold text-slate-700"
                  >
                    <p className="text-[10px] text-slate-400 uppercase tracking-tight">
                      {d.dayName}
                    </p>
                    <p className="text-sm font-black text-slate-900 mt-0.5">
                      {d.dayNum}
                    </p>
                  </div>
                ))}
              </div>

              {cars.map((car) => (
                <div
                  key={car.id}
                  className="grid grid-cols-10 items-center justify-center py-4 bg-white hover:bg-slate-50/30 transition-colors"
                >
                  <div className="col-span-3 pl-6 flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={car.image_url}
                      alt=""
                      className="w-12 h-8 object-cover rounded border border-slate-200 bg-slate-100 shrink-0"
                    />
                    <div className="truncate">
                      <p className="font-extrabold text-slate-900 text-xs truncate leading-snug">
                        {car.name}
                      </p>
                      <p className="text-[10px] text-slate-400 capitalize font-medium">
                        {car.transmission} • {car.type}
                      </p>
                    </div>
                  </div>

                  {DATES.map((d, dIdx) => {
                    const booking = bookingFor(car.id, d.dateStr);
                    const isMaintenance =
                      car.status === "maintenance" &&
                      car.id === 3 &&
                      d.dayNum >= 24 &&
                      d.dayNum <= 28;
                    return (
                      <div
                        key={dIdx}
                        className="col-span-1 border-l border-slate-200 h-10 flex items-center justify-center -my-3.5 px-1 bg-slate-50/35 relative"
                      >
                        {booking ? (
                          <div
                            onMouseEnter={() =>
                              setHovered({
                                customerName: booking.user?.name || "",
                                bookingCode: booking.booking_code,
                                carName: car.name,
                                start: booking.start_date,
                                end: booking.end_date,
                              })
                            }
                            onMouseLeave={() => setHovered(null)}
                            className="w-full py-2 bg-blue-600/90 text-[10px] text-white font-extrabold rounded-md text-center truncate shadow-sm cursor-pointer hover:bg-blue-700 transition-colors mx-0.5 border border-blue-700 outline-none leading-none select-none flex flex-col justify-center items-center px-1"
                          >
                            <span className="truncate w-full leading-none">
                              {booking.user?.name}
                            </span>
                            <span className="text-[8px] opacity-75 mt-0.5 leading-none">
                              {booking.booking_code}
                            </span>
                          </div>
                        ) : isMaintenance ? (
                          <div className="w-full py-2 bg-amber-500/90 text-slate-950 font-black rounded-lg text-center truncate border border-amber-600 text-[9px] uppercase leading-none select-none flex items-center justify-center gap-0.5 px-1">
                            <span>Service</span>
                          </div>
                        ) : (
                          <span className="text-[10px] text-slate-300 select-none">
                            •
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3.5">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Keterangan Jadwal
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 bg-blue-600 rounded border border-blue-700 block shrink-0"></span>
                <span className="text-xs font-bold text-slate-700">
                  Unit Aktif Disewa
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 bg-amber-500 rounded border border-amber-600 block shrink-0"></span>
                <span className="text-xs font-bold text-slate-700">
                  Maintenance / Bengkel
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 bg-slate-100 rounded border border-slate-200 block shrink-0"></span>
                <span className="text-xs font-bold text-slate-500">
                  Tersedia
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
            {hovered ? (
              <div className="space-y-3.5">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 bg-blue-500 text-white text-[9px] font-black rounded uppercase">
                    Jadwal Aktif
                  </span>
                  <span className="text-[10px] text-blue-400 font-extrabold font-mono">
                    #{hovered.bookingCode}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">
                    Penyewa:
                  </p>
                  <p className="text-sm font-extrabold text-white flex items-center gap-2">
                    <User className="w-4 h-4 text-slate-400" />
                    <span>{hovered.customerName}</span>
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">
                    Armada Mobil:
                  </p>
                  <p className="text-xs font-black text-slate-200 flex items-center gap-2">
                    <CarFront className="w-4 h-4 text-slate-400" />
                    <span>{hovered.carName}</span>
                  </p>
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="font-extrabold">{hovered.start}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-extrabold">{hovered.end}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-6 text-center text-slate-400 space-y-2">
                <Info
                  className="w-8 h-8 text-slate-600 mx-auto"
                  strokeWidth={1.5}
                />
                <p className="text-xs font-bold">Arahkan Kursor</p>
                <p className="text-[10px] leading-relaxed">
                  Hover salah satu blok jadwal aktif biru untuk melihat rincian
                  penyewa & kendaraan.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
