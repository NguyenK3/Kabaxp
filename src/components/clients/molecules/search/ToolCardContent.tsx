import { ChevronRight, LucideIcon } from "lucide-react";
import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import { Button } from "@heroui/react";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";

interface ToolCardContentProps {
  icon: LucideIcon;
  name: string;
  description: string;
}

const ToolCardContent = ({
  icon: Icon,
  name,
  description,
}: ToolCardContentProps) => {
  return (
    <>
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white text-black">
        <IconWrapper
          icon={Icon}
          className="h-8 w-8"
        />
      </div>
      <TextDisplay
        as="h3"
        className="text-text-light mb-2 w-full truncate text-lg font-semibold"
      >
        {name}
      </TextDisplay>
      <TextDisplay
        as="p"
        className="text-text-muted mb-4 w-full truncate text-sm"
      >
        {description}
      </TextDisplay>
      <Button
        variant="ghost"
        className="font-semibold text-black hover:text-orange-500 hover:underline"
      >
        Explore Now{" "}
        <IconWrapper
          icon={ChevronRight}
          className="ml-1 h-4 w-4"
        />
      </Button>
    </>
  );
};

export default ToolCardContent;
