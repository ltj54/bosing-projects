import Image from "next/image";
import Link from "next/link";
import krimpenSite from "./assets/krimpen-site.jpg";
import krimpenSiteMobile from "./assets/krimpen-site-480.webp";

const services = [
  {
    title: "Engineering & consultancy",
    detail: "Substation design and technical consultancy, including primary electrical layouts, structural engineering and BIM coordination.",
  },
  {
    title: "Manufacturing & supply",
    detail: "Fabrication and supply of steel structures, including supports for electrical equipment and cable systems.",
  },
  {
    title: "Installation",
    detail: "On-site assembly of steel structures and equipment supports, with installation coordinated alongside the client and other contractors.",
  },
];

export default function Home() {
  const testRecipient = process.env.NODE_ENV === "development"
    ? process.env.BOSING_FORMSUBMIT_TEST_RECIPIENT
    : undefined;

  return (
    <main id="main" tabIndex={-1}>
      <section className="project-intro" aria-labelledby="intro-title">
        <div className="wrap project-layout">
          <h1 id="intro-title">Krimpen 150&nbsp;kV substation</h1>
          <figure className="feature-photo">
            <picture>
              <source media="(max-width: 32rem)" srcSet={krimpenSiteMobile.src} type="image/webp" />
              <Image
                className="project-photo"
                src={krimpenSite}
                alt="A BOSING employee walking between rows of steel structures at Krimpen"
                fetchPriority="high"
              />
            </picture>
            <figcaption>BOSING designed the primary electrical installations and supporting steelwork for TenneT’s substation in Krimpen, Netherlands.</figcaption>
          </figure>
          <div className="feature-summary">
            <p>BOSING provides engineering, manufacturing, supply and installation for European grid operators and EPC contractors.</p>
            <Link className="text-link" href="/projects/krimpen/">Read the Krimpen case study</Link>
          </div>
        </div>
      </section>

      <section className="wrap section" id="capabilities" aria-labelledby="services-title">
        <h2 id="services-title">Services</h2>
        <dl className="services">
          {services.map(({ title, detail }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="project-intro" id="projects" aria-labelledby="projects-title">
        <div className="wrap section split">
          <h2 id="projects-title">Projects in the Netherlands</h2>
          <ul className="project-list">
            <li>
              <Link className="text-link" href="/projects/krimpen/">Krimpen 150&nbsp;kV substation</Link>
              <p>Design of primary electrical installations and supporting steelwork for TenneT in South Holland.</p>
            </li>
            <li>
              <Link className="text-link" href="/projects/middenmeer/">Middenmeer 150/20&nbsp;kV substation</Link>
              <p>Primary design, structural steel design and factory inspection coordination for a new substation in North Holland.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap contact-inner">
          <div className="contact-line">
            <h2 id="contact-title">Discuss a project</h2>
            <a className="text-link" href="mailto:info@bosing-bv.com">info@bosing-bv.com</a>
          </div>
          {testRecipient && (
            <details className="contact-test">
              <summary>Test contact form</summary>
              <form
                className="contact-form"
                action={`https://formsubmit.co/${testRecipient}`}
                method="post"
                aria-describedby="contact-test-note"
              >
                <p id="contact-test-note">Preview only. Use sample details to test delivery.</p>
                <input type="hidden" name="_subject" value="BOSING preview — contact form test" />
                <label>
                  <span>Name</span>
                  <input name="name" autoComplete="name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  <span>Message</span>
                  <textarea name="message" rows={4} required />
                </label>
                <button type="submit">Send test message</button>
              </form>
            </details>
          )}
        </div>
      </section>
    </main>
  );
}
