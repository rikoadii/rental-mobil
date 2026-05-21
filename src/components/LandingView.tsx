"use client";

import {
  ArrowRight,
  Calendar as CalendarIcon,
  Car as CarIcon,
  CheckCircle,
  Clock,
  FileText,
  HelpCircle,
  Hourglass,
  Key,
  MapPin,
  Search,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/src/app-context";
import { CARS, HERO_BG, formatPrice } from "@/src/data";
import type { Car, DriverType, SearchQuery } from "@/src/types";

const POPULAR_IDS = [
  "honda-brio",
  "toyota-avanza-1",
  "toyota-fortuner",
  "innova-reborn",
];

export default function LandingView() {
  const router = useRouter();
  const { setSearchQuery } = useApp();

  const [driverType, setDriverType] = useState<DriverType>("Lepas Kunci");
  const [location, setLocation] = useState("Jakarta (CGK Airport)");
  const [startDate, setStartDate] = useState(
    new Date().toISOString().substring(0, 10),
  );
  const [time, setTime] = useState("10:00");
  const [duration, setDuration] = useState("3");

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query: SearchQuery = {
      pickupLocation: location,
      startDate,
      time,
      duration: parseInt(duration, 10),
      driverType,
    };
    setSearchQuery(query);
    router.push("/browse");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectCar(car: Car) {
    router.push(`/checkout/${car.id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const popularCars = CARS.filter((c) => POPULAR_IDS.includes(c.id));

  return (
    <div className="flex flex-col flex-grow bg-slate-50" id="landing-container">
      {/* Hero */}
      <section
        className="relative w-full h-[520px] flex items-center justify-center overflow-hidden bg-slate-900"
        id="hero-section"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_BG}
          alt="BukaMobil Hero Background"
          className="absolute inset-0 w-full h-full object-cover object-center z-0 opacity-55"
          referrerPolicy="no-referrer"
          id="hero-img-bg"
        />
        <div
          className="relative z-10 text-center px-6 max-w-4xl mx-auto -mt-16"
          id="hero-text-container"
        >
          <h1
            className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-md"
            id="hero-title"
          >
            Sewa Mobil Aman & Mudah di Sini
          </h1>
          <p
            className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl mx-auto drop-shadow-xs"
            id="hero-description"
          >
            Pilihan armada terlengkap untuk perjalanan bisnis, liburan, atau
            kebutuhan harian Anda. Harga transparan, tanpa biaya tersembunyi.
          </p>
        </div>
      </section>

      {/* Search Widget overlapping the hero */}
      <section
        className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 w-full -mt-24 mb-16"
        id="search-widget-section"
      >
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 border border-slate-200">
          <div className="flex mb-6 border-b border-gray-100" id="search-tabs">
            <button
              onClick={() => setDriverType("Lepas Kunci")}
              className={`pb-3 px-4 font-semibold text-sm transition-all focus:outline-none ${
                driverType === "Lepas Kunci"
                  ? "text-blue-700 border-b-2 border-blue-700 font-bold"
                  : "text-gray-500 hover:text-blue-700"
              }`}
              id="tab-lepas-kunci"
            >
              Lepas Kunci
            </button>
            <button
              onClick={() => setDriverType("Dengan Sopir")}
              className={`pb-3 px-4 font-semibold text-sm transition-all focus:outline-none ${
                driverType === "Dengan Sopir"
                  ? "text-blue-700 border-b-2 border-blue-700 font-bold"
                  : "text-gray-500 hover:text-blue-700"
              }`}
              id="tab-dengan-sopir"
            >
              Dengan Sopir
            </button>
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
            id="search-form"
          >
            <div className="lg:col-span-1" id="field-lokasi">
              <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                Lokasi Pengambilan
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Kota atau Bandara"
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-800"
                  required
                />
              </div>
            </div>

            <div className="lg:col-span-1" id="field-tanggal">
              <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                Tanggal Mulai
              </label>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-800"
                  required
                />
              </div>
            </div>

            <div className="lg:col-span-1" id="field-waktu">
              <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                Waktu Jemput
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-800"
                  required
                />
              </div>
            </div>

            <div className="lg:col-span-1" id="field-durasi">
              <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                Durasi
              </label>
              <div className="relative">
                <Hourglass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full pl-10 pr-8 py-3 border border-gray-300 rounded-lg text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-800 appearance-none"
                >
                  <option value="1">1 Hari</option>
                  <option value="2">2 Hari</option>
                  <option value="3">3 Hari</option>
                  <option value="5">5 Hari</option>
                  <option value="7">1 Minggu</option>
                  <option value="14">2 Minggu</option>
                </select>
              </div>
            </div>

            <div className="lg:col-span-1" id="field-submit">
              <button
                type="submit"
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-sm text-sm"
                id="search-submit-btn"
              >
                <Search className="w-5 h-5" />
                Cari Mobil
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Tiga Langkah Mudah */}
      <section
        className="py-20 bg-gray-100 border-y border-gray-200"
        id="how-it-works"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2
            className="text-3xl font-extrabold text-gray-900 mb-3"
            id="steps-title"
          >
            Tiga Langkah Mudah
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto mb-12">
            Proses sewa mobil tanpa ribet hanya dalam 3 langkah singkat
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-xs border border-gray-200 hover:shadow-md transition-shadow"
              id="step-card-1"
            >
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6">
                <CarIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                1. Pilih Mobil
              </h3>
              <p className="text-sm text-gray-500 text-center leading-relaxed">
                Temukan mobil yang sesuai dengan kebutuhan dan budget Anda dari
                berbagai pilihan armada kami.
              </p>
            </div>
            <div
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-xs border border-gray-200 hover:shadow-md transition-shadow"
              id="step-card-2"
            >
              <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                2. Lengkapi Syarat
              </h3>
              <p className="text-sm text-gray-500 text-center leading-relaxed">
                Unggah dokumen yang diperlukan seperti E-KTP &amp; SIM A Anda dengan
                cepat dan aman melalui platform terenkripsi kami.
              </p>
            </div>
            <div
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-xs border border-gray-200 hover:shadow-md transition-shadow"
              id="step-card-3"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                <Key className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                3. Ambil Kunci
              </h3>
              <p className="text-sm text-gray-500 text-center leading-relaxed">
                Mobil siap digunakan! Ambil langsung di lokasi yang disepakati
                atau dapatkan layanan antar gratis ke depan pintu Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended */}
      <section className="py-20" id="recommendations-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2
                className="text-3xl font-extrabold text-gray-900"
                id="recom-title"
              >
                Armada Pilihan Terpopuler
              </h2>
              <p className="text-gray-500 mt-1">
                Armada andalan pelanggan kami dengan rating tertinggi
              </p>
            </div>
            <button
              onClick={() => router.push("/browse")}
              className="text-blue-600 font-bold text-sm hover:text-blue-700 flex items-center gap-1.5 transition-colors group"
              id="recom-see-all"
            >
              Lihat Semua{" "}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            id="popular-cars-grid"
          >
            {popularCars.map((car) => (
              <div
                key={car.id}
                className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all border border-gray-200 overflow-hidden flex flex-col group"
                id={`popular-car-${car.id}`}
              >
                <div className="h-48 bg-slate-100 relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  {car.tag && (
                    <div className="absolute top-3 left-3 bg-indigo-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-sm shadow-xs uppercase tracking-wider">
                      {car.tag}
                    </div>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                    {car.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium mb-4">
                    {car.description}
                  </p>
                  <div className="flex items-center gap-3 mb-6 text-gray-600 border-t border-gray-100 pt-3">
                    <div className="flex items-center gap-1 text-xs">
                      <Settings className="w-3.5 h-3.5 text-gray-400" />
                      <span>{car.transmission}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                      <Users className="w-3.5 h-3.5 text-gray-400" />
                      <span>{car.seats} Kursi</span>
                    </div>
                  </div>
                  <div className="mt-auto border-t border-gray-100 pt-4 flex justify-between items-end">
                    <div>
                      {car.originalPrice && (
                        <div className="text-[11px] font-medium text-gray-400 line-through mb-0.5">
                          {formatPrice(car.originalPrice)}
                        </div>
                      )}
                      <div className="text-base font-extrabold text-blue-700">
                        {formatPrice(car.pricePerDay)}
                      </div>
                      <div className="text-[10px] text-gray-400 font-medium font-mono">
                        / hari
                      </div>
                    </div>
                    <button
                      onClick={() => selectCar(car)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition-colors shadow-xs"
                    >
                      Pilih
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section
        className="bg-blue-900 py-12 text-white border-t border-blue-800"
        id="trust-badges"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="flex items-center gap-4">
            <ShieldCheck className="w-12 h-12 text-blue-300 shrink-0" />
            <div>
              <h4 className="font-bold text-lg">Keamanan Terjamin</h4>
              <p className="text-sm text-blue-100">
                Semua transaksi & dokumen dilindungi enkripsi militer 256-bit.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <CheckCircle className="w-12 h-12 text-blue-300 shrink-0" />
            <div>
              <h4 className="font-bold text-lg">Kondisi Prima</h4>
              <p className="text-sm text-blue-100">
                Setiap mobil dibersihkan & diservis secara profesional sebelum
                disewa.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <HelpCircle className="w-12 h-12 text-blue-300 shrink-0" />
            <div>
              <h4 className="font-bold text-lg">Layanan 24/7</h4>
              <p className="text-sm text-blue-100">
                Tim bantuan darurat & call center siap melayani Anda kapanpun
                dibutuhkan.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
