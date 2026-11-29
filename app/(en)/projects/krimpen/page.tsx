import type { Metadata } from "next";
import krimpenInsulators from "../../../assets/krimpen-insulators.jpg";
import { ProjectCase } from "../../../project-case";

export const metadata: Metadata = { title: "Krimpen 150 kV substation" };

export default function Krimpen() {
  return (
    <ProjectCase
      title={"Krimpen 150\u00a0kV substation"}
      location="Krimpen aan den IJssel, Netherlands"
      assignment="Joulz Energy Solutions commissioned BOSING to help design the replacement of an ageing TenneT substation. TenneT was also adding a 150 kV connection from Krimpen to Marconistraat and Ommoord to strengthen supply to the Rotterdam region."
      responsibility="BOSING designed the primary electrical installations and their supporting steelwork. The team used systems engineering and building information modelling (BIM) to validate the design."
      delivered="BOSING presented its initial designs for the substation bays and RNB transformers to TenneT. These formed the basis for the station design."
      source="https://bosing-bv.net/en/news-all/98-new-150kv-station-in-krimpen-aan-den-ijssel"
      relatedSource={{
        href: "https://bosing-bv.net/en/news-all/122-always-under-presure",
        label: "Rotterdam grid upgrade",
      }}
      photo={{
        src: krimpenInsulators,
        alt: "A BOSING employee next to rows of high-voltage insulators at the substation",
      }}
    />
  );
}
