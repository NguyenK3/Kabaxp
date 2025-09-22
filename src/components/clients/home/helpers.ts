// ==========================
// Helpers
// ==========================
import {
  BriefcaseBusiness,
  Building2,
  Calculator,
  Code2,
  DollarSign,
  GraduationCap,
  Megaphone,
  MessageCircleMore,
  PenSquare,
  Sparkles,
} from "lucide-react";
import { IconType } from "@/components/clients/home/types";

function getIconForLabel(label: string): IconType | null {
  const l = label.toLowerCase();
  if (l.includes("kế toán")) return Calculator;
  if (l.includes("marketing")) return Megaphone;
  if (l.includes("it") || l.includes("lập trình") || l.includes("kỹ sư"))
    return Code2;
  if (l.includes("kinh doanh") || l.includes("bán hàng"))
    return BriefcaseBusiness;
  if (l.includes("ngân hàng")) return DollarSign;
  if (l.includes("giáo dục")) return GraduationCap;
  if (l.includes("thiết kế")) return PenSquare;
  if (l.includes("telesales") || l.includes("chăm sóc khách hàng"))
    return MessageCircleMore;
  if (l.includes("bất động sản")) return Building2;
  return Sparkles;
}

export { getIconForLabel };
