import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Sumadha Arcade for your construction project needs. Get a free quote, schedule a consultation, or visit our Hyderabad office.",
};

export default function Page() {
  return <ContactPage />;
}
