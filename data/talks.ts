export type Talk = {
  date: string; // ISO
  title: string;
  event: string;
  location: string;
  type: "Plenary" | "Invited" | "Contributed" | "Seminar" | "Colloquium";
  slides?: string;
  video?: string;
};

export const talks: Talk[] = [
  {
    date: "2026-07-14",
    title: "Multi-scale modeling of waterborne disease transmission",
    event: "Society for Mathematical Biology Annual Meeting",
    location: "Toronto, Canada",
    type: "Plenary",
  },
  {
    date: "2026-03-05",
    title: "Threshold dynamics in spatially heterogeneous epidemic models",
    event: "AMS Sectional Meeting",
    location: "Seattle, WA",
    type: "Invited",
    slides: "#",
  },
  {
    date: "2025-11-12",
    title: "Optimal control of vector-borne disease under resource constraints",
    event: "International Conference on Mathematical Biology (ICMB)",
    location: "Lisbon, Portugal",
    type: "Contributed",
    slides: "#",
    video: "#",
  },
  {
    date: "2025-09-20",
    title: "Reaction–diffusion models of cholera with river hydrology",
    event: "Applied Mathematics Colloquium, University of Washington",
    location: "Seattle, WA",
    type: "Colloquium",
    slides: "#",
  },
  {
    date: "2025-04-18",
    title: "Persistence in periodic environments",
    event: "WSU Mathematics & Statistics Seminar",
    location: "Pullman, WA",
    type: "Seminar",
  },
];
