import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Sumadha Arcade — our story, mission, vision, leadership team, and 15+ years of construction excellence in Hyderabad.",
};

export default function Page() {
  return <AboutPage />;
}
