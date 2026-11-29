import type { Metadata } from "next";
import { archiveTitle, ProjectArchive } from "../../../project-archive";

export const metadata: Metadata = { title: archiveTitle.en };

export default function EnglishArchive() {
  return <ProjectArchive language="en" />;
}
