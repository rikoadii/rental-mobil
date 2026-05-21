"use client";

import {
  AlertTriangle,
  CheckCircle,
  ChevronRight,
  FileText,
  Info,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { useAdmin } from "@/src/admin/admin-context";
import type { AdminVerificationProfile } from "@/src/admin/types";

export default function VerificationView() {
  const { verifications, approveVerification, rejectVerification } = useAdmin();

  const pendingList = verifications.filter(
    (v) => v.status_verification === "pending",
  );
  const historyList = verifications.filter(
    (v) => v.status_verification !== "pending",
  );

  const [activeTab, setActiveTab] = useState<"pending" | "history">("pending");
  const [selectedProfile, setSelectedProfile] =
    useState<AdminVerificationProfile | null>(
      pendingList[0] ?? verifications[0] ?? null,
    );
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  function statusBadgeClass(status: string): string {
    switch (status) {
      case "pending":
        return "bg-amber-50 text-amber-700 border border-amber-200";
      case "verified":
        return "bg-emerald-50 text-emerald-700 border border-emerald-200";
      case "rejected":
        return "bg-red-50 text-red-700 border border-red-200";
      default:
        return "bg-slate-100 text-slate-700";
    }
  }

  function handleApprove(id: number) {
    approveVerification(id);
    if (selectedProfile?.id === id) {
      setSelectedProfile({
        ...selectedProfile,
        status_verification: "verified",
        verified_at: new Date().toISOString(),
      });
    }
  }

  function handleRejectSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedProfile) return;
    const reason = rejectReason || "Foto blur atau tidak terbaca";
    rejectVerification(selectedProfile.id, reason);
    setSelectedProfile({
      ...selectedProfile,
      status_verification: "rejected",
      rejection_reason: reason,
    });
    setRejectModalOpen(false);
    setRejectReason("");
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-[10px] font-black rounded uppercase">
              Verifikasi Keamanan
            </span>
            <span className="text-xs text-rose-600 font-bold">Wajib Lepas Kunci</span>
          </div>
          <h3 className="text-lg font-black text-slate-900 tracking-tight">
            Antrean Berkas Identitas Customer
          </h3>
          <p className="text-xs text-slate-400">
            Verifikasi NIK (KTP), Nomor SIM A, akun media sosial, dan keaslian
            berkas sebelum kendaraan diserahkan.
          </p>
        </div>
        <div className="flex gap-2.5">
          <span className="px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl text-xs font-black">
            {pendingList.length} Antrean Tertunda
          </span>
          <span className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-500 rounded-xl text-xs font-bold">
            {historyList.length} Sudah Terproses
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-[520px]">
            <div className="flex border-b border-slate-200 text-xs font-bold text-slate-600 bg-slate-50/50">
              <button
                onClick={() => setActiveTab("pending")}
                className={`flex-1 py-3 text-center transition-colors border-b-2 ${
                  activeTab === "pending"
                    ? "border-blue-600 bg-white text-blue-700 font-extrabold"
                    : "border-transparent hover:bg-slate-50"
                }`}
              >
                Tertunda ({pendingList.length})
              </button>
              <button
                onClick={() => setActiveTab("history")}
                className={`flex-1 py-3 text-center transition-colors border-b-2 ${
                  activeTab === "history"
                    ? "border-blue-600 bg-white text-blue-700 font-extrabold"
                    : "border-transparent hover:bg-slate-50"
                }`}
              >
                Histori ({historyList.length})
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
              {(activeTab === "pending" ? pendingList : historyList).length === 0 ? (
                <div className="py-20 text-center text-slate-400 space-y-2">
                  <ShieldCheck
                    className="w-10 h-10 text-slate-300 mx-auto"
                    strokeWidth={1.5}
                  />
                  <p className="text-xs font-bold">Tidak ada berkas di antrean.</p>
                </div>
              ) : (
                (activeTab === "pending" ? pendingList : historyList).map(
                  (profile) => (
                    <button
                      key={profile.id}
                      onClick={() => setSelectedProfile(profile)}
                      className={`w-full text-left p-4 flex items-center justify-between transition-colors border-r-4 ${
                        selectedProfile?.id === profile.id
                          ? "bg-slate-50 border-r-blue-600 font-bold"
                          : "border-transparent hover:bg-slate-50/50"
                      }`}
                    >
                      <div className="space-y-1 truncate max-w-[200px]">
                        <p className="text-xs font-extrabold text-slate-900 truncate leading-tight">
                          {profile.user?.name}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate">
                          {profile.user?.email}
                        </p>
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tight ${statusBadgeClass(
                            profile.status_verification,
                          )}`}
                        >
                          {profile.status_verification}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  ),
                )
              )}
            </div>
          </div>
        </div>

        <div className="xl:col-span-8">
          {selectedProfile ? (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">
                    IDENTITAS PELANGGAN
                  </span>
                  <h4 className="text-lg font-black text-slate-900 tracking-tight">
                    {selectedProfile.user?.name}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Contact: {selectedProfile.user?.phone}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-extrabold capitalize ${statusBadgeClass(
                      selectedProfile.status_verification,
                    )}`}
                  >
                    Status: {selectedProfile.status_verification}
                  </span>
                  {selectedProfile.status_verification === "pending" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(selectedProfile.id)}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-black transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Setujui</span>
                      </button>
                      <button
                        onClick={() => setRejectModalOpen(true)}
                        className="px-3.5 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-black transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Tolak berkas</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {selectedProfile.status_verification === "rejected" && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 space-y-1">
                  <p className="font-extrabold flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Dokumen Ditolak Admin</span>
                  </p>
                  <p className="font-medium">
                    Alasan: &quot;{selectedProfile.rejection_reason}&quot;
                  </p>
                </div>
              )}
              {selectedProfile.status_verification === "verified" && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 space-y-1">
                  <p className="font-extrabold flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>Profil Terverifikasi</span>
                  </p>
                  <p className="font-medium">
                    Disetujui pada{" "}
                    {selectedProfile.verified_at
                      ? new Date(selectedProfile.verified_at).toLocaleString()
                      : "hari ini"}
                    . Pelanggan dapat memilih rental Lepas Kunci.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                    NIK (KTP)
                  </p>
                  <p className="text-sm font-black text-slate-800 mt-1 font-mono">
                    {selectedProfile.nik || "Tidak terlampir"}
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                    Nomor SIM A
                  </p>
                  <p className="text-sm font-black text-slate-800 mt-1 font-mono">
                    {selectedProfile.sim_number || "Tidak terlampir"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-3">
                  <span className="text-xs font-extrabold text-slate-500 uppercase flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span>Foto KTP Elektrik</span>
                  </span>
                  <div className="p-4 bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl text-white font-mono text-[10px] relative shadow-md h-40 overflow-hidden flex flex-col justify-between border border-teal-400/40 select-none">
                    <div className="absolute right-3 top-3 w-10 h-10 bg-yellow-400/30 rounded-full blur-xs"></div>
                    <div className="flex justify-between items-start border-b border-white/20 pb-1">
                      <p className="font-extrabold tracking-tight">
                        REPUBLIK INDONESIA
                      </p>
                      <p className="text-[8px] bg-white/10 px-1 rounded">
                        PROV DKI JAKARTA
                      </p>
                    </div>
                    <div className="flex h-full items-center gap-3 pt-2">
                      <div className="flex-1 space-y-1">
                        <p className="font-bold text-[8px] text-teal-100">
                          NIK: {selectedProfile.nik}
                        </p>
                        <p className="font-extrabold tracking-tight text-white line-clamp-1">
                          NAMA: {selectedProfile.user?.name}
                        </p>
                        <p className="text-[8px]">Verified Member</p>
                      </div>
                      <div className="w-12 h-16 bg-white/20 border border-white/20 flex items-center justify-center rounded text-white text-xs font-bold">
                        {selectedProfile.user?.name
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-extrabold text-slate-500 uppercase flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-emerald-600" />
                    <span>Foto SIM A</span>
                  </span>
                  <div className="p-4 bg-gradient-to-r from-slate-100 to-slate-200 border border-slate-300 rounded-2xl text-slate-800 font-mono text-[10px] relative shadow-md h-40 overflow-hidden flex flex-col justify-between select-none">
                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-red-600 text-white font-extrabold text-[8px] rounded uppercase">
                      SIM A
                    </div>
                    <div className="flex justify-between items-start border-b border-slate-300 pb-1">
                      <p className="font-extrabold text-slate-900 leading-none">
                        POLRI - SURAT IZIN MENGEMUDI
                      </p>
                    </div>
                    <div className="flex h-full items-center gap-3 pt-2">
                      <div className="flex-1 space-y-1">
                        <p className="font-bold text-[8px] text-red-600">
                          No: {selectedProfile.sim_number}
                        </p>
                        <p className="font-extrabold tracking-tight text-slate-900 block">
                          {selectedProfile.user?.name}
                        </p>
                        <p className="text-[7px]">Exp: 2028-05-12 • Valid</p>
                      </div>
                      <div className="w-12 h-16 bg-slate-300 border border-slate-300 flex items-center justify-center rounded text-slate-800 text-xs font-bold">
                        {selectedProfile.user?.name
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <p className="text-xs font-extrabold text-slate-800 flex items-center gap-1">
                  <Info className="w-4 h-4 text-blue-600" />
                  <span>External Social Verification</span>
                </p>
                <div className="text-xs text-slate-600 space-y-1.5 font-medium">
                  <p>
                    Instagram:{" "}
                    {selectedProfile.social_media_url ? (
                      <a
                        href={selectedProfile.social_media_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        {selectedProfile.social_media_url}
                      </a>
                    ) : (
                      "Tidak dilampirkan"
                    )}
                  </p>
                  <p>
                    Rekomendasi: <span className="font-bold text-slate-800">
                      COCOK
                    </span>
                    . NIK terverifikasi via Dukcapil API mock dan profil sosial
                    aktif.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-400 space-y-2 shadow-sm">
              <ShieldCheck
                className="w-12 h-12 text-slate-300 mx-auto"
                strokeWidth={1.5}
              />
              <p className="text-sm font-bold">Pilih salah satu berkas dari kolom kiri.</p>
            </div>
          )}
        </div>
      </div>

      {rejectModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-md shadow-2xl p-6 space-y-4">
            <h4 className="text-base font-extrabold text-slate-900">
              Alasan Penolakan Berkas
            </h4>
            <form onSubmit={handleRejectSubmit} className="space-y-4">
              <div>
                <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">
                  Pilih Alasan Penolakan
                </p>
                <div className="space-y-2">
                  {[
                    "Foto KTP atau SIM blur dan sulit dibaca",
                    "Status masa aktif SIM A telah kedaluwarsa",
                    "Nama di KTP / SIM tidak selaras dengan akun",
                    "Indikasi manipulasi berkas digital / foto palsu",
                  ].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setRejectReason(val)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs font-semibold ${
                        rejectReason === val
                          ? "bg-red-50 border-red-300 text-red-800 font-bold"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">
                  Komentar Tambahan
                </p>
                <textarea
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs font-bold focus:outline-none focus:border-red-500 focus:bg-white"
                  placeholder="Ketik rincian alasan di sini..."
                  rows={2}
                />
              </div>
              <div className="flex justify-end gap-2 text-xs pt-2">
                <button
                  type="button"
                  onClick={() => setRejectModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-lg shadow"
                >
                  Kirim Penolakan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
