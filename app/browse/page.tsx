import type { Metadata } from "next";
import BrowseView from "@/src/components/BrowseView";

export const metadata: Metadata = {
  title: "Browse Cars",
  description: "Telusuri katalog mobil rental BukaMobil dengan filter lengkap.",
};

export default function BrowsePage() {
  return <BrowseView />;
}
