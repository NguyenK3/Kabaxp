import { Button } from "@heroui/react";
import { LucideIcon } from "lucide-react";
import React from "react";

interface ButtonCompanyProps {
  nameButton: string;
  iconPrevious?: LucideIcon;
  iconLater?: LucideIcon;
}

export const ButtonCompany = ({
  nameButton,
  iconPrevious: IconPrevious,
  iconLater: IconLater,
}: ButtonCompanyProps) => {
  return (
    <Button className="bg-primary text-primary-foreground hover:bg-primary/80 flex items-center gap-1 rounded-2xl px-4 py-2 font-semibold hover:underline">
      {IconPrevious && (
        <IconPrevious className="text-primary-foreground inline-block h-5 w-5 align-middle" />
      )}
      {nameButton}
      {IconLater && (
        <IconLater className="text-primary-foreground inline-block h-5 w-5 pt-1 align-middle" />
      )}
    </Button>
  );
};
