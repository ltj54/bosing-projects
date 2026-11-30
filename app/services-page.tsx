import Link from "next/link";
import { ContactLink } from "./contact-dialog";
import { serviceCopy, serviceIds } from "./service-copy";
import type { Language } from "./site-shell";

export function ServicesPage({ language }: Readonly<{ language: Language }>) {
  const copy = serviceCopy[language];
  const home = language === "nl" ? "/nl/" : "/";

  return (
    <>
      <section className="project-intro" aria-labelledby="service-page-title">
        <div className="wrap case-head service-page-head">
          <Link className="text-link back" href={`${home}#capabilities`}>{copy.back}</Link>
          <h1 id="service-page-title">{copy.title}</h1>
          <p>{copy.intro}</p>
        </div>
      </section>
      <div className="wrap section service-page-content">
        <nav className="service-index" aria-label={copy.navigation}>
          {serviceIds.map((id) => (
            <a className="text-link" key={id} href={`#${id}`}>{copy.areas[id].title}</a>
          ))}
        </nav>
        {serviceIds.map((id) => {
          const area = copy.areas[id];
          return (
            <section className="service-detail" id={id} key={id} aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`}>{area.title}</h2>
              <ul>{area.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              <Link className="text-link" href={`${home}projects/${area.project}`}>{area.projectLabel}</Link>
            </section>
          );
        })}
        <ContactLink className="text-link service-contact" href={`${home}contact/`}>{copy.contact}</ContactLink>
      </div>
    </>
  );
}
