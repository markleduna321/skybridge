import {
  Car,
  Flame,
  HardHat,
  HeartPulse,
  Landmark,
  Scale,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";

export const industryIcons: Record<string, LucideIcon> = {
  automotive: Car,
  "oil-gas": Flame,
  "accounting-finance": Landmark,
  "construction-engineering": HardHat,
  healthcare: HeartPulse,
  "e-commerce": ShoppingCart,
  legal: Scale,
};
