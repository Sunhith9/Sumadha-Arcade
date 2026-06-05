import type { Metadata } from "next";
import BlogPage from "@/components/pages/BlogPage";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description: "Construction tips, engineering insights, architecture trends, and industry news from the Sumadha Arcade team.",
};

export default function Page() {
  return <BlogPage />;
}
