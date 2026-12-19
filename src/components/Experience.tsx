import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { experience } from "@/content/experience";

export default function Experience() {
  return (
    <LandingSection title="Work Experience">
      <LandingDataList data={experience} />
    </LandingSection>
  );
}
