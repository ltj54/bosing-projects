import type { Metadata } from "next";
import { CompanyPage } from "../../company-page";

export const metadata: Metadata = { title: "About BOSING" };

export default function EnglishAbout() {
  return <CompanyPage language="en" />;
}
