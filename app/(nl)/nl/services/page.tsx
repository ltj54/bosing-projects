import type { Metadata } from "next";
import { ServicesPage } from "../../../services-page";

export const metadata: Metadata = { title: "Diensten" };

export default function DutchServices() {
  return <ServicesPage language="nl" />;
}
