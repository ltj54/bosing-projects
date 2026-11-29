import type { Metadata } from "next";
import { notFound } from "next/navigation";
import krimpenInsulators from "../../../../assets/krimpen-insulators.jpg";
import { archiveTitle, ProjectArchive } from "../../../../project-archive";
import { ProjectCase } from "../../../../project-case";

const cases = {
  krimpen: {
    title: "150\u00a0kV-station Krimpen",
    location: "Krimpen aan den IJssel, Nederland",
    assignment: "Joulz Energy Solutions vroeg BOSING mee te ontwerpen aan de vervanging van een verouderd TenneT-station. Tegelijkertijd realiseerde TenneT een 150 kV-verbinding tussen Krimpen, Marconistraat en Ommoord voor de stroomvoorziening in de regio Rotterdam.",
    responsibility: "BOSING ontwierp de primaire elektrische installaties en hun staalconstructies. Het team gebruikte systems engineering en BIM om het ontwerp te valideren.",
    delivered: "BOSING presenteerde de eerste ontwerpen voor de stationsvelden en RNB-transformatoren aan TenneT. Die vormden de basis voor het stationsontwerp.",
    source: "https://bosing-bv.net/en/news-all/98-new-150kv-station-in-krimpen-aan-den-ijssel",
    relatedSource: {
      href: "https://bosing-bv.net/en/news-all/122-always-under-presure",
      label: "Netuitbreiding regio Rotterdam",
    },
    photo: {
      src: krimpenInsulators,
      alt: "BOSING-medewerker bij een rij hoogspanningsisolatoren op het station",
    },
  },
  middenmeer: {
    title: "150/20\u00a0kV-station Middenmeer",
    location: "Noord-Holland, Nederland",
    assignment: "Reddyn bouwde een nieuw station voor de uitbreiding van windenergie in de Wieringermeer. De eerste veertien velden zijn in 2018 opgeleverd, gevolgd door zes velden in 2019.",
    responsibility: "BOSING verzorgde het primaire ontwerp van de hoogspanningsinstallaties en bijbehorende staalconstructies. De opdrachtgever beoordeelde het ontwerp samen met BOSING met behulp van BIM en systems engineering.",
    delivered: "BOSING ontwierp de opstelling, verbindingen en staalconstructies en coördineerde fabrieksacceptatie-inspecties van onbehandeld en verzinkt staal.",
    source: "https://bosing-bv.net/projecten-2/143-150kv-station",
  },
  vlaardingen: {
    title: "Leidingbrug Vlaardingen",
    location: "Vlaardingen, Nederland",
    assignment: "Een industriële opdrachtgever liet een nieuwe leidingbrug met palen en funderingen realiseren.",
    responsibility: "BOSING Engineers & Consultants verzorgde de engineering en vergunningaanvraag. BOSING Projects B.V. nam de uitvoering op zich.",
    delivered: "BOSING voltooide de bouwopdracht voor de leidingbrug, inclusief palen en funderingen.",
    source: "https://bosing-bv.net/en/news-all/104-bosing-continues-to-grow-steadily",
  },
  antwerp: {
    title: "Schakelstations raffinaderij Antwerpen",
    location: "Antwerpen, België",
    assignment: "Joulz en Imtech België waren verantwoordelijk voor de bouw en inbedrijfstelling van twee schakelstations bij de TOTAL-raffinaderij, voor 150/36 kV en 36/11 kV.",
    responsibility: "BOSING ontwierp staalconstructies ter ondersteuning van transformatoren, schakelkasten en andere elektrische apparatuur.",
    delivered: "Na de ontwerpbeoordeling werkte BOSING de constructies uit voor productie en leverde het werkplaatstekeningen en materiaallijsten voor fabricage en montage.",
    source: "https://bosing-bv.net/projecten-2/146-uitbreiding-total-raffinaderij",
  },
};

type CaseSlug = keyof typeof cases;
type RouteProps = { params: Promise<{ slug: string }> };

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
  return { title: slug === "archive" ? archiveTitle.nl : getCase(slug).title };
}

export default async function DutchProject({ params }: RouteProps) {
  const { slug } = await params;
  return slug === "archive"
    ? <ProjectArchive language="nl" />
    : <ProjectCase {...getCase(slug)} language="nl" />;
}
