"use client";

import {
  Bell,
  ChevronDown,
  HelpCircle,
  LogOut,
  Search,
  Settings,
  User as UserIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/src/app-context";

interface AdminHeaderProps {
  title?: string;
}

export default function AdminHeader({ title = "BukaMobil Admin" }: AdminHeaderProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const router = useRouter();
  const { signOut } = useApp();

  function handleLogout() {
    signOut();
    router.push("/signin");
  }

  return (
    <header className="bg-white border-b border-slate-200 fixed top-0 right-0 w-[calc(100%-16rem)] h-16 flex items-center justify-between px-8 z-30 shadow-sm">
      <div className="flex items-center gap-8 flex-1">
        <h2 className="text-xl font-bold text-slate-900 hidden md:block">
          {title}
        </h2>
        <div className="relative w-full max-w-md hidden lg:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            className="w-full pl-11 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm font-medium focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600 transition-all duration-150"
            placeholder="Search vehicles, bookings, or profiles..."
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500 hover:text-blue-600 relative transition-all duration-150 cursor-pointer">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500 hover:text-blue-600 transition-all duration-150 cursor-pointer">
          <HelpCircle className="w-5 h-5" />
        </button>

        <div className="w-px h-6 bg-slate-200 mx-2"></div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 px-2.5 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full transition-colors cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center border border-blue-700">
              AD
            </span>
            <span className="text-xs font-bold text-slate-800 hidden sm:block">
              Admin User
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 transition-transform ${
                profileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 text-slate-700">
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-sm font-bold text-slate-900 leading-none">
                  Admin User
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  administrator@bukamobil.co.id
                </p>
                <span className="inline-block mt-2 px-2 py-0.5 bg-blue-100 text-blue-700 font-bold rounded text-[10px] uppercase">
                  Superadmin
                </span>
              </div>
              <ul className="py-1">
                <li>
                  <button className="w-full flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50 text-left text-sm font-medium">
                    <UserIcon className="w-4 h-4 text-slate-400" />
                    <span>My Profile</span>
                  </button>
                </li>
                <li>
                  <button className="w-full flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50 text-left text-sm font-medium">
                    <Settings className="w-4 h-4 text-slate-400" />
                    <span>System Settings</span>
                  </button>
                </li>
                <li className="border-t border-slate-100 mt-1 pt-1">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 hover:bg-red-50 text-left text-sm font-medium text-red-600"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
