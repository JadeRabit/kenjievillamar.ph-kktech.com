import {
  Code2,
  Headset,
  LayoutTemplate,
  Megaphone,
  Network,
  Paintbrush,
  Search,
  Server,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Portfolio } from "@/lib/portfolio-schema";

export type ServiceIcon = Portfolio["services"]["items"][number]["icon"];

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  paintbrush: Paintbrush,
  users: Users,
  shield: ShieldCheck,
  network: Network,
  server: Server,
  headset: Headset,
  megaphone: Megaphone,
  search: Search,
};
