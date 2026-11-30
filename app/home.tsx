import Image from "next/image";
import Link from "next/link";
import krimpenInsulators from "./assets/krimpen-insulators.jpg";
import krimpenSite from "./assets/krimpen-site.jpg";
import krimpenSiteMobile from "./assets/krimpen-site-480.webp";
import { ContactLink } from "./contact-dialog";
import { ContactPrompt } from "./contact-section";
import { homeCopy } from "./home-copy";
import { serviceCopy, serviceIds } from "./service-copy";
import type { Language } from "./site-shell";
import { substationReferences } from "./substation-references";

export function Home({ language }: Readonly<{ language: Language }>) {
  const copy = homeCopy[language];
  const services = serviceCopy[language];
  const home = language === "nl" ? "/nl/" : "/";
  const projects = `${home}projects`;
  const { oirschot, limburg } = substationReferences[language];
  const featuredProjects = [
    ["oirschot", oirschot.title, oirschot.summary],
    ...copy.projects.slice(0, 2),
    ["limburg", limburg.title, limburg.summary],
  ];

  return (
    <>
      <section className="hero" aria-labelledby="intro-title">
        <div className="wrap project-layout">
          <h1 id="intro-title">{copy.headline}</h1>
          <figure className="feature-photo">
            <picture>
              <source media="(max-width: 32rem)" srcSet={krimpenSiteMobile.src} type="image/webp" />
              <Image className="project-photo" src={krimpenSite} alt={copy.photoAlt} fetchPriority="high" />
            </picture>
            <figcaption>{copy.caption}</figcaption>
          </figure>
          <div className="feature-summary">
            <p>{copy.intro}</p>
            <div className="hero-actions">
              <ContactLink className="text-link feature-cta" href={`${home}contact/`}>
                {copy.contact}<span aria-hidden="true">→</span>
              </ContactLink>
              <Link className="text-link hero-case-link" href={`${projects}/krimpen/`}>{copy.readCase}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section" id="capabilities" aria-labelledby="services-title">
        <h2 id="services-title">{services.title}</h2>
        <ul className="services">
          {serviceIds.map((id) => {
            const area = services.areas[id];
            return (
              <li key={id}>
                <Link className="service-card" href={`${home}services/#${id}`} aria-labelledby={`service-${id}`}>
                  <span className="service-card-tile" aria-hidden="true">
                    <span className="service-card-icon" data-service={id} />
                  </span>
                  <div className="service-card-copy">
                    <h3 id={`service-${id}`}>{area.title}</h3>
                    <p>{area.summary}</p>
                  </div>
                  <span className="service-card-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="company-band">
        <div className="wrap section company-details">
          <section className="home-about" id="about" aria-labelledby="about-title">
            <h2 id="about-title">{copy.about}</h2>
            <p>{copy.history}</p>
            <Link className="text-link" href={`${home}about/`}>{copy.aboutLink}</Link>
          </section>
          <section className="home-quality" id="quality" aria-labelledby="quality-title">
            <h2 id="quality-title">{copy.quality}</h2>
            <p>{copy.qualityIntro}</p>
            <Link className="text-link" href={`${home}about/#quality`}>{copy.qualityLink}</Link>
          </section>
        </div>
      </div>

      <section className="wrap section" id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">{copy.projectsTitle}</h2>
        <div className="home-projects split">
          <Image className="home-project-photo" src={krimpenInsulators} alt={copy.projectsPhotoAlt} />
          <div className="home-project-references">
            <ul className="project-list">
              {featuredProjects.map(([slug, title, detail]) => (
                <li key={slug}>
                  <Link className="text-link" href={`${projects}/${slug}/`}>{title}</Link>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
            <Link className="text-link projects-overview-link" href={`${projects}/`}>
              {copy.allProjects}<span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <ContactPrompt language={language} />
    </>
  );
}
