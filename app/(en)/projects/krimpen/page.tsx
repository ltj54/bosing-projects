import type { Metadata } from "next";
import krimpenInsulators from "../../../assets/krimpen-insulators.jpg";
import { ProjectCase } from "../../../project-case";

export const metadata: Metadata = { title: "Krimpen 150 kV substation" };

export default function Krimpen() {
  return (
    <ProjectCase
      title={"Krimpen 150\u00a0kV substation"}
      location="Krimpen aan den IJssel, Netherlands"
      facts={[
        ["Voltage", "150 kV"],
        ["Commissioning party", "Joulz Energy Solutions"],
        ["Grid operator", "TenneT"],
      ]}
      assignment="Joulz Energy Solutions commissioned BOSING to help design the replacement of an ageing TenneT substation. TenneT was also adding a 150 kV connection from Krimpen to Marconistraat and Ommoord to strengthen supply to the Rotterdam region."
      responsibility="BOSING designed the primary electrical installations and their supporting steelwork. The team used systems engineering and building information modelling (BIM) to validate the design."
      delivered="BOSING presented its initial designs for the substation bays and RNB transformers to TenneT. These formed the basis for the station design."
      photo={{
        src: krimpenInsulators,
        alt: "A BOSING employee next to rows of high-voltage insulators at the substation",
      }}
    />
  );
}
