import { MessageSquare } from "lucide-react";

interface TestimonialBadgeProps {
  text: string;
}

const TestimonialBadge = ({ text }: TestimonialBadgeProps) => {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-green-600/20 px-3 py-1 text-sm font-medium text-green-400">
      <MessageSquare className="h-4 w-4" />
      <span>{text}</span>
    </div>
  );
};

export default TestimonialBadge;
