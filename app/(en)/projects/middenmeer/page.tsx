import type { Metadata } from "next";
import { ProjectCase } from "../../../project-case";

export const metadata: Metadata = { title: "Middenmeer 150/20 kV substation" };

export default function Middenmeer() {
  return (
    <ProjectCase
      title={"Middenmeer 150/20\u00a0kV substation"}
      location="North Holland, Netherlands"
      facts={[
        ["Voltage", "150/20 kV"],
        ["Project organisation", "Reddyn"],
        ["Station delivery", "14 bays in 2018, six more in 2019"],
      ]}
      assignment="Reddyn built a new substation to accommodate more wind generation in the Wieringermeer."
      responsibility="BOSING handled the primary design of the high-voltage installations and their supporting steelwork, using BIM and systems engineering to review the design with the client."
      delivered="BOSING designed the equipment layout, interconnections and steel structures. The team also planned and coordinated factory acceptance inspections for both uncoated and galvanised steel structures."
    />
  );
}
