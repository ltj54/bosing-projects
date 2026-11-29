import Link from "next/link";
import type { Language } from "./site-shell";

export const archiveTitle = {
  en: "Industrial and marine project archive",
  nl: "Projectarchief industrie en maritiem",
};

const references = [
  {
    id: "exxonmobil",
    name: "ExxonMobil refinery expansion",
    nameNl: "Uitbreiding raffinaderij ExxonMobil",
    description: "Basic and detailed engineering for about 350 tonnes of structural steel at Europoort, including platforms, pipe supports and access structures.",
    descriptionNl: "Basis- en detailengineering voor circa 350 ton staalconstructies in Europoort, waaronder platforms, leidingondersteuningen en toegangsconstructies.",
  },
  {
    id: "synres-almoco",
    name: "Synres-Almoco warehouse",
    nameNl: "Magazijn Synres-Almoco",
    description: "Design, permitting, tendering and construction supervision for a warehouse with temperature-controlled storage.",
    descriptionNl: "Ontwerp, vergunningen, aanbesteding en bouwtoezicht voor een magazijn met temperatuurgecontroleerde opslag.",
  },
  {
    id: "vliko",
    name: "Vliko recycling complex",
    nameNl: "Recyclingcomplex Vliko",
    description: "Site layout studies, cost estimates, design of buildings and site drainage, and an environmental permit application.",
    descriptionNl: "Terreinvarianten, kostenramingen, ontwerp van gebouwen en terreinriolering en aanvraag van de omgevingsvergunning.",
  },
  {
    id: "p55",
    name: "P55 yacht staircases",
    nameNl: "Jachttrappen P55",
    description: "Engineering and project management for seven stainless steel staircases with integrated lighting.",
    descriptionNl: "Engineering en projectmanagement voor zeven roestvaststalen trappen met geïntegreerde verlichting.",
  },
  {
    id: "beekmans-rvs",
    name: "Beekmans RVS yacht doors",
    nameNl: "Jachtschuifdeuren Beekmans RVS",
    description: "Detailed design of glass and stainless steel sliding doors using survey data from the vessel.",
    descriptionNl: "Detailengineering van glazen en roestvaststalen schuifdeuren op basis van digitale inmetingen van het schip.",
  },
];

export function ProjectArchive({ language }: Readonly<{ language: Language }>) {
  const dutch = language === "nl";
  return (
    <>
      <section className="project-intro" aria-labelledby="archive-title">
        <div className="wrap case-head">
          <Link className="text-link back" href={dutch ? "/nl/projects/" : "/projects/"}>{dutch ? "Terug naar projecten" : "Back to projects"}</Link>
          <h1 id="archive-title">{archiveTitle[language]}</h1>
        </div>
      </section>
      <div className="wrap section">
        <ul className="project-list">
          {references.map(({ id, name, nameNl, description, descriptionNl }) => (
            <li id={id} key={id}>
              <h2 className="archive-entry-title">{dutch ? nameNl : name}</h2>
              <p>{dutch ? descriptionNl : description}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
