import type { Metadata } from "next";
import { ContactPage } from "../../contact-section";

export const metadata: Metadata = { title: "Contact" };

export default function EnglishContact() {
  return <ContactPage language="en" />;
}
