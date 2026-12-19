import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { education } from "@/content/education";

export default function Education() {
  return (
    <LandingSection title="Education">
      <LandingDataList data={education} />
    </LandingSection>
  );
}
