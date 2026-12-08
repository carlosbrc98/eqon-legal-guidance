import {
  Building2,
  Fingerprint,
  HeartHandshake,
  Plane,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  PI: Fingerprint,
  CO: Building2,
  DT: ShieldCheck,
  MV: Plane,
  DF: HeartHandshake,
};

export function AreaIcon({ prefix, className }: { prefix: string; className?: string }) {
  const Icon = icons[prefix] ?? Building2;
  return <Icon className={cn("size-5", className)} aria-hidden="true" />;
}
