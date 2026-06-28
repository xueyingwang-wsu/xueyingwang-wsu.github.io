export const site = {
  name: "Xueying Wang",
  title: "Professor of Mathematical Biology",
  shortTitle: "Mathematical Biology",
  department: "Department of Mathematics & Statistics",
  institution: "Washington State University",
  tagline:
    "Investigating complex biological systems through mathematical modeling, computational analysis, and interdisciplinary research.",
  institutionShort: "WSU",
  email: "xueying.wang@wsu.edu",
  office: "Neill Hall 403, Pullman, WA 99164",
  // Drop a CV PDF at public/cv.pdf, or point this at an external link.
  cv: "#",
  // Used for SEO / Open Graph. Set to the final deployed origin.
  url: "https://xueyingwang.github.io",
  locale: "en_US",
} as const;

// Headline figures shown in the hero stats card. Placeholders — edit freely.
export const heroStats: { num: string; label: string }[] = [
  { num: "50+", label: "Papers" },
  { num: "16+", label: "Students" },
  { num: "15+", label: "Yrs Research" },
];

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Research", href: "/research" },
  { label: "Publications", href: "/publications" },
  { label: "Teaching", href: "/teaching" },
  // { label: "Talks", href: "/talks" },
  // { label: "Blog", href: "/blog" }, // temporarily disabled — re-enable to restore the blog
  { label: "Contact", href: "/contact" },
];

export type SocialLink = {
  label: string;
  href: string;
  // lucide-react icon name handled in component
  icon: "orcid" | "scholar" | "github" | "linkedin" | "researchgate" | "mail";
};

export const socials: SocialLink[] = [
  { label: "ORCID", href: "https://orcid.org/0000-0001-6445-8887", icon: "orcid" },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=xl6GhOcAAAAJ&hl=en",
    icon: "scholar",
  },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/xueying-wang-4449b319/", icon: "linkedin" },
  {
    label: "ResearchGate",
    href: "https://www.researchgate.net/profile/Xueying-Wang-9",
    icon: "researchgate",
  },
];
