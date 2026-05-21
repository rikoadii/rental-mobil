"use client";

import {
  CarFront,
  Check,
  Edit,
  Plus,
  Search,
  SlidersHorizontal,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAdmin } from "@/src/admin/admin-context";
import { adminFormatRupiah } from "@/src/admin/data";
import type { AdminCar, AdminCarStatus } from "@/src/admin/types";

export default function FleetView() {
  const { cars, addCar, updateCar, deleteCar } = useAdmin();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<AdminCar | null>(null);

  // Form fields
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [type, setType] = useState("MPV");
  const [transmission, setTransmission] = useState<"Manual" | "Automatic">(
    "Automatic",
  );
  const [fuelType, setFuelType] = useState("Bensin");
  const [seats, setSeats] = useState(7);
  const [priceWithout, setPriceWithout] = useState(450_000);
  const [priceWith, setPriceWith] = useState(600_000);
  const [imageUrl, setImageUrl] = useState("");
  const [status, setStatus] = useState<AdminCarStatus>("available");

  function openAddModal() {
    setEditingCar(null);
    setName("");
    setBrand("");
    setType("MPV");
    setTransmission("Automatic");
    setFuelType("Bensin");
    setSeats(7);
    setPriceWithout(450_000);
    setPriceWith(600_000);
    setImageUrl("");
    setStatus("available");
    setIsModalOpen(true);
  }

  // Open the modal automatically if redirected with ?new=1 from the sidebar.
  useEffect(() => {
    if (searchParams.get("new") === "1") {
      openAddModal();
    }
  }, [searchParams]);

  function openEditModal(car: AdminCar) {
    setEditingCar(car);
    setName(car.name);
    setBrand(car.brand);
    setType(car.type);
    setTransmission(car.transmission);
    setFuelType(car.fuel_type);
    setSeats(car.seats);
    setPriceWithout(car.price_per_day_without_driver);
    setPriceWith(car.price_per_day_with_driver);
    setImageUrl(car.image_url);
    setStatus(car.status);
    setIsModalOpen(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const finalImage = imageUrl || "/images/Toyota Avanza.png";
    const data = {
      name,
      brand,
      type,
      transmission,
      fuel_type: fuelType,
      seats: Number(seats),
      price_per_day_without_driver: Number(priceWithout),
      price_per_day_with_driver: Number(priceWith),
      image_url: finalImage,
      status,
    };
    if (editingCar) {
      updateCar({ ...editingCar, ...data });
    } else {
      addCar(data);
    }
    setIsModalOpen(false);
  }

  // KPIs
  const totalCount = cars.length;
  const rentedCount = cars.filter((c) => c.status === "rented").length;
  const maintenanceCount = cars.filter((c) => c.status === "maintenance").length;
  const availableCount = cars.filter((c) => c.status === "available").length;

  const filteredCars = cars.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || c.status === selectedStatus;
    const matchesType = selectedType === "all" || c.type === selectedType;
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          {
            label: "Total Vehicles",
            value: totalCount,
            color: "border-l-slate-400 bg-slate-50 text-slate-800",
            subtitle: "All Registered Cars",
          },
          {
            label: "Currently Rented",
            value: rentedCount,
            color: "border-l-blue-600 bg-blue-50/50 text-blue-700",
            subtitle: "Active Bookings",
          },
          {
            label: "In Service / Workshop",
            value: maintenanceCount,
            color: "border-l-amber-500 bg-amber-50 text-amber-800",
            subtitle: "Under Maintenance",
          },
          {
            label: "Available to Rent",
            value: availableCount,
            color: "border-l-emerald-600 bg-emerald-50 text-emerald-800",
            subtitle: "Ready for Customer",
          },
        ].map((kpi, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-2xl border-l-[6px] border border-slate-200/60 shadow-xs flex flex-col justify-between ${kpi.color}`}
          >
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              {kpi.label}
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-black tracking-tight">
                {kpi.value}
              </span>
              <span className="text-[10px] font-bold opacity-60">unit</span>
            </div>
            <p className="text-[10px] font-medium opacity-70 mt-1">{kpi.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600 transition-all duration-150"
              placeholder="Filter by name, brand or type..."
            />
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
              <span>Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-transparent border-none outline-none font-bold text-slate-800 cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="available">Available</option>
                <option value="rented">Rented</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
              <span>Type:</span>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="bg-transparent border-none outline-none font-bold text-slate-800 cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="MPV">MPV</option>
                <option value="SUV">SUV</option>
                <option value="City Car">City Car</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>
            <button
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className={`px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                showAdvancedFilters
                  ? "bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200"
                  : ""
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>More Filters</span>
            </button>
            <button
              onClick={openAddModal}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs shadow-md shadow-blue-500/10 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              <span>Add New Vehicle</span>
            </button>
          </div>
        </div>

        {showAdvancedFilters && (
          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">
                Minimum Space
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-lg text-xs font-semibold">
                <option value="any">Any Seats</option>
                <option value="5">Min 5 seats</option>
                <option value="7">Min 7 seats</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">
                Transmission
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-lg text-xs font-semibold">
                <option value="any">All Transmissions</option>
                <option value="Automatic">Automatic only</option>
                <option value="Manual">Manual only</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">
                Price Scale Sort
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-lg text-xs font-semibold">
                <option value="none">Default order</option>
                <option value="asc">Rate: Low to High</option>
                <option value="desc">Rate: High to Low</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-auto">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <th className="py-4 px-6">Vehicle Specification</th>
                <th className="py-4 px-4">Classification</th>
                <th className="py-4 px-4">Rate (Lepas Kunci)</th>
                <th className="py-4 px-4">Rate (Dengan Sopir)</th>
                <th className="py-4 px-4">Current Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
              {filteredCars.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-slate-400 font-semibold"
                  >
                    <CarFront className="w-12 h-12 stroke-[1.5] text-slate-300 mx-auto" />
                    <p className="text-sm mt-2">
                      No vehicles found matching the active filters.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredCars.map((car) => (
                  <tr
                    key={car.id}
                    className="hover:bg-slate-50/55 transition-colors group"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={car.image_url}
                          alt={car.name}
                          className="w-16 h-11 object-cover rounded-lg border border-slate-200 bg-slate-50 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="font-extrabold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                            {car.name}
                          </p>
                          <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                            {car.brand} • SQL ID #{car.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-bold text-slate-800">{car.type}</div>
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 mt-0.5">
                        <span className="font-semibold">{car.transmission}</span>
                        <span>•</span>
                        <span className="font-semibold">{car.fuel_type}</span>
                        <span>•</span>
                        <span className="font-semibold">{car.seats} Kursi</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-xs font-black text-slate-900 leading-none">
                        {adminFormatRupiah(car.price_per_day_without_driver)}
                      </div>
                      <div className="text-[9px] text-slate-400 uppercase tracking-wide mt-1.5 font-bold">
                        Per Hari
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-xs font-black text-slate-950 leading-none">
                        {adminFormatRupiah(car.price_per_day_with_driver)}
                      </div>
                      <div className="text-[9px] text-slate-400 uppercase tracking-wide mt-1.5 font-bold">
                        Per Hari
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold tracking-tight ${
                          car.status === "available"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : car.status === "rented"
                            ? "bg-blue-50 text-blue-700 border border-blue-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            car.status === "available"
                              ? "bg-emerald-500"
                              : car.status === "rented"
                              ? "bg-blue-500"
                              : "bg-amber-500"
                          }`}
                        ></span>
                        <span className="capitalize">
                          {car.status === "maintenance"
                            ? "In Workshop"
                            : car.status}
                        </span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-90 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEditModal(car)}
                          title="Ubah Rincian"
                          className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Hapus ${car.name} dari database admin?`)) {
                              deleteCar(car.id);
                            }
                          }}
                          title="Hapus Mobil"
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <CarFront className="w-6 h-6 text-blue-600" />
                <h3 className="text-base font-extrabold text-slate-900">
                  {editingCar
                    ? `Ubah Kontrol Mobil: ID #${editingCar.id}`
                    : "Registrasi Unit Mobil Baru"}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Nama Seri Mobil
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Toyota Innova Zenix"
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600 focus:bg-white"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Merek (Brand)
                  </label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Contoh: Toyota, Honda, Mitsubishi"
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Kategori / Tipe
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
                  >
                    <option value="MPV">MPV</option>
                    <option value="SUV">SUV</option>
                    <option value="City Car">City Car</option>
                    <option value="Luxury">Luxury</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Transmisi
                  </label>
                  <select
                    value={transmission}
                    onChange={(e) =>
                      setTransmission(e.target.value as "Manual" | "Automatic")
                    }
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Bahan Bakar
                  </label>
                  <input
                    type="text"
                    required
                    value={fuelType}
                    onChange={(e) => setFuelType(e.target.value)}
                    placeholder="Bensin/Diesel"
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Kapasitas Kursi
                  </p>
                  <input
                    type="number"
                    required
                    min={2}
                    max={12}
                    value={seats}
                    onChange={(e) => setSeats(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div className="col-span-2">
                  <p className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    URL Foto Mobil
                  </p>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="/images/Honda Brio.png atau https://..."
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Tarif Lepas Kunci
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                      Rp
                    </span>
                    <input
                      type="number"
                      required
                      value={priceWithout}
                      onChange={(e) => setPriceWithout(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-xs font-bold focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Tarif Dengan Driver
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                      Rp
                    </span>
                    <input
                      type="number"
                      required
                      value={priceWith}
                      onChange={(e) => setPriceWith(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-xs font-bold focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                  Status Operasional Unit
                </label>
                <div className="flex gap-4">
                  {[
                    {
                      val: "available" as const,
                      lbl: "Tersedia (Available)",
                      color: "border-emerald-600 text-emerald-700 bg-emerald-50/50",
                    },
                    {
                      val: "rented" as const,
                      lbl: "Sedang Disewa (Rented)",
                      color: "border-blue-600 text-blue-700 bg-blue-50/50",
                    },
                    {
                      val: "maintenance" as const,
                      lbl: "Bengkel (Maintenance)",
                      color: "border-amber-500 text-amber-700 bg-amber-50",
                    },
                  ].map((st) => (
                    <button
                      key={st.val}
                      type="button"
                      onClick={() => setStatus(st.val)}
                      className={`flex-1 py-3 px-2 border rounded-xl text-xs font-extrabold focus:outline-none transition-all ${
                        status === st.val
                          ? `${st.color} border-2 ring-2 ring-blue-600/10`
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {st.lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center">
                <p className="text-xs font-bold text-slate-700 mb-1">
                  Upload Photo Gallery (Sandbox)
                </p>
                <p className="text-[10px] text-slate-400 mb-2">
                  Simulated drag-and-drop file upload engine compatible with storage
                  path mapping.
                </p>
                <div className="inline-block px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-black text-slate-700 cursor-not-allowed uppercase">
                  Pilih Berkas Image
                </div>
              </div>
            </form>

            <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex justify-between items-center sm:flex-row gap-2">
              <span className="text-[10px] text-slate-400 font-bold leading-none hidden sm:block">
                Auto-saves to system cache
              </span>
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 sm:flex-initial px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  onClick={handleSubmit}
                  className="flex-1 sm:flex-initial px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-extrabold transition-colors cursor-pointer flex items-center justify-center gap-1"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
