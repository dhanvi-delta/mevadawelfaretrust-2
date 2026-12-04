import { HandCoins, Handshake, HeartHandshake, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { RuleChange } from "@/data/ruleChanges";

export const ruleChangeIcons: Record<RuleChange["id"], LucideIcon> = {
  "death-aid": HandCoins,
  "membership-fee": Layers,
  "bhaichara-fund": Handshake,
  "widow-aid": HeartHandshake,
};
