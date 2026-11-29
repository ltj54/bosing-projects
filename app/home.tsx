import Image from "next/image";
import Link from "next/link";
import krimpenSite from "./assets/krimpen-site.jpg";
import krimpenSiteMobile from "./assets/krimpen-site-480.webp";
import { homeCopy } from "./home-copy";
import { serviceCopy, serviceIds } from "./service-copy";
import type { Language } from "./site-shell";

export function Home({ language }: Readonly<{ language: Language }>) {
  const copy = homeCopy[language];
  const services = serviceCopy[language];
  const home = language === "nl" ? "/nl/" : "/";
  const projects = `${home}projects`;
  const contact = `${home}#contact`;
  const testRecipient = process.env.BOSING_FORMSUBMIT_TEST_RECIPIENT;
  const [formTitle, testNote, name, email, company, phone, message, send] = copy.form;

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
            <Link className="text-link feature-cta" href={`${projects}/krimpen/`}>{copy.readCase}</Link>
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
        <div className="about-copy">
          <h2 id="about-title">{copy.about}</h2>
          <p>{copy.history}</p>
          <p>{copy.approach}</p>
        </div>
        <div>
          <dl className="company-facts">
            {copy.capacity.map(([label, detail]) => (
              <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
          <p className="company-update">
            <time dateTime="2026-11-19">{copy.updateDate}</time>
            <a className="text-link" href="https://virksomhet.brreg.no/nb/oppslag/enheter/938810230">{copy.update}</a>
          </p>
        </div>
      </section>

      <section className="wrap section split" id="quality" aria-labelledby="quality-title">
        <h2 id="quality-title">{copy.quality}</h2>
        <div className="case-copy">
          <p>{copy.qualityIntro}</p>
          <Link className="text-link" href={contact}>{copy.tenderContact}</Link>
        </div>
      </section>

      <section className="project-intro" id="projects" aria-labelledby="projects-title">
        <div className="wrap section split">
          <div>
            <h2 id="projects-title">{copy.projectsTitle}</h2>
            <Link className="text-link" href={`${projects}/archive/`}>{copy.archive}</Link>
          </div>
          <ul className="project-list">
            {copy.projects.map(([slug, title, detail]) => (
              <li key={slug}>
                <Link className="text-link" href={`${projects}/${slug}/`}>{title}</Link>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap contact-inner">
          <div className="contact-line">
            <h2 id="contact-title">{copy.contact}</h2>
            <div className="contact-links">
              <a className="text-link" href="mailto:info@bosing-bv.com">info@bosing-bv.com</a>
              <a className="text-link" href="tel:+31102239603">+31 10 223 9603</a>
              <a className="text-link" href="https://nl.linkedin.com/company/bosing-engineers-%26-consultants">{copy.linkedin}</a>
            </div>
          </div>
          {testRecipient && (
            <details className="contact-test" open>
              <summary>{formTitle}</summary>
              <form className="contact-form" action={`https://formsubmit.co/${testRecipient}`} method="post" aria-describedby="contact-test-note">
                <p id="contact-test-note">{testNote}</p>
                <input type="hidden" name="_subject" value="BOSING preview — contact form test" />
                <label><span>{name}</span><input name="name" autoComplete="name" required /></label>
                <label><span>{email}</span><input name="email" type="email" autoComplete="email" required /></label>
                <label><span>{company}</span><input name="company" autoComplete="organization" /></label>
                <label><span>{phone}</span><input name="phone" type="tel" autoComplete="tel" /></label>
                <label><span>{message}</span><textarea name="message" rows={4} required /></label>
                <button type="submit">{send}</button>
              </form>
            </details>
          )}
        </div>
      </section>
    </>
  );
}
