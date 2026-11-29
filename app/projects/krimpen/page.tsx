import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import krimpenInsulators from "../../assets/krimpen-insulators.jpg";

export const metadata: Metadata = { title: "Krimpen 150 kV substation" };

export default function Krimpen() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="project-intro" aria-labelledby="case-title">
        <div className="wrap section">
          <Link className="text-link back" href="/#projects">Back to projects</Link>
          <p className="location">Krimpen aan den IJssel, Netherlands</p>
          <h1 id="case-title">Krimpen 150&nbsp;kV substation</h1>
          <p className="lede">
            TenneT’s substation in Krimpen was built in the 1960s and needed replacing. The station helps supply the Rotterdam region with electricity.
          </p>
        </div>
      </section>

      <section className="wrap section split case-detail" aria-labelledby="scope-title">
        <div className="case-copy">
          <h2 id="scope-title">BOSING’s scope</h2>
          <p>
            Joulz Energy Solutions commissioned BOSING to design the primary electrical installations and the steel structures that support them.
          </p>
          <p>
            BOSING used systems engineering and building information modelling (BIM) to evaluate and validate the design before final detailing.
          </p>
          <a className="text-link" href="https://bosing-bv.net/en/news-all/98-new-150kv-station-in-krimpen-aan-den-ijssel">Original project description on BOSING’s website</a>
        </div>
        <Image
          className="project-photo"
          src={krimpenInsulators}
          alt="A BOSING employee next to rows of high-voltage insulators at the substation"
        />
      </section>
    </main>
  );
}
