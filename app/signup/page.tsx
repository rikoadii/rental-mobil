import type { Metadata } from "next";
import AuthView from "@/src/components/AuthView";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Buat akun BukaMobil baru — gratis dan cepat.",
};

export default function SignUpPage() {
  return <AuthView mode="signup" />;
}
