export type ResearchArea = {
  slug: string;
  title: string;
  icon: "activity" | "network" | "waves" | "git-branch" | "function-square" | "sigma";
  summary: string;
  /** Short one-liner shown on cards. */
  blurb: string;
  /** Long-form markdown-ish paragraphs for the detail page. */
  overview: string[];
  /** KaTeX (display) equations rendered on the detail page. */
  equations: { label: string; tex: string }[];
  /** Path relative to /public, e.g. "/images/epidemiology.jpg" */
  image?: string;
  /** Alt text for the figure image. */
  imageAlt?: string;
  featuredPublication?: string;
  collaborators?: string[];
  funding?: string[];
};

export const researchAreas: ResearchArea[] = [
  {
    slug: "mathematical-epidemiology",
    title: "Mathematical Epidemiology",
    icon: "activity",
    blurb: "Threshold dynamics and control of infectious disease spread.",
    summary:
      "Deriving basic reproduction numbers and characterizing the global stability of compartmental and structured population models for waterborne and vector-borne disease.",
    overview: [
      "Infectious disease dynamics emerge from the interplay of host behavior, pathogen biology, and the environment. We build and rigorously analyze compartmental models that capture these mechanisms while remaining mathematically tractable.",
      "A central object is the basic reproduction number, which acts as a sharp threshold separating disease extinction from persistence. We use the next-generation operator together with monotone dynamical systems theory to establish global stability results.",
    ],
    equations: [
      {
        label: "Basic reproduction number (next-generation operator)",
        tex: "R_0 = \\rho\\!\\left(F V^{-1}\\right)",
      },
      {
        label: "SIR transmission dynamics",
        tex: "\\frac{dS}{dt} = -\\beta S I,\\quad \\frac{dI}{dt} = \\beta S I - \\gamma I,\\quad \\frac{dR}{dt} = \\gamma I",
      },
    ],
    image: "/images/epidemiology.jpg",
    imageAlt: "Mathematical epidemiology figure",
    featuredPublication:
      "Wang, X. & Zhao, X.-Q. (2024). Threshold dynamics of a reaction–diffusion cholera model.",
    collaborators: ["X.-Q. Zhao (Memorial University)", "J. Wu (York University)"],
    funding: ["NSF DMS-2410000"],
  },
  {
    slug: "reaction-diffusion-systems",
    title: "Reaction–Diffusion Systems",
    icon: "waves",
    blurb: "Spatial spread, traveling waves, and heterogeneous environments.",
    summary:
      "Studying how spatial movement and environmental heterogeneity shape persistence, invasion speeds, and pattern formation in biological populations.",
    overview: [
      "When individuals disperse across space, partial differential equations of reaction–diffusion type capture the coupling of local interactions and movement.",
      "We analyze principal eigenvalues of associated elliptic operators to determine persistence criteria, and we estimate spreading speeds for invading populations in both homogeneous and periodic landscapes.",
    ],
    equations: [
      {
        label: "Reaction–diffusion equation",
        tex: "\\partial_t u = D\\,\\Delta u + f(x, u)",
      },
      {
        label: "Basic reproduction number as a spectral radius",
        tex: "R_0 = \\sup_{\\varphi \\neq 0}\\frac{\\int_\\Omega \\frac{1}{\\,d(x)\\,}\\,\\varphi^2\\,dx}{\\int_\\Omega |\\nabla\\varphi|^2 + \\frac{c(x)}{D}\\varphi^2\\,dx}",
      },
    ],
    featuredPublication:
      "Wang, X., Posny, D. & Wang, J. (2023). A reaction–convection–diffusion model of cholera.",
    collaborators: ["J. Wang (UT Chattanooga)"],
    funding: ["NSF DMS-2410000"],
  },
  {
    slug: "dynamical-systems",
    title: "Dynamical Systems",
    icon: "git-branch",
    blurb: "Stability, bifurcation, and long-term behavior of nonlinear models.",
    summary:
      "Applying monotone systems theory, Lyapunov methods, and bifurcation analysis to understand qualitative transitions in biological models.",
    overview: [
      "Biological systems frequently exhibit multiple equilibria, oscillations, and sharp transitions as parameters vary.",
      "We classify these behaviors using local and global bifurcation theory, persistence theory, and Lyapunov functionals, connecting mathematical structure to biological mechanism.",
    ],
    equations: [
      {
        label: "Lyapunov function candidate",
        tex: "V(x) = \\sum_i c_i\\left(x_i - x_i^* - x_i^* \\ln\\frac{x_i}{x_i^*}\\right)",
      },
      {
        label: "Hopf bifurcation condition",
        tex: "\\operatorname{Re}\\,\\lambda(\\mu_c) = 0,\\qquad \\frac{d}{d\\mu}\\operatorname{Re}\\,\\lambda\\big|_{\\mu_c} \\neq 0",
      },
    ],
    image: "/images/dynamical-systems.gif",
    imageAlt: "Dynamical systems figure",
    featuredPublication:
      "Wang, X. & Wang, F.-B. (2022). Persistence and bifurcation in a periodic environment.",
    collaborators: ["F.-B. Wang (Chang Gung University)"],
  },
  {
    slug: "stochastic-modeling",
    title: "Stochastic Modeling",
    icon: "sigma",
    blurb: "Demographic noise, extinction risk, and population uncertainty.",
    summary:
      "Quantifying the role of randomness in small populations and early-outbreak dynamics through continuous-time Markov chains and diffusion approximations.",
    overview: [
      "Deterministic models describe average behavior, but stochastic effects dominate when populations are small — exactly the regime of early outbreaks and conservation.",
      "We use branching process approximations and the Fokker–Planck equation to estimate extinction probabilities and quasi-stationary distributions.",
    ],
    equations: [
      {
        label: "Probability of disease extinction (branching approximation)",
        tex: "P_{\\text{ext}} = \\Big(\\tfrac{1}{R_0}\\Big)^{I_0}",
      },
      {
        label: "Fokker–Planck equation",
        tex: "\\partial_t p = -\\partial_x\\!\\big(a(x)p\\big) + \\tfrac12\\,\\partial_x^2\\!\\big(b(x)p\\big)",
      },
    ],
    image: "/images/stochastic-modeling.jpg",
    imageAlt: "Stochastic modeling figure",
  },
  {
    slug: "network-models",
    title: "Networks & Systems Biology",
    icon: "network",
    blurb: "Interaction structure and emergent dynamics on networks.",
    summary:
      "Modeling contact, metapopulation, and gene-regulatory structure as networks to understand how topology drives collective dynamics.",
    overview: [
      "Many biological interactions are best described as networks: contacts between hosts, dispersal between patches, or regulation between genes.",
      "We study how network topology — degree heterogeneity, modularity, and connectivity — shapes invasion thresholds and synchronization.",
    ],
    equations: [
      {
        label: "Metapopulation coupling",
        tex: "\\dot{I}_k = \\beta_k S_k I_k - \\gamma I_k + \\sum_{j} m_{kj}\\,(I_j - I_k)",
      },
      {
        label: "Epidemic threshold on a network",
        tex: "R_0 \\propto \\frac{\\langle k^2\\rangle}{\\langle k\\rangle}",
      },
    ],
  },
  {
    slug: "applied-computational",
    title: "Applied & Computational Mathematics",
    icon: "function-square",
    blurb: "Numerical methods, parameter inference, and simulation.",
    summary:
      "Developing and applying numerical schemes, sensitivity analysis, and data-driven parameter estimation to connect models with real data.",
    overview: [
      "Closing the loop between theory and observation requires robust computation: stable discretizations, identifiable parameters, and principled uncertainty quantification.",
      "We employ finite-difference and spectral methods, global sensitivity analysis, and Bayesian inference to calibrate models against epidemiological data.",
    ],
    equations: [
      {
        label: "Sensitivity index",
        tex: "S_p = \\frac{\\partial R_0}{\\partial p}\\cdot\\frac{p}{R_0}",
      },
    ],
  },
];

export function getResearchArea(slug: string) {
  return researchAreas.find((a) => a.slug === slug);
}
