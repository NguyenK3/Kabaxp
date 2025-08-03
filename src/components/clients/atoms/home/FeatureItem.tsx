import { Check } from "lucide-react";

interface FeatureItemProps {
  text: string;
}

const FeatureItem = ({ text }: FeatureItemProps) => {
  return (
    <li className="flex items-start gap-3">
      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
      <span className="text-gray-600">{text}</span>
    </li>
  );
};

export default FeatureItem;
