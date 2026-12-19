type Experience = {
  duration: string;
  title: string;
  location: string;
  href: string;
};

const experience: Experience[] = [
  {
    duration: "Jun 2025 - Oct 2026",
    title: "Full Stack Developer at ActionFlows AI",
    location: "İstanbul, Türkiye - Hybrid",
    href: "https://actionflows.ai",
  },
  {
    duration: "Nov 2023 - Oct 2026",
    title: "Frontend Developer",
    location: "London, United Kingdom - Remote",
    href: "https://startbase.dev",
  },
  {
    duration: "Apr 2024 - Nov 2024",
    title: "Frontend Developer",
    location: "Hamburg, Germany - Remote",
    href: "https://www.linkedin.com/company/p-ick-ug",
  },
];

Object.freeze(experience);

export { experience };
