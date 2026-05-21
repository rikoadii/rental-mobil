"use client";

import {
  Filter,
  Info,
  MapPin,
  RefreshCw,
  Settings,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useApp } from "@/src/app-context";
import { CARS, formatPrice } from "@/src/data";
import type { Car } from "@/src/types";

const ALL_TRANSMISSIONS = ["Matik", "Manual"] as const;
const ALL_TYPES = ["SUV", "MPV", "City Car", "Premium"] as const;

export default function BrowseView() {
  const router = useRouter();
  const { searchQuery, setSearchQuery } = useApp();

  const [transmissions, setTransmissions] = useState<string[]>([
    "Matik",
    "Manual",
  ]);
  const [carTypes, setCarTypes] = useState<string[]>([
    "SUV",
    "MPV",
    "City Car",
  ]);
  const [maxPrice, setMaxPrice] = useState<number>(1_500_000);

  function toggle(list: string[], setList: (l: string[]) => void, value: string) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  function reset() {
    setTransmissions([...ALL_TRANSMISSIONS]);
    setCarTypes(["SUV", "MPV", "City Car"]);
    setMaxPrice(1_500_000);
  }

  function selectCar(car: Car) {
    router.push(`/checkout/${car.id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const filteredCars = useMemo(() => {
    return CARS.filter((car) => {
      if (!transmissions.includes(car.transmission)) return false;
      if (!carTypes.includes(car.type)) return false;
      if (car.pricePerDay > maxPrice) return false;
      return true;
    });
  }, [transmissions, carTypes, maxPrice]);

  return (
    <div
      className="flex-grow max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col md:flex-row gap-8 bg-slate-50"
      id="browse-container"
    >
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0" id="filter-sidebar">
        {searchQuery && (
          <div
            className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-5"
            id="active-search-badge"
          >
            <h4 className="text-xs font-bold text-blue-800 uppercase flex items-center gap-1.5 mb-1">
              <MapPin className="w-4 h-4 text-blue-600" />
              Pencarian Aktif
            </h4>
            <p className="text-xs text-blue-700 font-medium">
              {searchQuery.pickupLocation}
            </p>
            <div className="flex items-center gap-2 mt-2 text-[10px] text-blue-600 font-medium bg-blue-100/50 px-2.5 py-1 rounded-sm w-fit">
              <span>{searchQuery.driverType}</span>
              <span>•</span>
              <span>{searchQuery.duration} Hari</span>
            </div>
            <button
              onClick={() => setSearchQuery(null)}
              className="text-[11px] text-blue-600 font-semibold underline mt-2 hover:text-blue-800 block text-left"
            >
              Hapus pencarian
            </button>
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24 shadow-xs">
          <div
            className="flex items-center justify-between mb-6"
            id="filter-header"
          >
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              Filter Options
            </h2>
            <button
              onClick={reset}
              className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1"
              id="btn-reset-filters"
            >
              <RefreshCw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Transmission */}
          <div
            className="mb-6 border-b border-gray-100 pb-5"
            id="transmission-filter-group"
          >
            <h3 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-wider text-[11px]">
              Transmission
            </h3>
            <div className="flex flex-col gap-3">
              {ALL_TRANSMISSIONS.map((t) => (
                <label
                  key={t}
                  className="flex items-center gap-3 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={transmissions.includes(t)}
                    onChange={() => toggle(transmissions, setTransmissions, t)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                  />
                  <span className="text-sm text-gray-600 font-medium">
                    {t === "Matik" ? "Matik (Automatic)" : "Manual"}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Car Type */}
          <div
            className="mb-6 border-b border-gray-100 pb-5"
            id="type-filter-group"
          >
            <h3 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-wider text-[11px]">
              Car Type
            </h3>
            <div className="flex flex-col gap-3">
              {ALL_TYPES.map((t) => (
                <label
                  key={t}
                  className="flex items-center gap-3 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={carTypes.includes(t)}
                    onChange={() => toggle(carTypes, setCarTypes, t)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                  />
                  <span className="text-sm text-gray-600 font-medium">{t}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price */}
          <div id="price-filter-group">
            <h3 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-wider text-[11px]">
              Price Range (Per Day)
            </h3>
            <div className="px-1">
              <input
                type="range"
                min={200_000}
                max={1_500_000}
                step={50_000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 mb-2"
              />
              <div className="flex justify-between text-xs text-gray-500 font-bold mt-1">
                <span>Rp 200rb</span>
                <span className="text-blue-700">{formatPrice(maxPrice)}</span>
                <span>Rp 1.5jt+</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Vehicle grid */}
      <section className="flex-grow" id="vehicles-content-panel">
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-gray-200"
          id="available-cars-header"
        >
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">
              Available Vehicles
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Semua armada siap dikemudikan dengan perlindungan asuransi penuh
            </p>
          </div>
          <span
            className="text-sm text-gray-500 font-medium mt-2 sm:mt-0 bg-white px-3.5 py-1.5 rounded-full border border-gray-200 shadow-3xs"
            id="results-count"
          >
            Showing{" "}
            <strong className="text-blue-600">{filteredCars.length}</strong>{" "}
            results
          </span>
        </div>

        {filteredCars.length === 0 ? (
          <div
            className="bg-white border border-gray-200 rounded-xl p-12 text-center"
            id="empty-search-state"
          >
            <SlidersHorizontal className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              Armada Tidak Ditemukan
            </h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto mb-6">
              Tidak ada mobil yang memenuhi kriteria filter Anda saat ini.
              Silakan coba atur ulang filter Anda atau geser slider harga.
            </p>
            <button
              onClick={reset}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-colors shadow-xs"
            >
              Reset Semua Filter
            </button>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            id="vehicles-cards-grid"
          >
            {filteredCars.map((car) => (
              <article
                key={car.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col h-full group"
                id={`car-card-${car.id}`}
              >
                <div className="relative w-full pb-[56.25%] bg-slate-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={car.image}
                    alt={car.name}
                    className="absolute top-0 left-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  {car.tag && (
                    <div className="absolute top-3 left-3 bg-indigo-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-sm shadow-xs uppercase tracking-wider">
                      {car.tag}
                    </div>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-gray-900">
                    {car.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium mb-4">
                    {car.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-gray-100 flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-gray-600">
                      <Users className="w-3.5 h-3.5 text-gray-400" />
                      {car.seats} Seats
                    </span>
                    <span className="bg-gray-100 flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-gray-600">
                      <Settings className="w-3.5 h-3.5 text-gray-400" />
                      {car.transmission}
                    </span>
                    <span className="bg-gray-100 flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-gray-600">
                      <Info className="w-3.5 h-3.5 text-gray-400" />
                      {car.fuel}
                    </span>
                  </div>
                  <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-end">
                    <div>
                      {car.originalPrice && (
                        <div className="text-[11px] font-semibold text-gray-400 line-through mb-0.5">
                          {formatPrice(car.originalPrice)}
                        </div>
                      )}
                      <div className="text-base font-extrabold text-blue-700">
                        {formatPrice(car.pricePerDay)}
                        <span className="text-xs font-normal text-gray-400">
                          /hari
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => selectCar(car)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition-colors shadow-xs"
                    >
                      Sewa Sekarang
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
