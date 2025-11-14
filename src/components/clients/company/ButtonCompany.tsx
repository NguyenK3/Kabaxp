import { Button } from "@heroui/react";
import { LucideIcon, LucideProps } from "lucide-react";
import React, { ReactElement, ReactNode } from "react";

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
    <Button
      className={
        "text-shadow-md hover: fonts-semibold flex items-center gap-1 rounded-2xl bg-red-500 py-4 text-white hover:bg-red-300 hover:text-gray-50 hover:underline"
      }
    >
      {IconPrevious && (
        <IconPrevious
          className={"inline-block h-5 w-5 align-middle text-white"}
        />
      )}
      {nameButton}
      {IconLater && (
        <IconLater
          className={"inline-block h-5 w-5 pt-1 align-middle text-white"}
        />
      )}
    </Button>
  );
};
