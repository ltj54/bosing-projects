import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Middenmeer 150/20 kV substation" };

export default function Middenmeer() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap case-head">
          <Link className="back" href="/#projects">← Selected work</Link>
          <p className="eyebrow"><span className="signal" /> Project case · The Netherlands</p>
          <h1>Middenmeer<br className="wide-break" /> 150/20 kV substation</h1>
          <p className="lede">A closer look at BOSING’s design contribution and coordination role in this substation project.</p>
        </div>
      </section>
      <section className="wrap section case-layout" aria-labelledby="case-title">
        <div><p className="eyebrow">Scope of work</p><h2 id="case-title">BOSING’s contribution</h2><p>The scope included primary design and its interfaces, steelwork design, and coordination of inspections at the factory acceptance testing stage.</p></div>
        <dl className="facts">
          <div><dt>Location</dt><dd>Middenmeer, The Netherlands</dd></div>
          <div><dt>Voltage</dt><dd>150/20 kV</dd></div>
          <div><dt>Role shown</dt><dd>Engineering and inspection coordination</dd></div>
        </dl>
        <a className="text-link" href="https://bosing-bv.net/en/projects-all/144-150kv-station-e">Reference on the current BOSING website <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  );
}
