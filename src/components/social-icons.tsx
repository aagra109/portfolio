import { Mail } from "lucide-react";
import type { ComponentType } from "react";
import type { SocialLinkIcon } from "@/content/introduction";
import GitHubIcon from "./icons/GitHubIcon";
import LinkedInIcon from "./icons/LinkedInIcon";

type SocialIconComponent = ComponentType<{ className?: string }>;

export const socialIconMap = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  email: Mail,
} satisfies Record<SocialLinkIcon, SocialIconComponent>;
