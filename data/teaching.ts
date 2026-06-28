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
    code: "MATH 401",
    title: "Mathematical Analysis",
    term: "Current",
    level: "Undergraduate",
    current: true,
    description: "",
  },
  {
    code: "STAT 443",
    title: "Applied Probability",
    term: "Current",
    level: "Undergraduate",
    current: true,
    description: "",
  },
  {
    code: "MATH 512",
    title: "Dynamical Systems",
    term: "",
    level: "Graduate",
    current: false,
    description: "",
  },
  {
    code: "MATH 501",
    title: "Mathematical Analysis",
    term: "",
    level: "Graduate",
    current: false,
    description: "",
  },
  {
    code: "MATH 502",
    title: "Functional Analysis",
    term: "",
    level: "Graduate",
    current: false,
    description: "",
  },
  {
    code: "MATH 220",
    title: "Linear Algebra",
    term: "",
    level: "Undergraduate",
    current: false,
    description: "",
  },
  {
    code: "MATH 583",
    title: "Computational Neuroscience",
    term: "",
    level: "Graduate",
    current: false,
    description: "",
  },
  {
    code: "STAT 456/556",
    title: "Introduction to Statistical Theory",
    term: "",
    level: "Undergraduate",
    current: false,
    description: "",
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
