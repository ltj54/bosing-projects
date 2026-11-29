import type { Metadata } from "next";
import { ContactPage } from "../../../contact-section";

export const metadata: Metadata = { title: "Contact" };

export default function DutchContact() {
  return <ContactPage language="nl" />;
}
