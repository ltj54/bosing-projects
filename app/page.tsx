import Link from "next/link";

const services = [
  { number: "01", title: "Engineering & consultancy", detail: "Design and engineering support for high- and medium-voltage substations, with attention to the interfaces between electrical equipment and structures." },
  { number: "02", title: "Manufacturing & supply", detail: "Manufacturing and supply for energy infrastructure projects, coordinated with the engineering requirements." },
  { number: "03", title: "Installation", detail: "On-site installation as part of the agreed scope, coordinated with the client and other delivery partners." },
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="headline">
        <div className="wrap hero-layout">
          <div>
            <p className="eyebrow"><span className="signal" /> High- and medium-voltage infrastructure</p>
            <h1 id="headline">From engineering<br className="wide-break" /> to installation.</h1>
            <p className="lede">BOSING brings design, manufacturing, supply and installation together for substations and energy infrastructure projects.</p>
            <a className="button" href="#projects">Explore a project <span aria-hidden="true">↘</span></a>
          </div>
          <aside className="scope" aria-label="Delivery capabilities">
            <p className="eyebrow">The delivery chain</p>
            <ol>{services.map(({ number, title }) => <li key={number}><span>{number}</span>{title}</li>)}</ol>
            <p className="scope-note">From a defined work package to a combined scope.</p>
          </aside>
        </div>
      </section>
      <section className="wrap section" id="capabilities" aria-labelledby="capabilities-title">
        <p className="eyebrow">01 / Capabilities</p>
        <h2 id="capabilities-title">What BOSING delivers</h2>
        <div className="service-grid">
          {services.map(({ number, title, detail }) => (
            <article className="service" key={number}><p className="eyebrow">{number}</p><h3>{title}</h3><p>{detail}</p></article>
          ))}
        </div>
      </section>
      <section className="project-band" id="projects" aria-labelledby="projects-title">
        <div className="wrap section">
          <p className="eyebrow">02 / Selected work</p>
          <h2 id="projects-title">See what the work involved</h2>
          <div className="feature">
            <div className="voltage"><strong>150/20</strong><span>kV · Substation</span></div>
            <div className="feature-copy">
              <p className="eyebrow">Middenmeer · The Netherlands</p>
              <h3>Designing the interfaces</h3>
              <p>Primary design, steelwork design and factory acceptance test inspection coordination. The case shows where BOSING’s scope began and ended.</p>
              <Link className="text-link" href="/projects/middenmeer/">Read the project case <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap section contact" id="contact" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow">03 / Contact</p><h2 id="contact-title">Discuss a project</h2>
          <p>Tell us where your project is, what phase it’s in and which part of the delivery you need support with.</p>
          <a className="button secondary" href="mailto:info@bosing-bv.com">Email BOSING <span aria-hidden="true">↗</span></a>
        </div>
        <div className="contact-preview">
          <p id="form-note">This preview form does not send messages. Please use the email link instead.</p>
          <fieldset disabled aria-describedby="form-note">
            <legend>Your message</legend>
            <label htmlFor="contact-name">Name</label><input id="contact-name" autoComplete="name" placeholder="Your name" />
            <label htmlFor="contact-email">Email</label><input id="contact-email" type="email" autoComplete="email" placeholder="you@example.com" />
            <label htmlFor="contact-message">Message</label><textarea id="contact-message" rows={3} placeholder="Write your message here…" />
            <button type="button" disabled>Send message</button>
          </fieldset>
        </div>
      </section>
    </main>
  );
}
