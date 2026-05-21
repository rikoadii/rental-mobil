"use client";

import {
  AlertCircle,
  Building,
  CheckCircle2,
  CreditCard,
  Download,
  Receipt,
  RotateCcw,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAdmin } from "@/src/admin/admin-context";
import { adminFormatRupiah } from "@/src/admin/data";
import type { AdminBooking } from "@/src/admin/types";

export default function PaymentsView() {
  const { payments, bookings, refundDeposit } = useAdmin();
  const [activeTab, setActiveTab] = useState<"history" | "deposits">("history");
  const [selectedReceipt, setSelectedReceipt] = useState<AdminBooking | null>(
    null,
  );

  const depositsList = bookings.filter(
    (b) => b.deposit_status === "holding" || b.deposit_status === "refunded",
  );

  function statusBadgeClass(status: string): string {
    switch (status) {
      case "success":
      case "settled":
        return "bg-emerald-50 text-emerald-700 border border-emerald-200";
      case "pending":
        return "bg-amber-50 text-amber-700 border border-amber-200";
      default:
        return "bg-red-50 text-red-700 border border-red-200";
    }
  }

  function handleRefund(b: AdminBooking) {
    refundDeposit(b.id);
    setSelectedReceipt({
      ...b,
      deposit_status: "refunded",
      deposit_refund_receipt: `RECP-${Math.floor(100000 + Math.random() * 900000)}`,
    });
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-1.5 p-1 bg-slate-100 rounded-xl">
          <button
            onClick={() => setActiveTab("history")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === "history"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            History Transaksi
          </button>
          <button
            onClick={() => setActiveTab("deposits")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all relative ${
              activeTab === "deposits"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Security Deposit (
            {depositsList.filter((d) => d.deposit_status === "holding").length})
          </button>
        </div>
        <span className="text-xs text-slate-400 font-bold hidden sm:block">
          Virtual Account Real-Time Settlement Active
        </span>
      </div>

      {activeTab === "history" ? (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-blue-600" />
              <span>Log Aliran Kas (Settled)</span>
            </h4>
            <span className="text-xs font-bold text-slate-400">
              {payments.length} transaksi dikonfirmasi
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left table-auto">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  <th className="py-4 px-6">Transaction ID</th>
                  <th className="py-4 px-4">Booking Code</th>
                  <th className="py-4 px-4">Penyewa</th>
                  <th className="py-4 px-4">Kanal Pembayaran</th>
                  <th className="py-4 px-4">Waktu Settlement</th>
                  <th className="py-4 px-4">Total Settled</th>
                  <th className="py-4 px-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-100/55 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-slate-800">
                      {p.transaction_id}
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-blue-600 font-bold block">
                        #{p.booking?.booking_code}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {p.booking?.car?.name}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-900 font-extrabold">
                      {p.booking?.user?.name}
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 font-bold">
                        <Building className="w-3.5 h-3.5 text-slate-400" />
                        <span>{p.payment_type}</span>
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-500 font-medium">
                      {p.settlement_time
                        ? new Date(p.settlement_time).toLocaleString()
                        : "Real-time"}
                    </td>
                    <td className="py-4 px-4 font-black text-slate-950">
                      {adminFormatRupiah(p.gross_amount)}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tight ${statusBadgeClass(
                          p.status,
                        )}`}
                      >
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">
                  Refund Security Deposit
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Uang jaminan wajib dikembalikan ke rekening bank penyewa setelah
                  mobil dikembalikan dalam kondisi baik.
                </p>
              </div>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden bg-white">
                {depositsList.length === 0 ? (
                  <div className="py-12 text-center text-slate-400 font-medium">
                    Semua jaminan deposit sudah dikembalikan ke penyewa.
                  </div>
                ) : (
                  depositsList.map((dep) => (
                    <div
                      key={dep.id}
                      className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-slate-50/50 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-slate-900">
                            #{dep.booking_code}
                          </span>
                          <span>•</span>
                          <span className="text-xs font-extrabold text-blue-600">
                            {dep.user?.name}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">{dep.car?.name}</p>
                        <p className="text-[10px] text-slate-500 font-medium">
                          Tanggal Selesai Rental: {dep.end_date}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide text-right">
                            Nilai Jaminan
                          </p>
                          <p className="text-sm font-black text-slate-950 mt-0.5">
                            {adminFormatRupiah(dep.deposit_amount)}
                          </p>
                        </div>
                        {dep.deposit_status === "holding" ? (
                          <button
                            onClick={() => handleRefund(dep)}
                            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-extrabold shadow transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-4 h-4 text-emerald-400" />
                            <span>Konfirmasi Refund</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => setSelectedReceipt(dep)}
                            className="px-3.5 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100/70 rounded-xl text-xs font-black transition-colors flex items-center gap-1.5 cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Telah Direfund</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="xl:col-span-1">
            {selectedReceipt ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md relative space-y-5">
                <button
                  onClick={() => setSelectedReceipt(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="text-center pt-2 border-b border-slate-100 pb-4 space-y-1">
                  <Receipt className="w-10 h-10 text-emerald-600 mx-auto" strokeWidth={1.5} />
                  <h5 className="text-sm font-black text-slate-900 mt-1">
                    Struk Pertanggungjawaban Refund
                  </h5>
                  <p className="text-[9px] text-slate-400 font-mono">
                    Receipt Reference: #{selectedReceipt.deposit_refund_receipt}
                  </p>
                </div>
                <div className="space-y-3 text-xs leading-relaxed font-semibold">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[9px]">
                      Pelanggan:
                    </span>
                    <span className="text-slate-900 font-bold">
                      {selectedReceipt.user?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[9px]">
                      Rekening:
                    </span>
                    <span className="text-slate-800 font-bold text-right">
                      BCA • 731-098-112A
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[9px]">
                      Unit Kendaraan:
                    </span>
                    <span className="text-slate-800 font-bold">
                      {selectedReceipt.car?.name}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-dashed border-slate-200 pt-3">
                    <span className="text-slate-500 font-bold">
                      Dana Dikembalikan:
                    </span>
                    <span className="text-sm font-black text-slate-950">
                      {adminFormatRupiah(selectedReceipt.deposit_amount)}
                    </span>
                  </div>
                </div>
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex gap-2.5 items-start">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Transfer disimulasikan seketika via integrasi corporate banking
                    API.
                  </span>
                </div>
                <button
                  onClick={() => window.print()}
                  className="w-full py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-slate-400" />
                  <span>Cetak Tanda Terima</span>
                </button>
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 text-center space-y-3">
                <AlertCircle className="w-10 h-10 text-slate-500 mx-auto" />
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Tanda Terima Transfer
                </h5>
                <p className="text-[10px] leading-relaxed text-slate-300">
                  Klik tombol Konfirmasi Refund di samping untuk meluncurkan visual
                  struk pengembalian via BCA Virtual Account.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
