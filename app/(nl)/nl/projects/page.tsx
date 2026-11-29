import type { Metadata } from "next";
import { ProjectsPage } from "../../../projects-page";

export const metadata: Metadata = { title: "Projecten" };

export default function DutchProjects() {
  return <ProjectsPage language="nl" />;
}
