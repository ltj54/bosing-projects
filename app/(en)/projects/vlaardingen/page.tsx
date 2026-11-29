import type { Metadata } from "next";
import { ProjectCase } from "../../../project-case";

export const metadata: Metadata = { title: "Vlaardingen pipe bridge" };

export default function Vlaardingen() {
  return (
    <ProjectCase
      title="Vlaardingen pipe bridge"
      location="Vlaardingen, Netherlands"
      facts={[
        ["Asset", "Industrial pipe bridge"],
        ["Construction scope", "Bridge, piles and foundations"],
        ["Site execution", "BOSING Projects B.V."],
      ]}
      assignment="An industrial client commissioned a new pipe bridge, including the piles and foundations supporting it."
      responsibility="BOSING Engineers & Consultants was responsible for engineering and the environmental permit application. BOSING Projects B.V. took responsibility for execution."
      delivered="BOSING completed the construction assignment for the pipe bridge, its piles and its foundations."
    />
  );
}
