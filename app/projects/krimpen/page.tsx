import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import krimpenInsulators from "../../assets/krimpen-insulators.jpg";

export const metadata: Metadata = { title: "Krimpen 150 kV substation" };

export default function Krimpen() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="project-intro" aria-labelledby="case-title">
        <div className="wrap case-head">
          <Link className="text-link back" href="/#projects">Back to projects</Link>
          <p className="location">Krimpen aan den IJssel, Netherlands</p>
          <h1 id="case-title">Krimpen 150&nbsp;kV substation</h1>
        </div>
      </section>

      <div className="wrap section split case-content with-photo">
        <div className="case-copy">
          <h2>The assignment</h2>
          <p>Joulz Energy Solutions commissioned BOSING to help design the replacement for TenneT’s substation serving the Rotterdam region.</p>
          <h2>BOSING’s responsibility</h2>
          <p>BOSING designed the primary electrical installations and their supporting steelwork. The team used systems engineering and building information modelling (BIM) to validate the design.</p>
          <h2>What BOSING delivered</h2>
          <p>The first designs for the substation bays and RNB transformers were presented to TenneT and formed the basis for the station design.</p>
          <div className="case-actions">
            <Link className="text-link" href="/#contact">Discuss a project</Link>
            <a className="text-link" href="https://bosing-bv.net/en/news-all/98-new-150kv-station-in-krimpen-aan-den-ijssel">Original project description</a>
          </div>
        </div>
        <Image
          className="project-photo"
          src={krimpenInsulators}
          alt="A BOSING employee next to rows of high-voltage insulators at the substation"
        />
      </div>
    </main>
  );
}
