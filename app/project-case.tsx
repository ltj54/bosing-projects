import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { Language } from "./site-shell";

type ProjectCaseProps = Readonly<{
  title: string;
  location: string;
  assignment: string;
  responsibility: string;
  delivered: string;
  source: string;
  relatedSource?: { href: string; label: string };
  photo?: { src: StaticImageData; alt: string };
  language?: Language;
}>;

export function ProjectCase({ title, location, assignment, responsibility, delivered, source, relatedSource, photo, language = "en" }: ProjectCaseProps) {
  const dutch = language === "nl";
  const home = dutch ? "/nl/" : "/";
  return (
    <>
      <section className="project-intro" aria-labelledby="case-title">
        <div className="wrap case-head">
          <Link className="text-link back" href={`${home}#projects`}>{dutch ? "Terug naar projecten" : "Back to projects"}</Link>
          <p className="location">{location}</p>
          <h1 id="case-title">{title}</h1>
        </div>
      </section>

      <div className={photo ? "wrap section split case-content with-photo" : "wrap section"}>
        <div className="case-copy">
          <h2>{dutch ? "De opdracht" : "The assignment"}</h2>
          <p>{assignment}</p>
          <h2>{dutch ? "Verantwoordelijkheid van BOSING" : "BOSING’s responsibility"}</h2>
          <p>{responsibility}</p>
          <h2>{dutch ? "Wat BOSING heeft geleverd" : "What BOSING delivered"}</h2>
          <p>{delivered}</p>
          <div className="case-actions">
            <Link className="text-link" href={`${home}#contact`}>{dutch ? "Bespreek uw project" : "Discuss a project"}</Link>
            <a className="text-link" href={source}>{dutch ? "Oorspronkelijke projectbeschrijving" : "Original project description"}</a>
            {relatedSource && <a className="text-link" href={relatedSource.href}>{relatedSource.label}</a>}
          </div>
        </div>
        {photo && <Image className="project-photo" src={photo.src} alt={photo.alt} />}
      </div>
    </>
  );
}
