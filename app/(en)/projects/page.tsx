import type { Metadata } from "next";
import { ProjectsPage } from "../../projects-page";

export const metadata: Metadata = { title: "Projects" };

export default function EnglishProjects() {
  return <ProjectsPage language="en" />;
}
