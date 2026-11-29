import type { Metadata } from "next";
import { ProjectCase } from "../../../project-case";

export const metadata: Metadata = { title: "Antwerp refinery switchgear stations" };

export default function Antwerp() {
  return (
    <ProjectCase
      title="Antwerp refinery switchgear stations"
      location="Antwerp, Belgium"
      facts={[
        ["Stations", "150/36 kV and 36/11 kV"],
        ["Main contractors", "Joulz and Imtech Belgium"],
        ["BOSING work package", "Design and detailing of equipment supports"],
      ]}
      assignment="Two switchgear stations were built and commissioned as part of the TOTAL refinery expansion."
      responsibility="BOSING designed the steel supports for transformers, switchgear cabinets and other electrical equipment."
      delivered="BOSING detailed the structures for fabrication after design review and prepared workshop drawings and material lists for production and assembly."
    />
  );
}
