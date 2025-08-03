import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import { TagIcon } from "lucide-react";

interface JobTagProps {
  text: string;
  className?: string;
}

const JobTag = ({ text, className }: JobTagProps) => {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-white py-0.5 text-xs text-black ${className}`}
    >
      <IconWrapper
        icon={TagIcon}
        className="mr-1 h-3 w-3"
      />{" "}
      {text}
    </span>
  );
};

export default JobTag;
