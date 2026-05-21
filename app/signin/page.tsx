import type { Metadata } from "next";
import AuthView from "@/src/components/AuthView";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Masuk ke akun BukaMobil Anda.",
};

export default function SignInPage() {
  return <AuthView mode="signin" />;
}
