import Link from "next/link";
import { homeCopy } from "./home-copy";
import type { Language } from "./site-shell";
import { substationReferences } from "./substation-references";

export function ProjectsPage({ language }: Readonly<{ language: Language }>) {
  const copy = homeCopy[language];
  const projects = language === "nl" ? "/nl/projects/" : "/projects/";
  const [krimpen, middenmeer, vlaardingen, antwerp] = copy.projects;
  const additionalSubstations = Object.entries(substationReferences[language]).map(([slug, { title, summary }]) => [slug, title, summary] as const);
  const groups = [
    { id: "substations", title: copy.substationGroup, entries: [...additionalSubstations, krimpen, middenmeer, antwerp] },
    { id: "industry", title: copy.industryGroup, entries: [vlaardingen] },
  ];
  return (
    <>
      <section className="project-intro" aria-labelledby="portfolio-title">
        <div className="wrap case-head">
          <h1 id="portfolio-title">{copy.portfolioTitle}</h1>
        </div>
      </section>
      {groups.map(({ id, title, entries }) => (
        <section className="wrap section split" key={id} aria-labelledby={id}>
          <h2 id={id}>{title}</h2>
          <ul className="project-list">
            {entries.map(([slug, name, description]) => (
              <li key={slug}>
                <Link className="text-link" href={`${projects}${slug}/`}>{name}</Link>
                <p>{description}</p>
              </li>
            ))}
            {id === "industry" && (
              <li><Link className="text-link" href={`${projects}archive/`}>{copy.archive}</Link></li>
            )}
          </ul>
        </section>
      ))}
    </>
  );
}
