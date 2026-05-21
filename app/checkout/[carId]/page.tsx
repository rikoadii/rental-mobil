import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CheckoutView from "@/src/components/CheckoutView";
import { CARS, findCar } from "@/src/data";

export function generateStaticParams() {
  return CARS.map((c) => ({ carId: c.id }));
}

export async function generateMetadata(props: {
  params: Promise<{ carId: string }>;
}): Promise<Metadata> {
  const { carId } = await props.params;
  const car = findCar(carId);
  return {
    title: car ? `Checkout · ${car.name}` : "Checkout",
  };
}

export default async function CheckoutPage(props: {
  params: Promise<{ carId: string }>;
}) {
  const { carId } = await props.params;
  const car = findCar(carId);
  if (!car) notFound();
  return <CheckoutView selectedCar={car} />;
}
