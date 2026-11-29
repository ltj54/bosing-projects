import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "BOSING — Energy infrastructure", template: "%s | BOSING" },
  description: "An English-language website concept for BOSING and its energy infrastructure work.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-head">
          <div className="wrap head">
            <Link className="wordmark" href="/" aria-label="BOSING home"><span className="mark" aria-hidden="true" />BOSING</Link>
            <nav aria-label="Main">
              <Link href="/#capabilities">Capabilities</Link>
              <Link href="/#projects">Projects</Link>
              <Link href="/#contact">Contact <span aria-hidden="true">↗</span></Link>
            </nav>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap foot"><strong>BOSING</strong><span>Website concept · for review</span><Link href="/">Home <span aria-hidden="true">↑</span></Link></div>
        </footer>
      </body>
    </html>
  );
}
