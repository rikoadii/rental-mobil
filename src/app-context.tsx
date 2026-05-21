"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Booking, SearchQuery, UserProfile } from "./types";

const BOOKINGS_KEY = "bukamobil_bookings";
const PROFILE_KEY = "bukamobil_profile";
const SEARCH_KEY = "bukamobil_search_query";

interface AppContextValue {
  // Auth
  isLoggedIn: boolean;
  userProfile: UserProfile | null;
  signIn: (profile: UserProfile) => void;
  signOut: () => void;

  // Search query carried across screens.
  searchQuery: SearchQuery | null;
  setSearchQuery: (q: SearchQuery | null) => void;

  // Bookings persisted in localStorage.
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  cancelBooking: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [searchQuery, setSearchQueryState] = useState<SearchQuery | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount (client-only).
  useEffect(() => {
    setUserProfile(safeGet<UserProfile | null>(PROFILE_KEY, null));
    setBookings(safeGet<Booking[]>(BOOKINGS_KEY, []));
    setSearchQueryState(safeGet<SearchQuery | null>(SEARCH_KEY, null));
    setHydrated(true);
  }, []);

  // Persist whenever values change post-hydration.
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (userProfile) {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
    } else {
      window.localStorage.removeItem(PROFILE_KEY);
    }
  }, [userProfile, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(SEARCH_KEY, JSON.stringify(searchQuery));
  }, [searchQuery, hydrated]);

  const signIn = useCallback((profile: UserProfile) => {
    setUserProfile(profile);
  }, []);

  const signOut = useCallback(() => {
    setUserProfile(null);
  }, []);

  const setSearchQuery = useCallback((q: SearchQuery | null) => {
    setSearchQueryState(q);
  }, []);

  const addBooking = useCallback((b: Booking) => {
    setBookings((prev) => [b, ...prev]);
  }, []);

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      isLoggedIn: !!userProfile,
      userProfile,
      signIn,
      signOut,
      searchQuery,
      setSearchQuery,
      bookings,
      addBooking,
      cancelBooking,
    }),
    [
      userProfile,
      signIn,
      signOut,
      searchQuery,
      setSearchQuery,
      bookings,
      addBooking,
      cancelBooking,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside <AppProvider>");
  }
  return ctx;
}
