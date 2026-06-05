import type { Metadata } from "next";
import ServicesPage from "@/components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore Sumadha Arcade's comprehensive construction services — residential, commercial, industrial, infrastructure, renovation, and architecture.",
};

export default function Page() {
  return <ServicesPage />;
}
