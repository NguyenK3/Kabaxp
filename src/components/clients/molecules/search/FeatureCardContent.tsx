import { ChevronRight, LucideIcon } from "lucide-react";
import { Button, Image } from "@heroui/react";
import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";

interface FeatureCardContentProps {
  title: string;
  description: string;
  linkText: string;
  icon?: LucideIcon;
  imageSrc?: string;
}

const FeatureCardContent = ({
  title,
  description,
  linkText,
  icon: Icon,
  imageSrc,
}: FeatureCardContentProps) => {
  return (
    <>
      {imageSrc && (
        <Image
          src={imageSrc || "/placeholder.svg"}
          // alt={title}
          width={150}
          height={150}
          className="mb-4 h-36 w-36 rounded-lg bg-white object-contain p-2 md:mb-0 md:mr-6"
        />
      )}
      {Icon && !imageSrc && (
        <div className="mb-4 flex h-36 w-36 items-center justify-center rounded-lg bg-white p-2 md:mb-0 md:mr-6">
          <IconWrapper
            icon={Icon}
            className="h-24 w-24 text-black"
          />
        </div>
      )}
      <div>
        <TextDisplay
          as="h3"
          className="text-text-light mb-2 text-xl font-semibold"
        >
          {title}
        </TextDisplay>
        <TextDisplay
          as="p"
          className="text-text-muted mb-4"
        >
          {description}
        </TextDisplay>
        <Button
          variant="ghost"
          className="font-semibold text-black hover:text-orange-600 hover:underline"
        >
          {linkText}{" "}
          <IconWrapper
            icon={ChevronRight}
            className="ml-1 h-4 w-4"
          />
        </Button>
      </div>
    </>
  );
};

export default FeatureCardContent;
