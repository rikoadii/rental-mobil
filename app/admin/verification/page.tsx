import type { Metadata } from "next";
import VerificationView from "@/src/admin/components/VerificationView";

export const metadata: Metadata = { title: "Document Verification" };

export default function AdminVerificationPage() {
  return (
    <>
      <header className="mb-6">
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          Document Verification Queue
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Review and approve self-drive rental applications.
        </p>
      </header>
      <VerificationView />
    </>
  );
}
