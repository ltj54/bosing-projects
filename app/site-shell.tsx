import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import bosingLogo from "./assets/bosing-logo-grey.png";
import { ContactLink } from "./contact-dialog";
import { ContactPopup } from "./contact-section";
import { LanguageSwitcher } from "./language-switcher";
import "./globals.css";

export type Language = "en" | "nl";
const mainContentId = "main";

export function siteMetadata(language: Language): Metadata {
  return {
    title: { default: language === "nl" ? "BOSING — Hoogspanningsstations en staalproductie" : "BOSING — Substation engineering and steel fabrication", template: "%s | BOSING" },
    description: language === "nl"
      ? "Engineering, staalproductie, levering en montage voor hoog- en middenspanningsstations en energie-infrastructuur."
      : "BOSING provides engineering, steel fabrication, supply and installation for high- and medium-voltage substations.",
    robots: { index: false, follow: false },
  };
}

export function SiteShell({ language, children }: Readonly<{ language: Language; children: ReactNode }>) {
  const dutch = language === "nl";
  const home = dutch ? "/nl/" : "/";
  return (
    <html lang={language}>
      <body>
        <a className="skip" href={`#${mainContentId}`}>{dutch ? "Direct naar inhoud" : "Skip to content"}</a>
        <header className="site-head">
          <div className="wrap head">
            <Link className="wordmark" href={home} aria-label={dutch ? "BOSING startpagina" : "BOSING home"}>
              <Image src={bosingLogo} alt="" loading="eager" />
            </Link>
            <div className="header-links">
              <LanguageSwitcher language={language} />
              <nav aria-label={dutch ? "Hoofdmenu" : "Main"}>
                <Link href={`${home}about/`}>{dutch ? "Over ons" : "About"}</Link>
                <Link href={`${home}services/`}>{dutch ? "Diensten" : "Services"}</Link>
                <Link href={`${home}projects/`}>{dutch ? "Projecten" : "Projects"}</Link>
                <ContactLink href={`${home}contact/`}>Contact</ContactLink>
              </nav>
            </div>
          </div>
        </header>
        <main id={mainContentId} tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <div className="wrap foot">
            <address>
              <span>{dutch ? "Hoofdkantoor Nederland" : "Dutch head office"}</span>
              <strong>BOSING Projects B.V.</strong>
              <span>Klaverbaan 82, 2908 KD Capelle aan den IJssel, {dutch ? "Nederland" : "Netherlands"}</span>
              <span>KvK 61162124</span>
            </address>
            <div className="foot-registration">
              <span>{dutch ? "Noorse vestiging" : "Norwegian branch"}</span>
              <strong>BOSING Projects B.V. NUF</strong>
              <span>{dutch ? "Organisatienummer" : "Organisation no."} 938&nbsp;810&nbsp;230</span>
            </div>
            <span>{dutch ? "Websiteconcept ter beoordeling" : "Website concept for review"}</span>
          </div>
        </footer>
        <ContactPopup language={language} />
      </body>
    </html>
  );
}
