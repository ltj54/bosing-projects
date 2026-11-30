import type { Metadata } from "next";
import { notFound } from "next/navigation";
import krimpenInsulators from "../../../../assets/krimpen-insulators.jpg";
import { archiveTitle, ProjectArchive } from "../../../../project-archive";
import { ProjectCase } from "../../../../project-case";
import { substationReferences } from "../../../../substation-references";

const cases = {
  ...substationReferences.nl,
  krimpen: {
    title: "150\u00a0kV-station Krimpen",
    location: "Krimpen aan den IJssel, Nederland",
    facts: [
      ["Spanning", "150 kV"],
      ["Opdrachtgever", "Joulz Energy Solutions"],
      ["Netbeheerder", "TenneT"],
    ] as const,
    assignment: "Joulz Energy Solutions vroeg BOSING mee te ontwerpen aan de vervanging van een verouderd TenneT-station. Tegelijkertijd realiseerde TenneT een 150 kV-verbinding tussen Krimpen, Marconistraat en Ommoord voor de stroomvoorziening in de regio Rotterdam.",
    responsibility: "BOSING ontwierp de primaire elektrische installaties en hun staalconstructies. Het team gebruikte systems engineering en BIM om het ontwerp te valideren.",
    delivered: "BOSING presenteerde de eerste ontwerpen voor de stationsvelden en RNB-transformatoren aan TenneT. Die vormden de basis voor het stationsontwerp.",
    photo: {
      src: krimpenInsulators,
      alt: "BOSING-medewerker bij een rij hoogspanningsisolatoren op het station",
    },
  },
  middenmeer: {
    title: "150/20\u00a0kV-station Middenmeer",
    location: "Noord-Holland, Nederland",
    facts: [
      ["Spanning", "150/20 kV"],
      ["Projectorganisatie", "Reddyn"],
      ["Oplevering station", "14 velden in 2018, nog eens 6 in 2019"],
    ] as const,
    assignment: "Reddyn bouwde een nieuw station voor de uitbreiding van windenergie in de Wieringermeer.",
    responsibility: "BOSING verzorgde het primaire ontwerp van de hoogspanningsinstallaties en bijbehorende staalconstructies. De opdrachtgever beoordeelde het ontwerp samen met BOSING met behulp van BIM en systems engineering.",
    delivered: "BOSING ontwierp de opstelling, verbindingen en staalconstructies en coördineerde fabrieksacceptatie-inspecties van onbehandeld en verzinkt staal.",
  },
  vlaardingen: {
    title: "Leidingbrug Vlaardingen",
    location: "Vlaardingen, Nederland",
    facts: [
      ["Object", "Industriële leidingbrug"],
      ["Bouwscope", "Brug, palen en funderingen"],
      ["Uitvoering", "BOSING Projects B.V."],
    ] as const,
    assignment: "Een industriële opdrachtgever liet een nieuwe leidingbrug met palen en funderingen realiseren.",
    responsibility: "BOSING Engineers & Consultants verzorgde de engineering en vergunningaanvraag. BOSING Projects B.V. nam de uitvoering op zich.",
    delivered: "BOSING voltooide de bouwopdracht voor de leidingbrug, inclusief palen en funderingen.",
  },
  antwerp: {
    title: "Schakelstations raffinaderij Antwerpen",
    location: "Antwerpen, België",
    facts: [
      ["Stations", "150/36 kV en 36/11 kV"],
      ["Hoofdaannemers", "Joulz en Imtech België"],
      ["Werkpakket BOSING", "Ontwerp en detaillering van apparatuursteunen"],
    ] as const,
    assignment: "Bij de uitbreiding van de TOTAL-raffinaderij zijn twee schakelstations gebouwd en in bedrijf gesteld.",
    responsibility: "BOSING ontwierp staalconstructies ter ondersteuning van transformatoren, schakelkasten en andere elektrische apparatuur.",
    delivered: "Na de ontwerpbeoordeling werkte BOSING de constructies uit voor productie en leverde het werkplaatstekeningen en materiaallijsten voor fabricage en montage.",
  },
};

type CaseSlug = keyof typeof cases;
type RouteProps = Readonly<{ params: Promise<{ slug: string }> }>;

function getCase(slug: string) {
  if (!Object.hasOwn(cases, slug)) notFound();
  return cases[slug as CaseSlug];
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [...Object.keys(cases), "archive"].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "archive") return { title: archiveTitle.nl };
  const reference = getCase(slug);
  return { title: reference.title, description: "summary" in reference ? reference.summary : undefined };
}

export default async function DutchProject({ params }: RouteProps) {
  const { slug } = await params;
  return slug === "archive"
    ? <ProjectArchive language="nl" />
    : <ProjectCase {...getCase(slug)} language="nl" />;
}
