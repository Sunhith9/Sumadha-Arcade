import type { Metadata } from "next";
import CareersPage from "@/components/pages/CareersPage";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the Sumadha Arcade team! Explore career opportunities in construction, engineering, architecture, and project management.",
};

export default function Page() {
  return <CareersPage />;
}
