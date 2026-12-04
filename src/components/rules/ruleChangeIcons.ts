import { HandCoins, Handshake, HeartHandshake, Layers, PiggyBank } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { RuleChange } from "@/data/ruleChanges";

export const ruleChangeIcons: Record<RuleChange["id"], LucideIcon> = {
  "death-aid": HandCoins,
  "membership-fee": Layers,
  "corpus-fund": PiggyBank,
  "bhaichara-fund": Handshake,
  "widow-aid": HeartHandshake,
};
