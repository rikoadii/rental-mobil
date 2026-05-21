"use client";

import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/src/app-context";
import type { UserProfile } from "@/src/types";

interface AuthViewProps {
  mode: "signin" | "signup";
}

const DEFAULT_AVATAR =
  "https://api.dicebear.com/7.x/initials/svg?seed=Rudi%20Hartono&backgroundColor=0052cc&textColor=ffffff";

export default function AuthView({ mode }: AuthViewProps) {
  const router = useRouter();
  const { signIn } = useApp();

  // Common
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Sign up only
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function finishAuth(profile: UserProfile) {
    signIn(profile);
    router.push("/dashboard");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    setTimeout(() => {
      if (mode === "signin") {
        if (!email) {
          setError("Email wajib diisi.");
          setIsLoading(false);
          return;
        }
        if (!password) {
          setError("Password wajib diisi.");
          setIsLoading(false);
          return;
        }
        const namePart = email.split("@")[0];
        const formattedName =
          namePart.charAt(0).toUpperCase() + namePart.slice(1);
        const profile: UserProfile = {
          name:
            email.toLowerCase() === "rudi.hartono@example.com"
              ? "Rudi Hartono"
              : formattedName,
          email,
          phone: "+62 812 3456 7890",
          avatarUrl: DEFAULT_AVATAR,
          membership: "Premium Member",
        };
        finishAuth(profile);
      } else {
        if (!fullName) {
          setError("Nama lengkap wajib diisi.");
          setIsLoading(false);
          return;
        }
        if (!email) {
          setError("Alamat email wajib diisi.");
          setIsLoading(false);
          return;
        }
        if (!phoneNumber) {
          setError("Nomor telepon wajib diisi.");
          setIsLoading(false);
          return;
        }
        if (!password || password.length < 6) {
          setError("Password minimal harus 6 karakter.");
          setIsLoading(false);
          return;
        }
        if (!agreeToTerms) {
          setError("Anda harus menyetujui Syarat dan Ketentuan.");
          setIsLoading(false);
          return;
        }
        const profile: UserProfile = {
          name: fullName,
          email,
          phone: phoneNumber,
          avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
            fullName,
          )}&backgroundColor=0052cc&textColor=ffffff`,
          membership: "Gold Member",
        };
        finishAuth(profile);
      }
      setIsLoading(false);
    }, 600);
  }

  function handleThirdPartyLogin(provider: "Google" | "Apple") {
    setIsLoading(true);
    setTimeout(() => {
      const profile: UserProfile = {
        name: `Rudi Hartono (${provider})`,
        email: "rudi.hartono@example.com",
        phone: "+62 812 3456 7890",
        avatarUrl: DEFAULT_AVATAR,
        membership: "Premium Member",
      };
      finishAuth(profile);
      setIsLoading(false);
    }, 400);
  }

  return (
    <div
      className="min-h-screen bg-white flex flex-col justify-between"
      id="auth-main-container"
    >
      <button
        onClick={() => router.push("/")}
        className="absolute top-6 left-6 z-30 flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-700 bg-white/90 backdrop-blur-xs px-4 py-2 rounded-lg border border-gray-200 transition-all duration-200 shadow-sm cursor-pointer"
        id="auth-back-home"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Beranda
      </button>

      {mode === "signin" ? (
        <SignInView
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          rememberMe={rememberMe}
          setRememberMe={setRememberMe}
          error={error}
          isLoading={isLoading}
          onSubmit={handleSubmit}
          onThirdParty={handleThirdPartyLogin}
          onSwitchMode={() => router.push("/signup")}
        />
      ) : (
        <SignUpView
          fullName={fullName}
          setFullName={setFullName}
          email={email}
          setEmail={setEmail}
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          password={password}
          setPassword={setPassword}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          agreeToTerms={agreeToTerms}
          setAgreeToTerms={setAgreeToTerms}
          error={error}
          isLoading={isLoading}
          onSubmit={handleSubmit}
          onSwitchMode={() => router.push("/signin")}
        />
      )}
    </div>
  );
}

/* ============================================================== */
/*                          SIGN IN VIEW                          */
/* ============================================================== */

interface SignInProps {
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  showPassword: boolean;
  setShowPassword: (v: boolean) => void;
  rememberMe: boolean;
  setRememberMe: (v: boolean) => void;
  error: string;
  isLoading: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onThirdParty: (provider: "Google" | "Apple") => void;
  onSwitchMode: () => void;
}

function SignInView({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  rememberMe,
  setRememberMe,
  error,
  isLoading,
  onSubmit,
  onThirdParty,
  onSwitchMode,
}: SignInProps) {
  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 min-h-screen w-full relative"
      id="signin-grid"
    >
      {/* Form column */}
      <div
        className="flex flex-col justify-center items-center px-6 md:px-16 lg:px-24 py-16 bg-white w-full h-full relative z-10"
        id="signin-form-col"
      >
        <div className="max-w-md w-full" id="signin-content-wrapper">
          <div className="mb-8" id="signin-logo-header">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-500 font-medium text-sm md:text-base">
              Please enter your details to sign in.
            </p>
          </div>

          {/* Provider buttons */}
          <div className="grid grid-cols-2 gap-4 mb-6" id="signin-providers">
            <button
              type="button"
              onClick={() => onThirdParty("Google")}
              disabled={isLoading}
              className="flex items-center justify-center gap-2.5 border border-gray-200 rounded-xl py-3 px-4 text-sm font-bold text-gray-700 bg-white hover:bg-slate-50 hover:border-gray-300 transition-all cursor-pointer shadow-3xs disabled:opacity-70"
              id="btn-signin-google"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Google</span>
            </button>
            <button
              type="button"
              onClick={() => onThirdParty("Apple")}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-3 px-4 text-sm font-bold text-gray-700 bg-white hover:bg-slate-50 hover:border-gray-300 transition-all cursor-pointer shadow-3xs disabled:opacity-70"
              id="btn-signin-apple"
            >
              <svg
                className="w-5 h-5 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.57 2.95-1.39z" />
              </svg>
              <span>Apple</span>
            </button>
          </div>

          {/* Divider */}
          <div
            className="relative my-6 flex items-center justify-center"
            id="signin-divider"
          >
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <span className="relative bg-white px-4 text-xs font-bold text-gray-400 select-none uppercase tracking-wider">
              OR
            </span>
          </div>

          <form onSubmit={onSubmit} className="space-y-5" id="signin-input-form">
            {error && (
              <div className="bg-red-50 text-red-600 border border-red-200 text-xs font-semibold rounded-lg p-3.5 mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full shrink-0" />
                {error}
              </div>
            )}

            <div id="signin-field-email">
              <label className="block text-sm font-bold text-gray-800 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 bg-gray-50/50 hover:bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-gray-800 font-medium"
                  required
                />
              </div>
            </div>

            <div id="signin-field-password">
              <label className="block text-sm font-bold text-gray-800 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-3 border border-gray-200 bg-gray-50/50 hover:bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-gray-800 font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 rounded-sm focus:outline-none transition-colors cursor-pointer"
                  id="btn-signin-toggle-password"
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <div
              className="flex items-center justify-between text-sm pt-1"
              id="signin-options"
            >
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span className="text-gray-600 font-bold text-xs md:text-sm">
                  Remember me
                </span>
              </label>
              <button
                type="button"
                onClick={() =>
                  window.alert(
                    "Email pemulihan sandi telah dikirim. Silakan cek kotak masuk Anda.",
                  )
                }
                className="text-blue-700 hover:text-blue-800 font-extrabold text-xs md:text-sm transition-colors cursor-pointer"
                id="btn-signin-forgot"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer text-sm disabled:opacity-70 mt-4 flex items-center justify-center gap-2"
              id="btn-signin-submit"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div
            className="text-center mt-8 text-sm text-gray-600 font-medium"
            id="signin-footer-link"
          >
            Don&apos;t have an account?{" "}
            <button
              onClick={onSwitchMode}
              className="text-blue-700 hover:text-blue-800 font-extrabold transition-colors cursor-pointer ml-1"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>

      {/* Banner */}
      <div
        className="relative hidden lg:flex flex-col justify-end p-12 bg-slate-900 overflow-hidden"
        id="signin-banner-col"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1200"
          alt="Golden hour premium sedan coastal road drive BukaMobil"
          className="absolute inset-0 w-full h-full object-cover opacity-60 z-0"
          referrerPolicy="no-referrer"
          id="signin-banner-img"
        />
        <div className="relative z-10 max-w-lg mb-8" id="signin-banner-text">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight tracking-tight">
            Drive Your Ambition.
          </h2>
          <p className="text-sm md:text-base leading-relaxed font-medium text-white/90">
            Experience seamless car rentals across Indonesia with our premium
            fleet and instant booking.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================== */
/*                          SIGN UP VIEW                          */
/* ============================================================== */

interface SignUpProps {
  fullName: string;
  setFullName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  phoneNumber: string;
  setPhoneNumber: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  showPassword: boolean;
  setShowPassword: (v: boolean) => void;
  agreeToTerms: boolean;
  setAgreeToTerms: (v: boolean) => void;
  error: string;
  isLoading: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onSwitchMode: () => void;
}

function SignUpView({
  fullName,
  setFullName,
  email,
  setEmail,
  phoneNumber,
  setPhoneNumber,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  agreeToTerms,
  setAgreeToTerms,
  error,
  isLoading,
  onSubmit,
  onSwitchMode,
}: SignUpProps) {
  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 min-h-screen w-full relative"
      id="signup-grid"
    >
      {/* Banner */}
      <div
        className="relative hidden lg:flex flex-col justify-end p-12 bg-slate-900 overflow-hidden"
        id="signup-banner-col"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
          alt="Premium office glass facade luxury cars BukaMobil showroom"
          className="absolute inset-0 w-full h-full object-cover opacity-60 z-0"
          referrerPolicy="no-referrer"
          id="signup-banner-img"
        />
        <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply pointer-events-none" />
        <div className="relative z-10 max-w-lg mb-8" id="signup-banner-text">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight tracking-tight">
            Drive Your Ambition.
          </h2>
          <p className="text-sm md:text-base leading-relaxed font-medium text-white/90">
            Join BukaMobil today and access a premium fleet of vehicles tailored
            for your professional journey.
          </p>
        </div>
      </div>

      {/* Form column */}
      <div
        className="flex flex-col justify-center items-center px-6 md:px-16 lg:px-24 py-16 bg-white w-full h-full relative z-10"
        id="signup-form-col"
      >
        <div className="max-w-md w-full" id="signup-content-wrapper">
          <div className="mb-8" id="signup-header">
            <span className="text-blue-700 font-extrabold text-sm md:text-base mb-2 tracking-wide block uppercase font-mono">
              BukaMobil Indonesia
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-2">
              Create an Account
            </h1>
            <p className="text-gray-500 font-medium text-sm md:text-base">
              Enter your details to get started.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4" id="signup-input-form">
            {error && (
              <div className="bg-red-50 text-red-600 border border-red-200 text-xs font-semibold rounded-lg p-3.5 mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full shrink-0" />
                {error}
              </div>
            )}

            <div id="signup-field-name">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-11 pr-4 py-2.5 border border-gray-200 bg-gray-50/50 hover:bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-gray-800 font-medium"
                  required
                />
              </div>
            </div>

            <div id="signup-field-email">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full pl-11 pr-4 py-2.5 border border-gray-200 bg-gray-50/50 hover:bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-gray-800 font-medium"
                  required
                />
              </div>
            </div>

            <div id="signup-field-phone">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+62 812 3456 7890"
                  className="w-full pl-11 pr-4 py-2.5 border border-gray-200 bg-gray-50/50 hover:bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-gray-800 font-medium"
                  required
                />
              </div>
            </div>

            <div id="signup-field-password">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-2.5 border border-gray-200 bg-gray-50/50 hover:bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-gray-800 font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 rounded-sm focus:outline-none transition-colors cursor-pointer"
                  id="btn-signup-toggle-password"
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-start text-xs leading-5 pt-1.5" id="signup-options">
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreeToTerms}
                  onChange={() => setAgreeToTerms(!agreeToTerms)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4 mt-0.5 shrink-0"
                />
                <span className="text-gray-600 font-bold">
                  I agree to the{" "}
                  <button
                    type="button"
                    onClick={() =>
                      window.alert("Kebijakan Syarat & Ketentuan BukaMobil")
                    }
                    className="text-blue-700 hover:underline font-extrabold cursor-pointer inline"
                  >
                    Terms and Conditions
                  </button>{" "}
                  and{" "}
                  <button
                    type="button"
                    onClick={() =>
                      window.alert("Kebijakan Privasi Data BukaMobil")
                    }
                    className="text-blue-700 hover:underline font-extrabold cursor-pointer inline"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer text-sm disabled:opacity-70 mt-6 flex items-center justify-center gap-2"
              id="btn-signup-submit"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <div
            className="text-center mt-6 text-sm text-gray-600 font-medium"
            id="signup-footer-link"
          >
            Already have an account?{" "}
            <button
              onClick={onSwitchMode}
              className="text-blue-700 hover:text-blue-800 font-extrabold transition-colors cursor-pointer ml-1"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
