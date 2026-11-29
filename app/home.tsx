import Image from "next/image";
import Link from "next/link";
import krimpenSite from "./assets/krimpen-site.jpg";
import krimpenSiteMobile from "./assets/krimpen-site-480.webp";
import { ContactSection } from "./contact-section";
import { homeCopy } from "./home-copy";
import { serviceCopy, serviceIds } from "./service-copy";
import type { Language } from "./site-shell";

export function Home({ language }: Readonly<{ language: Language }>) {
  const copy = homeCopy[language];
  const services = serviceCopy[language];
  const home = language === "nl" ? "/nl/" : "/";
  const projects = `${home}projects`;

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
              <Link className="text-link feature-cta" href={`${home}contact/`}>{copy.contact}</Link>
              <Link className="text-link hero-case-link" href={`${projects}/krimpen/`}>{copy.readCase}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section" id="capabilities" aria-labelledby="services-title">
        <h2 id="services-title">{services.title}</h2>
        <dl className="services">
          {serviceIds.map((id) => {
            const area = services.areas[id];
            return (
              <div key={id}>
                <dt><Link className="text-link" href={`${home}services/#${id}`}>{area.title}</Link></dt>
                <dd>{area.summary}</dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section className="wrap section split" id="about" aria-labelledby="about-title">
        <h2 id="about-title">{copy.about}</h2>
        <div className="about-copy">
          <p>{copy.history}</p>
          <Link className="text-link" href={`${home}about/`}>{copy.aboutLink}</Link>
        </div>
      </section>

      <section className="wrap section split" id="quality" aria-labelledby="quality-title">
        <h2 id="quality-title">{copy.quality}</h2>
        <div className="case-copy">
          <p>{copy.qualityIntro}</p>
          <Link className="text-link" href={`${home}about/#quality`}>{copy.qualityLink}</Link>
        </div>
      </section>

      <section className="project-intro" id="projects" aria-labelledby="projects-title">
        <div className="wrap section split">
          <div>
            <h2 id="projects-title">{copy.projectsTitle}</h2>
            <Link className="text-link" href={`${projects}/`}>{copy.allProjects}</Link>
          </div>
          <ul className="project-list">
            {copy.projects.slice(0, 2).map(([slug, title, detail]) => (
              <li key={slug}>
                <Link className="text-link" href={`${projects}/${slug}/`}>{title}</Link>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection language={language} />
    </>
  );
}
