import {
  Activity,
  Network,
  Waves,
  GitBranch,
  FunctionSquare,
  Sigma,
} from "lucide-react";
import type { ResearchArea } from "@/data/research";

const map = {
  activity: Activity,
  network: Network,
  waves: Waves,
  "git-branch": GitBranch,
  "function-square": FunctionSquare,
  sigma: Sigma,
} as const;

export function ResearchIcon({
  icon,
  className,
}: {
  icon: ResearchArea["icon"];
  className?: string;
}) {
  const Icon = map[icon] ?? Activity;
  return <Icon className={className} />;
}
