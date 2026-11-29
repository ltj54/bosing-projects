import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Middenmeer 150/20 kV substation" };

export default function Middenmeer() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="project-intro" aria-labelledby="case-title">
        <div className="wrap section">
          <Link className="text-link back" href="/#projects">Back to projects</Link>
          <p className="location">North Holland, Netherlands</p>
          <h1 id="case-title">Middenmeer<br />150/20 kV substation</h1>
          <p className="lede">
            The new substation was built to accommodate more wind generation in the Wieringermeer.
          </p>
        </div>
      </section>

      <section className="wrap section split" aria-labelledby="scope-title">
        <h2 id="scope-title">BOSING’s scope</h2>
        <div className="case-copy">
          <p>
            BOSING designed the high-voltage equipment layout, the connections between components and the steel structures that support them. The team used building information modelling (BIM) and systems engineering to review and validate the design with the client.
          </p>
          <p>
            BOSING also set up and coordinated factory acceptance inspections for bare and galvanized steel structures.
          </p>
          <a className="text-link" href="https://bosing-bv.net/en/projects-all/144-150kv-station-e">Original project description on BOSING’s website</a>
        </div>
      </section>
    </main>
  );
}
