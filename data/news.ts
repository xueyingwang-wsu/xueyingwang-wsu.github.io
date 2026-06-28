export type NewsItem = {
  date: string; // ISO date
  title: string;
  body: string;
  tag?: "Paper" | "Grant" | "Talk" | "Award" | "Student" | "Conference";
  href?: string;
};

export const news: NewsItem[] = [
  {
    date: "2026-05-18",
    title: "New paper accepted in the Journal of Mathematical Biology",
    body: "Our analysis of threshold dynamics for a reaction–diffusion cholera model with spatial heterogeneity has been accepted for publication.",
    tag: "Paper",
    href: "/publications",
  },
  {
    date: "2026-04-02",
    title: "NSF DMS award renewed",
    body: "Grateful for continued NSF support of our program on dynamics of infectious disease models on networks.",
    tag: "Grant",
  },
  {
    date: "2026-03-10",
    title: "Invited plenary at SMB Annual Meeting",
    body: "Looking forward to speaking on multi-scale modeling of waterborne disease transmission this summer.",
    tag: "Talk",
    href: "/talks",
  },
  {
    date: "2026-01-22",
    title: "Congratulations to Priya on her thesis defense",
    body: "Priya Natarajan successfully defended her dissertation on stochastic epidemic models. She joins a national lab as a postdoctoral researcher.",
    tag: "Student",
    href: "/people",
  },
  {
    date: "2025-11-05",
    title: "Best Paper Award, ICMB 2025",
    body: "Our joint work on optimal control of vector-borne disease received the conference best paper award.",
    tag: "Award",
  },
];
