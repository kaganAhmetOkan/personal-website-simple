import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { projects } from "@/content/projects";

export default function Projects() {
  return (
    <LandingSection title="Side Projects">
      <LandingDataList data={projects} />
    </LandingSection>
  );
}
