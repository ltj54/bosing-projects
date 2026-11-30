import Link from "next/link";
import { ContactLink } from "./contact-dialog";
import { capacityUpdateUrl, companyCopy, nciRegisterUrl, norwayDeliveriesUrl, vcaRegisterUrl } from "./company-copy";
import type { Language } from "./site-shell";

export function CompanyPage({ language }: Readonly<{ language: Language }>) {
  const copy = companyCopy[language];
  const home = language === "nl" ? "/nl/" : "/";

  return (
    <>
      <section className="project-intro" aria-labelledby="company-title">
        <div className="wrap case-head service-page-head">
          <h1 id="company-title">{copy.title}</h1>
          <p>{copy.intro}</p>
        </div>
      </section>
      <div className="wrap section company-details">
        <div className="case-copy">
          <h2>{copy.teamTitle}</h2>
          <p>{copy.team}</p>
          <h2>{copy.fabricationTitle}</h2>
          <p>{copy.fabrication}</p>
          <p><Link className="text-link" href={`${home}projects/oirschot/`}>{copy.fabricationReference}</Link></p>
          <p>{copy.capacityUpdate}</p>
          <a className="text-link" href={capacityUpdateUrl}>{copy.capacityUpdateLink}</a>
        </div>
        <div className="case-copy">
          <h2>{copy.norwayTitle}</h2>
          <p>{copy.norwayDeliveries} <a href={norwayDeliveriesUrl}>{copy.norwayDeliveriesLink}</a></p>
          <p>{copy.norway}</p>
          <a className="text-link" href="https://virksomhet.brreg.no/nb/oppslag/enheter/938810230">{copy.registry}</a>
        </div>
      </div>
      <section className="wrap section" id="quality" aria-labelledby="quality-title">
        <h2 id="quality-title">{copy.qualityTitle}</h2>
        <div className="company-details quality-details">
          <div className="certificate">
            <h3>VCA** 2017/6.0</h3>
            <p>{copy.vcaScope}</p>
            <a className="text-link" href={vcaRegisterUrl}>{copy.verifyVca}</a>
          </div>
          <div className="certificate">
            <h3>ISO 9001:2015</h3>
            <p>{copy.isoScope}</p>
            <a className="text-link" href={nciRegisterUrl}>{copy.verifyIso}</a>
          </div>
        </div>
        <div className="company-details quality-details">
          <div>
            <h3>{copy.controlsTitle}</h3>
            <ul>{copy.controls.map((control) => <li key={control}>{control}</li>)}</ul>
          </div>
          <div>
            <h3>{copy.tenderTitle}</h3>
            <dl className="company-facts">
              {copy.tender.map(([label, detail]) => (
                <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
              ))}
            </dl>
          </div>
        </div>
        <ContactLink className="text-link service-contact" href={`${home}contact/`}>{copy.contact}</ContactLink>
      </section>
    </>
  );
}
