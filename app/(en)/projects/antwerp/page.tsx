import type { Metadata } from "next";
import { ProjectCase } from "../../../project-case";

export const metadata: Metadata = { title: "Antwerp refinery switchgear stations" };

export default function Antwerp() {
  return (
    <ProjectCase
      title="Antwerp refinery switchgear stations"
      location="Antwerp, Belgium"
      assignment={"Joulz and Imtech Belgium were responsible for building and commissioning two switchgear stations at the TOTAL refinery, rated at 150/36\u00a0kV and 36/11\u00a0kV."}
      responsibility="BOSING designed the steel supports for transformers, switchgear cabinets and other electrical equipment."
      delivered="BOSING detailed the structures for fabrication after design review and prepared workshop drawings and material lists for production and assembly."
      source="https://bosing-bv.net/projecten-2/146-uitbreiding-total-raffinaderij"
    />
  );
}
