"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Info,
  Sparkles,
  Upload,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "@/src/app-context";
import { formatPrice } from "@/src/data";
import type { Booking, Car, DriverType } from "@/src/types";

interface CheckoutViewProps {
  selectedCar: Car;
}

export default function CheckoutView({ selectedCar }: CheckoutViewProps) {
  const router = useRouter();
  const { searchQuery, addBooking, isLoggedIn } = useApp();

  // If user lands here unauthenticated, bounce them to sign-in.
  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/signin");
    }
  }, [isLoggedIn, router]);

  const initialDriverType: DriverType = searchQuery?.driverType ?? "Lepas Kunci";
  const initialDuration = searchQuery?.duration ?? 3;
  const initialPickup = searchQuery?.pickupLocation ?? "Jakarta (CGK Airport)";
  const initialStart =
    searchQuery?.startDate ?? new Date().toISOString().substring(0, 10);

  const [duration, setDuration] = useState<number>(initialDuration);
  const [driverType, setDriverType] = useState<DriverType>(initialDriverType);
  const [pickupInput, setPickupInput] = useState<string>(initialPickup);
  const [startDateStr, setStartDateStr] = useState<string>(initialStart);

  const [ktpDoc, setKtpDoc] = useState<File | null>(null);
  const [ktpPreview, setKtpPreview] = useState<string>("");
  const [simDoc, setSimDoc] = useState<File | null>(null);
  const [simPreview, setSimPreview] = useState<string>("");

  const [activeStep] = useState<number>(2);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<string>("BCA Virtual Account");

  // Revoke object URLs to avoid memory leaks.
  useEffect(() => {
    return () => {
      if (ktpPreview) URL.revokeObjectURL(ktpPreview);
      if (simPreview) URL.revokeObjectURL(simPreview);
    };
  }, [ktpPreview, simPreview]);

  function handleKtpChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setKtpDoc(file);
    setKtpPreview(URL.createObjectURL(file));
  }

  function handleSimChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSimDoc(file);
    setSimPreview(URL.createObjectURL(file));
  }

  // Pricing
  const pricePerDay = selectedCar.pricePerDay;
  const rentCost = pricePerDay * duration;
  const driverCost = driverType === "Dengan Sopir" ? 150_000 * duration : 0;
  const platformFee = 25_000;
  const depositCost = 500_000;
  const totalBill = rentCost + driverCost + platformFee + depositCost;

  function handleProceedToPayment() {
    if (!ktpDoc) {
      window.alert("Mohon unggah dokumen E-KTP Anda terlebih dahulu.");
      return;
    }
    if (!simDoc) {
      window.alert("Mohon unggah dokumen SIM A Anda terlebih dahulu.");
      return;
    }
    setShowPaymentModal(true);
  }

  function handleFinalConfirm() {
    const newBooking: Booking = {
      id: "BK-" + Math.floor(1000 + Math.random() * 9000),
      carId: selectedCar.id,
      carName: selectedCar.name,
      carImage: selectedCar.image,
      carType: selectedCar.type,
      transmission: selectedCar.transmission,
      startDate: startDateStr,
      endDate: new Date(
        new Date(startDateStr).getTime() + duration * 24 * 60 * 60 * 1000,
      )
        .toISOString()
        .substring(0, 10),
      pickupLocation: pickupInput,
      duration,
      totalPrice: totalBill,
      status: "Waiting Verification",
      ktpDoc: ktpDoc?.name,
      simDoc: simDoc?.name,
      createdAt: new Date().toISOString(),
    };

    addBooking(newBooking);
    setShowPaymentModal(false);
    router.push("/dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div
      className="flex-grow pt-8 pb-20 px-4 md:px-8 w-full max-w-7xl mx-auto bg-slate-50 relative"
      id="checkout-container"
    >
      <button
        onClick={() => router.push("/browse")}
        className="inline-flex items-center text-blue-700 font-bold text-sm hover:underline mb-8 cursor-pointer group"
        id="btn-back-to-browse"
      >
        <ArrowLeft className="w-4 h-4 mr-1.5 transition-transform group-hover:-translate-x-1" />
        Kembali ke Detail Sewa
      </button>

      <div className="mb-10" id="checkout-title-panel">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Checkout BukaMobil
        </h1>
        <p className="text-gray-500 text-sm">
          Selesaikan langkah-langkah di bawah ini untuk mengonfirmasi pesanan Anda.
        </p>
      </div>

      {/* Progress bar */}
      <div
        className="mb-12 flex items-center w-full max-w-3xl"
        id="checkout-progress-bar"
      >
        <div className="flex-1 relative">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-white z-10 font-bold relative text-sm">
              <Check className="w-4 h-4" />
            </div>
            <div className="h-1 bg-blue-700 flex-1 mx-2"></div>
          </div>
          <div className="mt-2 absolute -left-4 w-24 text-center">
            <span className="text-xs font-bold text-blue-700">Detail Sewa</span>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold z-10 text-sm transition-all ${
                activeStep >= 2
                  ? "bg-blue-600 text-white ring-4 ring-blue-100"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {activeStep > 2 ? <Check className="w-4 h-4" /> : "2"}
            </div>
            <div
              className={`h-1 flex-1 mx-2 transition-colors ${
                activeStep > 2 ? "bg-blue-600" : "bg-gray-200"
              }`}
            ></div>
          </div>
          <div className="mt-2 absolute -left-4 w-24 text-center">
            <span
              className={`text-xs font-bold ${
                activeStep >= 2
                  ? "text-blue-600 font-extrabold"
                  : "text-gray-500"
              }`}
            >
              Dokumen
            </span>
          </div>
        </div>
        <div className="relative">
          <div className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold z-10 text-sm transition-all ${
                activeStep === 3
                  ? "bg-blue-600 text-white ring-4 ring-blue-100"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              3
            </div>
          </div>
          <div className="mt-2 absolute -left-4 w-24 text-center">
            <span
              className={`text-xs font-bold ${
                activeStep === 3
                  ? "text-blue-600 font-extrabold"
                  : "text-gray-500"
              }`}
            >
              Pembayaran
            </span>
          </div>
        </div>
      </div>

      <div
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        id="checkout-main-grid"
      >
        {/* Forms */}
        <div className="lg:col-span-8 space-y-6">
          <section className="bg-white rounded-xl shadow-xs border border-gray-200 p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-500" />
              Konfigurasi Sewa
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                  Durasi Sewa
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value, 10))}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50 text-gray-800 focus:bg-white"
                >
                  <option value={1}>1 Hari</option>
                  <option value={2}>2 Hari</option>
                  <option value={3}>3 Hari (Rekomendasi Nyaman)</option>
                  <option value={5}>5 Hari</option>
                  <option value={7}>1 Minggu</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                  Metode Pengemudi
                </label>
                <select
                  value={driverType}
                  onChange={(e) => setDriverType(e.target.value as DriverType)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50 text-gray-800 focus:bg-white"
                >
                  <option value="Lepas Kunci">Lepas Kunci (Bebas Kemudi)</option>
                  <option value="Dengan Sopir">
                    Dengan Sopir (+ Rp 150rb/hari)
                  </option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                  Lokasi Pengambilan
                </label>
                <input
                  type="text"
                  value={pickupInput}
                  onChange={(e) => setPickupInput(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50 text-gray-800 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                  Mulai Tanggal
                </label>
                <input
                  type="date"
                  value={startDateStr}
                  onChange={(e) => setStartDateStr(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-gray-50 text-gray-800 focus:bg-white"
                />
              </div>
            </div>
          </section>

          <section
            className="bg-white rounded-xl shadow-xs border border-gray-200 p-6 md:p-8"
            id="document-form-section"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Lengkapi Dokumen Verifikasi
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Sesuai kebijakan penyewaan BukaMobil, kami membutuhkan dokumen
              identitas resmi Anda.
            </p>

            <div className="bg-blue-50 border border-blue-200 flex p-4 rounded-lg mb-8 items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-blue-900">
                  Keamanan Data Terjamin
                </h4>
                <p className="text-xs text-blue-700 mt-1 leading-relaxed font-medium">
                  Seluruh dokumen Anda akan dienkripsi di server kami dan hanya
                  digunakan untuk kepentingan validasi penyewaan mobil. BukaMobil
                  tidak akan pernah menyebarkan data pribadi Anda ke pihak luar.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <UploadBlock
                id="ktp"
                title="Kartu Tanda Penduduk (E-KTP)"
                helper="Pastikan seluruh bagian KTP terlihat jelas"
                file={ktpDoc}
                preview={ktpPreview}
                onChange={handleKtpChange}
              />
              <UploadBlock
                id="sim"
                title="Surat Izin Mengemudi (SIM A)"
                helper="Wajib bagi penyewa yang mengemudi sendiri"
                file={simDoc}
                preview={simPreview}
                onChange={handleSimChange}
              />
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4" id="checkout-sidebar-column">
          <aside
            className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24 shadow-xs"
            id="rincian-biaya-card"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-4 border-b border-gray-100">
              Rincian Pembayaran
            </h3>

            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-dashed border-gray-200 shrink-0">
              <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden shrink-0 border border-gray-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedCar.image}
                  alt={selectedCar.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">
                  {selectedCar.name}
                </h4>
                <p className="text-xs text-gray-400 font-medium mt-0.5">
                  {driverType} • {selectedCar.transmission}
                </p>
              </div>
            </div>

            <div className="space-y-3.5 mb-6 text-sm" id="calc-bill-list">
              <div className="flex justify-between text-gray-500 gap-3">
                <span>
                  Harga Sewa ({formatPrice(pricePerDay)} x {duration} Hari)
                </span>
                <span className="text-gray-900 font-semibold whitespace-nowrap">
                  {formatPrice(rentCost)}
                </span>
              </div>
              {driverType === "Dengan Sopir" && (
                <div className="flex justify-between text-gray-500 gap-3">
                  <span>Biaya Pengemudi (Rp 150rb/Hari)</span>
                  <span className="text-gray-900 font-semibold whitespace-nowrap">
                    {formatPrice(driverCost)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-gray-500 gap-3">
                <span>Layanan Sistem Platform</span>
                <span className="text-gray-900 font-semibold whitespace-nowrap">
                  {formatPrice(platformFee)}
                </span>
              </div>
              <div className="flex justify-between text-gray-500 pt-3 border-t border-gray-100 border-dashed gap-3">
                <span className="flex items-center gap-1">
                  Deposit Jaminan
                  <span className="text-[10px] text-gray-400 font-medium">
                    (Dikembalikan)
                  </span>
                </span>
                <span className="text-gray-900 font-semibold whitespace-nowrap">
                  {formatPrice(depositCost)}
                </span>
              </div>
            </div>

            <div className="bg-slate-50 border border-gray-200 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                  Total Tagihan
                </span>
                <span className="text-xl font-extrabold text-blue-700">
                  {formatPrice(totalBill)}
                </span>
              </div>
            </div>

            <button
              onClick={handleProceedToPayment}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-3.5 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
            >
              Lanjut ke Pembayaran
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-center text-gray-400 font-medium mt-3 leading-relaxed">
              Dengan mengklik tombol pembayaran, Anda menyetujui{" "}
              <a href="#" className="text-blue-600 hover:underline">
                Syarat &amp; Ketentuan
              </a>{" "}
              serta asuransi armada BukaMobil.
            </p>
          </aside>
        </div>
      </div>

      {/* Payment modal */}
      {showPaymentModal && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
          id="payment-modal"
        >
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Simulasi Keamanan Pembayaran
            </h3>
            <p className="text-xs text-gray-500 mb-4 pb-4 border-b border-gray-200">
              Silakan pilih metode simulasi rujukan pembayaran Anda di bawah ini:
            </p>
            <div className="space-y-3 mb-6">
              {[
                "BCA Virtual Account",
                "Mandiri Transfer",
                "Credit Card (Stripe Mock)",
                "GoPay / Qris",
              ].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`border p-3.5 rounded-lg flex items-center justify-between cursor-pointer select-none transition-all w-full text-left ${
                    paymentMethod === method
                      ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-100"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <span className="text-sm font-bold text-gray-800">
                    {method}
                  </span>
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      paymentMethod === method
                        ? "border-blue-600 bg-blue-600"
                        : "border-gray-300"
                    }`}
                  >
                    {paymentMethod === method && (
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    )}
                  </div>
                </button>
              ))}
            </div>
            <div className="bg-slate-50 rounded-lg p-3.5 mb-6 border border-gray-200 flex items-center justify-between shrink-0">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Jumlah Tagihan
              </span>
              <span className="text-base font-extrabold text-blue-700">
                {formatPrice(totalBill)}
              </span>
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 text-xs font-bold rounded-lg transition-colors"
              >
                Kembali
              </button>
              <button
                onClick={handleFinalConfirm}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 text-xs font-bold rounded-lg transition-colors shadow-xs flex items-center gap-1.5"
              >
                Konfirmasi Simulasi Lunas
                <Check className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface UploadBlockProps {
  id: string;
  title: string;
  helper: string;
  file: File | null;
  preview: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function UploadBlock({
  id,
  title,
  helper,
  file,
  preview,
  onChange,
}: UploadBlockProps) {
  return (
    <div id={`${id}-upload-block`}>
      <div className="flex justify-between items-end mb-2">
        <label className="text-sm font-bold text-gray-800 flex items-center">
          {title}
          <span className="text-red-500 ml-1 font-extrabold">*</span>
        </label>
        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
          Maks 2MB, JPEG/PNG
        </span>
      </div>
      <div className="border-2 border-dashed border-gray-300 hover:border-blue-500 rounded-xl p-6 flex flex-col items-center justify-center bg-gray-50/40 hover:bg-white transition-all cursor-pointer relative min-h-[160px]">
        <input
          type="file"
          accept="image/*"
          onChange={onChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        {preview ? (
          <div className="flex items-center gap-4 w-full">
            <div className="w-24 h-16 rounded border border-gray-200 overflow-hidden shrink-0 bg-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800 truncate max-w-xs">
                {file?.name ?? "File terpilih"}
              </p>
              <p className="text-xs text-green-600 font-semibold flex items-center gap-1 mt-0.5">
                <Check className="w-4 h-4" /> Berhasil Diunggah
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mx-auto mb-3">
              <Upload className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-blue-600 mb-1">
              Klik untuk mengunggah atau seret file ke sini
            </p>
            <p className="text-xs text-gray-400 font-medium">{helper}</p>
          </div>
        )}
      </div>
    </div>
  );
}
