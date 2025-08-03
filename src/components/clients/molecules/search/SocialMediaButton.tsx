import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import { Button } from "@/components/ui/button";
import React from "react";
import { LucideIcon } from "lucide-react";

interface SocialMediaButtonProps {
  icon: LucideIcon;
  label: string;
  href: string;
}

const SocialMediaButton = ({ icon, label, href }: SocialMediaButtonProps) => {
  return (
    <Button
      variant="ghost"
      size="lg"
      className="text-text-muted hover:text-accent-teal rounded-full"
      asChild
    >
      <a
        href={href}
        aria-label={label}
      >
        <IconWrapper
          icon={icon}
          className="h-5 w-5"
        />
      </a>
    </Button>
  );
};

export default SocialMediaButton;
