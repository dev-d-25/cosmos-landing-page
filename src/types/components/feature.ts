import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export type FeatureCardProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  asset?: ReactNode;
};
