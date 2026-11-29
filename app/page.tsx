import Image from "next/image";
import Link from "next/link";
import krimpenSite from "./assets/krimpen-site.jpg";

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
          <div>
            <h1 id="intro-title">Substations and energy infrastructure</h1>
            <p className="lede">
              BOSING brings engineering, manufacturing, supply and installation together for grid operators and EPC contractors working on high- and medium-voltage infrastructure.
            </p>
            <a className="text-link" href="#capabilities">See what BOSING delivers</a>
          </div>
          <figure className="feature-photo">
            <Image
              className="project-photo"
              src={krimpenSite}
              alt="A BOSING employee walking between rows of steel structures"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption>
              <Link className="text-link" href="/projects/krimpen/">Krimpen 150&nbsp;kV substation, Netherlands</Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap section split" id="capabilities" aria-labelledby="services-title">
        <div>
          <h2 id="services-title">Services</h2>
          <p className="section-intro">BOSING can take on a defined work package or coordinate a combined scope from design through installation.</p>
        </div>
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
          <div>
            <h2 id="projects-title">Projects</h2>
            <p className="section-intro">BOSING works in the Netherlands, Luxembourg and Norway.</p>
          </div>
          <ul className="project-list">
            <li>
              <Link className="text-link" href="/projects/krimpen/">Krimpen 150&nbsp;kV substation</Link>
              <p>Primary electrical design and supporting steelwork for the replacement of a TenneT substation in South Holland.</p>
            </li>
            <li>
              <Link className="text-link" href="/projects/middenmeer/">Middenmeer 150/20&nbsp;kV substation</Link>
              <p>Primary design, structural steel design and factory inspection coordination for a new substation in North Holland.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap section split">
          <h2 id="contact-title">Discuss a project</h2>
          <div>
            <p>Tell us where your project is, what phase it’s in and what you need help with.</p>
            {testRecipient ? (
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
            ) : (
              <a className="text-link" href="mailto:info@bosing-bv.com">info@bosing-bv.com</a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
