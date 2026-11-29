import type { ReactNode } from "react";
import { SiteShell, siteMetadata } from "../site-shell";

export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <SiteShell language="en">{children}</SiteShell>;
}
