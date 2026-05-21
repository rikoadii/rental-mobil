"use client";

import { usePathname } from "next/navigation";

const HIDDEN_PATHS = ["/dashboard", "/signin", "/signup", "/admin"];

export default function Footer() {
  const pathname = usePathname();
  if (HIDDEN_PATHS.some((p) => pathname.startsWith(p))) return null;

  return (
    <footer
      className="bg-gray-100 border-t border-gray-200 py-12 mt-auto"
      id="app-footer"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="md:col-span-1" id="footer-branding-section">
          <div
            className="text-xl font-bold text-gray-900 mb-2"
            id="footer-brand-title"
          >
            BukaMobil
          </div>
          <p className="text-sm text-gray-500" id="footer-copyright-text">
            © 2026 BukaMobil Indonesia. The most trusted car rental platform.
          </p>
        </div>
        <div
          className="md:col-span-3 flex flex-wrap gap-x-8 gap-y-4 md:justify-end items-start text-sm"
          id="footer-links-section"
        >
          <a
            href="#"
            className="text-gray-600 hover:text-blue-700 underline underline-offset-4 transition-all duration-200"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-blue-700 underline underline-offset-4 transition-all duration-200"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-blue-700 underline underline-offset-4 transition-all duration-200"
          >
            Help Center
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-blue-700 underline underline-offset-4 transition-all duration-200"
          >
            Partner with Us
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-blue-700 underline underline-offset-4 transition-all duration-200"
          >
            Contact Us
          </a>
        </div>
      </div>
    </footer>
  );
}
