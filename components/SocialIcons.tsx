import { Github, Linkedin, Mail, GraduationCap, BookMarked, Fingerprint } from "lucide-react";
import type { SocialLink } from "@/data/site";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  scholar: GraduationCap,
  researchgate: BookMarked,
  orcid: Fingerprint,
} as const;

export function SocialIcon({ icon, className }: { icon: SocialLink["icon"]; className?: string }) {
  const Icon = iconMap[icon] ?? Mail;
  return <Icon className={className} />;
}
