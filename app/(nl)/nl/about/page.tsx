import type { Metadata } from "next";
import { CompanyPage } from "../../../company-page";

export const metadata: Metadata = { title: "Over BOSING" };

export default function DutchAbout() {
  return <CompanyPage language="nl" />;
}
