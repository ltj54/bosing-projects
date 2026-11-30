import type { Metadata } from "next";
import { ProjectCase } from "../../../project-case";
import { substationReferences } from "../../../substation-references";

const reference = substationReferences.en["rozenburg-zuid"];

export const metadata: Metadata = { title: reference.title, description: reference.summary };

export default function RozenburgZuid() {
  return <ProjectCase {...reference} />;
}
