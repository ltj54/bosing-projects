import type { ReactNode } from "react";
import { SiteShell, siteMetadata } from "../../site-shell";

export const metadata = siteMetadata("nl");

export default function DutchLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <SiteShell language="nl">{children}</SiteShell>;
}
