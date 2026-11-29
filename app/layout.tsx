import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import bosingLogo from "./assets/bosing-logo-grey.png";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "BOSING — Energy infrastructure", template: "%s | BOSING" },
  description: "BOSING provides engineering, manufacturing, supply and installation for high- and medium-voltage substations and energy infrastructure.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-head">
          <div className="wrap head">
            <Link className="wordmark" href="/" aria-label="BOSING home">
              <Image src={bosingLogo} alt="" loading="eager" />
            </Link>
            <nav aria-label="Main">
              <Link href="/#capabilities">Services</Link>
              <Link href="/#projects">Projects</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap foot">
            <span>Website concept for review</span>
            <span>BOSING Projects B.V. NUF · Norwegian organisation no. 938&nbsp;810&nbsp;230</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
