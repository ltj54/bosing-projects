import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Middenmeer 150/20 kV substation" };

export default function Middenmeer() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="project-intro" aria-labelledby="case-title">
        <div className="wrap case-head">
          <Link className="text-link back" href="/#projects">Back to projects</Link>
          <p className="location">North Holland, Netherlands</p>
          <h1 id="case-title">Middenmeer 150/20&nbsp;kV substation</h1>
        </div>
      </section>

      <div className="wrap section">
        <div className="case-copy">
          <h2>The assignment</h2>
          <p>Reddyn built a new substation to accommodate more wind generation in the Wieringermeer.</p>
          <h2>BOSING’s responsibility</h2>
          <p>BOSING handled the primary design of the high-voltage installations and their supporting steelwork, using BIM and systems engineering to review the design with the client.</p>
          <h2>What BOSING delivered</h2>
          <p>BOSING designed the equipment layout, interconnections and steel structures. The team also set up and coordinated factory acceptance inspections for bare and galvanised steelwork.</p>
          <div className="case-actions">
            <Link className="text-link" href="/#contact">Discuss a project</Link>
            <a className="text-link" href="https://bosing-bv.net/en/projects-all/144-150kv-station-e">Original project description</a>
          </div>
        </div>
      </div>
    </main>
  );
}
