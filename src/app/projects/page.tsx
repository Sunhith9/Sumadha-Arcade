import type { Metadata } from "next";
import ProjectsPage from "@/components/pages/ProjectsPage";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Explore Sumadha Arcade's portfolio of 500+ successful construction projects across Hyderabad — residential, commercial, industrial, and infrastructure.",
};

export default function Page() {
  return <ProjectsPage />;
}
