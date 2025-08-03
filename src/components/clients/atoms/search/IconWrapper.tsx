import { LucideIcon } from "lucide-react";

interface IconWrapperProps {
  icon: LucideIcon;
  className?: string;
}

const IconWrapper = ({ icon: Icon, className }: IconWrapperProps) => {
  return <Icon className={className} />;
};

export default IconWrapper;
