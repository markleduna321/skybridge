import {
  Building2,
  Cpu,
  Headset,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import type { SolutionPillarId } from "@/features/site-content/types";

export const pillarIcons: Record<SolutionPillarId, LucideIcon> = {
  "bpo-services": Headset,
  "saas-technology": Cpu,
  "eor-workforce": UsersRound,
  "business-setup": Building2,
};
