import { LandingDataListItem } from "@/components/common/LandingDataList";

const contacts: readonly LandingDataListItem[] = [
  {
    label: "Email",
    title: "okaganahmet@gmail.com",
    href: "mailto:okaganahmet@gmail.com",
  },
  {
    label: "LinkedIn",
    title: "kagan-ahmet-okan",
    href: "https://www.linkedin.com/in/kagan-ahmet-okan/",
  },
  {
    label: "UpWork",
    title: "Kagan Ahmet O.",
    href: "https://www.upwork.com/freelancers/~013128e1c954c7dc29",
  },
  {
    label: "GitHub",
    title: "kaganAhmetOkan",
    href: "https://github.com/kaganAhmetOkan",
  },
];

Object.freeze(contacts);

export { contacts };
