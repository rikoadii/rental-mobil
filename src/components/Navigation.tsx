"use client";

import { Car, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/src/app-context";

const NAV_ITEMS = [
  { href: "/", id: "landing", label: "Home" },
  { href: "/browse", id: "browse", label: "Browse Cars" },
  { href: "/dashboard", id: "dashboard", label: "Dashboard" },
];

const HIDDEN_PATHS = ["/signin", "/signup", "/admin"];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { isLoggedIn, userProfile, signOut } = useApp();

  if (HIDDEN_PATHS.some((p) => pathname.startsWith(p))) return null;

  function handleLogout() {
    signOut();
    window.alert("Berhasil keluar dari akun.");
    router.push("/signin");
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-xs">
      <div className="flex justify-between items-center w-full px-4 md:px-8 max-w-7xl mx-auto h-20">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-bold text-blue-700 cursor-pointer hover:opacity-90 transition-opacity"
          id="nav-logo"
        >
          <Car className="w-8 h-8 text-blue-600" id="nav-logo-icon" />
          <span id="nav-brand-text">BukaMobil</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex space-x-8 items-center">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium pb-1 transition-all ${
                  active
                    ? "text-blue-700 border-b-2 border-blue-700"
                    : "text-gray-600 hover:text-blue-700"
                }`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href="#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              if (pathname !== "/") router.push("/");
              setTimeout(() => {
                document
                  .getElementById("how-it-works")
                  ?.scrollIntoView({ behavior: "smooth" });
              }, 120);
            }}
            className="text-gray-600 hover:text-blue-700 font-medium pb-1 transition-colors"
            id="nav-link-how"
          >
            How it Works
          </a>
        </div>

        {/* Auth actions */}
        <div className="flex items-center space-x-4">
          {isLoggedIn && userProfile ? (
            <div className="flex items-center space-x-3">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 hover:opacity-85 transition-opacity"
                id="nav-profile-btn"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-10 h-10 rounded-full object-cover border-2 border-blue-100"
                  src={userProfile.avatarUrl}
                  alt={userProfile.name}
                  id="nav-user-avatar"
                  referrerPolicy="no-referrer"
                />
                <span
                  className="hidden sm:inline text-sm font-semibold text-gray-700"
                  id="nav-user-name"
                >
                  {userProfile.name}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-gray-100 transition-colors"
                title="Logout"
                id="nav-logout-btn"
              >
                <LogOut className="w-5 h-5" id="nav-logout-icon" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                href="/signin"
                className="text-blue-700 font-semibold hover:text-blue-800 transition-colors px-4 py-2 text-sm"
                id="nav-login-btn"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors text-sm shadow-sm"
                id="nav-signup-btn"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
