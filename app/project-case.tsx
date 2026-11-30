import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ContactLink } from "./contact-dialog";
import type { Language } from "./site-shell";

type ProjectCaseProps = Readonly<{
  title: string;
  location: string;
  facts: readonly (readonly [string, string])[];
  assignment: string;
  responsibility: string;
  delivered?: string;
  deliveryTitle?: string;
  photo?: { src: StaticImageData; alt: string };
  sources?: readonly (readonly [label: string, href: string])[];
  language?: Language;
}>;

export function ProjectCase({ title, location, facts, assignment, responsibility, delivered, deliveryTitle, photo, sources, language = "en" }: ProjectCaseProps) {
  const dutch = language === "nl";
  const home = dutch ? "/nl/" : "/";
  let contentClassName = "wrap section";
  if (photo) {
    contentClassName += " split case-content with-photo";
  } else if (sources) {
    contentClassName += " split case-content with-sources";
  }
  return (
    <>
      <section className="project-intro" aria-labelledby="case-title">
        <div className="wrap case-head">
          <Link className="text-link back" href={`${home}projects/`}>{dutch ? "Terug naar projecten" : "Back to projects"}</Link>
          <p className="location">{location}</p>
          <h1 id="case-title">{title}</h1>
          <dl className="project-facts">
            {facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <div className={contentClassName}>
        <div className="case-copy">
          <h2>{dutch ? "De opdracht" : "The assignment"}</h2>
          <p>{assignment}</p>
          <h2>{dutch ? "Verantwoordelijkheid van BOSING" : "BOSING’s responsibility"}</h2>
          <p>{responsibility}</p>
          {delivered && (
            <>
              <h2>{deliveryTitle ?? (dutch ? "Wat BOSING heeft geleverd" : "What BOSING delivered")}</h2>
              <p>{delivered}</p>
            </>
          )}
          <ContactLink className="text-link" href={`${home}contact/`}>{dutch ? "Bespreek uw project" : "Discuss a project"}</ContactLink>
        </div>
        {photo && <Image className="project-photo" src={photo.src} alt={photo.alt} />}
        {sources && (
          <aside className="project-sources" aria-labelledby="project-sources-title">
            <h2 id="project-sources-title">{dutch ? "Projectbronnen" : "Project sources"}</h2>
            <ul>
              {sources.map(([label, href]) => <li key={href}><a className="text-link" href={href}>{label}</a></li>)}
            </ul>
          </aside>
        )}
      </div>
    </>
  );
}
