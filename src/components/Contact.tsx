import LandingSection from "./common/LandingSection";
import LandingDataList from "./common/LandingDataList";
import { contacts } from "@/content/contacts";

export default function Contact() {
  return (
    <LandingSection title="Contact">
      <LandingDataList data={contacts} />
    </LandingSection>
  );
}
