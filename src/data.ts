/**
 * Static fixtures for the BukaMobil UI.
 *
 * Image paths reference assets shipped under `public/images/` so the demo
 * works fully offline (no remote fetches at runtime).
 */
import type { Car } from "./types";

export const HERO_BG = "/images/Hero background.png";

export const USER_AVATAR =
  "https://api.dicebear.com/7.x/initials/svg?seed=Rudi%20Hartono&backgroundColor=0052cc&textColor=ffffff";

export const CARS: Car[] = [
  {
    id: "honda-brio",
    name: "Honda Brio",
    description: "City Car Lincah & Irit",
    type: "City Car",
    transmission: "Matik",
    fuel: "Bensin",
    seats: 4,
    pricePerDay: 300_000,
    originalPrice: 360_000,
    tag: "Best Seller",
    image: "/images/Honda Brio.png",
  },
  {
    id: "honda-brio-rs",
    name: "Honda Brio RS",
    description: "Sporty City Car Edition",
    type: "City Car",
    transmission: "Matik",
    fuel: "Bensin",
    seats: 4,
    pricePerDay: 320_000,
    image: "/images/Honda Brio Yellow.png",
  },
  {
    id: "toyota-avanza",
    name: "Toyota Avanza",
    description: "Reliable Family MPV",
    type: "MPV",
    transmission: "Manual",
    fuel: "Bensin",
    seats: 7,
    pricePerDay: 350_000,
    originalPrice: 450_000,
    tag: "Best Seller",
    image: "/images/Toyota Avanza.png",
  },
  {
    id: "toyota-avanza-1",
    name: "Toyota Avanza Veloz",
    description: "MPV Premium Berkelas",
    type: "MPV",
    transmission: "Matik",
    fuel: "Bensin",
    seats: 7,
    pricePerDay: 450_000,
    tag: "New Arrival",
    image: "/images/Toyota Avanza (1).png",
  },
  {
    id: "innova-reborn",
    name: "Innova Reborn",
    description: "Premium MPV",
    type: "MPV",
    transmission: "Matik",
    fuel: "Diesel",
    seats: 7,
    pricePerDay: 750_000,
    tag: "Family Choice",
    image: "/images/Innova Reborn.png",
  },
  {
    id: "mitsubishi-xpander",
    name: "Mitsubishi Xpander",
    description: "Modern Spacious MPV",
    type: "MPV",
    transmission: "Manual",
    fuel: "Bensin",
    seats: 7,
    pricePerDay: 400_000,
    image: "/images/Mitsubishi Xpander.png",
  },
  {
    id: "honda-crv",
    name: "Honda CR-V",
    description: "Premium Comfort SUV",
    type: "SUV",
    transmission: "Matik",
    fuel: "Bensin",
    seats: 5,
    pricePerDay: 850_000,
    tag: "New Arrival",
    image: "/images/Honda CR-V.png",
  },
  {
    id: "toyota-fortuner",
    name: "Toyota Fortuner",
    description: "Tangguh & Berkelas",
    type: "SUV",
    transmission: "Matik",
    fuel: "Diesel",
    seats: 7,
    pricePerDay: 1_200_000,
    image: "/images/Toyota Fortuner.png",
  },
  {
    id: "mitsubishi-pajero",
    name: "Mitsubishi Pajero Sport",
    description: "SUV Eksekutif",
    type: "SUV",
    transmission: "Matik",
    fuel: "Diesel",
    seats: 7,
    pricePerDay: 1_100_000,
    image: "/images/Mitsubishi Pajero Black.png",
  },
];

export function findCar(id: string): Car | undefined {
  return CARS.find((c) => c.id === id);
}

export function formatPrice(value: number): string {
  return "Rp " + value.toLocaleString("id-ID");
}
