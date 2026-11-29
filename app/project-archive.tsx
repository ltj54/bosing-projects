import Link from "next/link";
import type { Language } from "./site-shell";

export const archiveTitle = {
  en: "Industrial and marine project archive",
  nl: "Projectarchief industrie en maritiem",
};

const references = [
  {
    name: "ExxonMobil refinery expansion",
    nameNl: "Uitbreiding raffinaderij ExxonMobil",
    description: "Basic and detailed engineering of structural steel platforms, pipe supports and access structures at Europoort.",
    descriptionNl: "Basis- en detailengineering van stalen platforms, leidingondersteuningen en toegangsconstructies in Europoort.",
    source: "https://bosing-bv.net/projecten-2/132-rap-project-exxonmobil-europoort-2",
  },
  {
    name: "Synres-Almoco warehouse",
    nameNl: "Magazijn Synres-Almoco",
    description: "Design, permitting, tendering and construction supervision for a warehouse with temperature-controlled storage.",
    descriptionNl: "Ontwerp, vergunningen, aanbesteding en bouwtoezicht voor een magazijn met temperatuurgecontroleerde opslag.",
    source: "https://bosing-bv.net/en/projects-all/153-new-construction-warehouse-synres-almoco",
  },
  {
    name: "Vliko recycling complex",
    nameNl: "Recyclingcomplex Vliko",
    description: "Site layout studies, cost estimates, design of buildings and site drainage, and an environmental permit application.",
    descriptionNl: "Terreinvarianten, kostenramingen, ontwerp van gebouwen en terreinriolering en aanvraag van de omgevingsvergunning.",
    source: "https://bosing-bv.net/en/projects-all/152-new-location-for-vliko-in-zoeterwoude",
  },
  {
    name: "P55 yacht staircases",
    nameNl: "Jachttrappen P55",
    description: "Engineering and project management for seven stainless steel staircases with integrated lighting.",
    descriptionNl: "Engineering en projectmanagement voor zeven roestvaststalen trappen met geïntegreerde verlichting.",
    source: "https://bosing-bv.net/projecten-2/145-engineering-rvs-trappen-met-led-verlichting-p55",
  },
  {
    name: "Beekmans RVS yacht doors",
    nameNl: "Jachtschuifdeuren Beekmans RVS",
    description: "Detailed design of glass and stainless steel sliding doors using survey data from the vessel.",
    descriptionNl: "Detailengineering van glazen en roestvaststalen schuifdeuren op basis van digitale inmetingen van het schip.",
    source: "https://bosing-bv.net/projecten-2/135-schuifdeuren-beekmans-rvs",
  },
];

export function ProjectArchive({ language }: Readonly<{ language: Language }>) {
  const dutch = language === "nl";
  return (
    <>
      <section className="project-intro" aria-labelledby="archive-title">
        <div className="wrap case-head">
          <Link className="text-link back" href={dutch ? "/nl/#projects" : "/#projects"}>{dutch ? "Terug naar projecten" : "Back to projects"}</Link>
          <h1 id="archive-title">{archiveTitle[language]}</h1>
        </div>
      </section>
      <div className="wrap section">
        <ul className="project-list">
          {references.map(({ name, nameNl, description, descriptionNl, source }) => (
            <li key={name}>
              <a className="text-link" href={source}>{dutch ? nameNl : name}</a>
              <p>{dutch ? descriptionNl : description}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
