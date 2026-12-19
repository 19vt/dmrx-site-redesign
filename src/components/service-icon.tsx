import { Zap, Mail, Smartphone, ShieldCheck, ShoppingBag, Gift } from "lucide-react";
export function ServiceIcon({ name, size = 22 }: { name: string; size?: number }) {
  if (name === "mail") return <Mail size={size} />;
  if (name === "phone") return <Smartphone size={size} />;
  if (name === "shield") return <ShieldCheck size={size} />;
  if (name === "bag") return <ShoppingBag size={size} />;
  if (name === "gift") return <Gift size={size} />;
  return <Zap size={size} />;
}
