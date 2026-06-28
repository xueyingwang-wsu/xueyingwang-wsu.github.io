export type Course = {
  code: string;
  title: string;
  term: string;
  level: "Undergraduate" | "Graduate";
  current: boolean;
  description: string;
  resources?: { label: string; href: string }[];
};

export const courses: Course[] = [
  {
    code: "MATH 415",
    title: "Mathematical Biology",
    term: "Spring 2026",
    level: "Undergraduate",
    current: true,
    description:
      "An introduction to deterministic and stochastic models of biological systems, including population dynamics, epidemiology, and biochemical kinetics.",
    resources: [
      { label: "Syllabus (PDF)", href: "#" },
      { label: "Lecture Notes", href: "#" },
    ],
  },
  {
    code: "MATH 583",
    title: "Dynamical Systems & Applications",
    term: "Fall 2025",
    level: "Graduate",
    current: false,
    description:
      "Stability theory, bifurcation analysis, and qualitative methods for nonlinear differential equations, with applications drawn from the life sciences.",
    resources: [{ label: "Syllabus (PDF)", href: "#" }],
  },
  {
    code: "MATH 273",
    title: "Calculus III",
    term: "Fall 2025",
    level: "Undergraduate",
    current: false,
    description:
      "Multivariable calculus: vectors, partial derivatives, multiple integrals, and vector calculus.",
  },
  {
    code: "MATH 564",
    title: "Partial Differential Equations",
    term: "Spring 2025",
    level: "Graduate",
    current: false,
    description:
      "Theory and methods for PDEs, including reaction–diffusion equations and their analysis via maximum principles and spectral theory.",
    resources: [{ label: "Lecture Notes", href: "#" }],
  },
];

export const teachingPhilosophy =
  "I aim to make mathematics feel like a tool for discovery rather than a set of procedures. In every course I pair rigorous reasoning with concrete biological and physical questions, so that students leave able to build, analyze, and critique models of the world around them.";

export const studentResources = [
  {
    title: "Office Hours",
    body: "Tuesdays & Thursdays, 2:00–3:30 PM in Neill Hall 403, or by appointment.",
  },
  {
    title: "Computational Tools",
    body: "Tutorials for Python (NumPy/SciPy), Julia (DifferentialEquations.jl), and MATLAB for solving ODE/PDE models.",
  },
  {
    title: "Reading Groups",
    body: "A weekly mathematical biology reading group open to advanced undergraduates and graduate students.",
  },
];
