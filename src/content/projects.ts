import { LandingDataListItem } from "@/components/common/LandingDataList";

const projects: readonly LandingDataListItem[] = [
  {
    label: "2026",
    title: "Pilot",
    subtitle: "Local-first desktop AI assistant.",
    href: "https://github.com/kaganAhmetOkan/pilot", // TODO: this repo is private
  },
  {
    label: "2026",
    title: "Kodla",
    subtitle: "Distraction-free code editor.",
    href: "https://github.com/kaganAhmetOkan/kodla", // TODO: this repo is private
  },
];

Object.freeze(projects);

export { projects };
