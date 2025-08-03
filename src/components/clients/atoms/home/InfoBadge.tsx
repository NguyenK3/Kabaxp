import { Info } from "lucide-react";

interface InfoBadgeProps {
  text: string;
}

const InfoBadge = ({ text }: InfoBadgeProps) => {
  return (
    <div className="mb-6 flex items-center justify-center gap-2">
      <Info className="h-5 w-5 text-gray-600" />
      <span className="text-gray-600">{text}</span>
    </div>
  );
};

export default InfoBadge;
