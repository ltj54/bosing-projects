"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Language } from "./site-shell";

export function LanguageSwitcher({ language }: Readonly<{ language: Language }>) {
  const pathname = usePathname();
  const englishPath = language === "nl" ? pathname.replace(/^\/nl(?=\/|$)/, "") || "/" : pathname;
  return (
    <nav className="language-switcher" aria-label={language === "nl" ? "Taal" : "Language"}>
      <Link href={englishPath} hrefLang="en" lang="en" aria-label="English" aria-current={language === "en" ? "page" : undefined}>EN</Link>
      <Link href={`/nl${englishPath}`} hrefLang="nl" lang="nl" aria-label="Nederlands" aria-current={language === "nl" ? "page" : undefined}>NL</Link>
    </nav>
  );
}
