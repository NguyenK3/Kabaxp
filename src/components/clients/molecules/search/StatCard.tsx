import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import { Image } from "@heroui/react";

interface StatCardProps {
  value: string;
  description: string;
  iconSrc?: string;
  className?: string;
}

const StatCard = ({
  value,
  description,
  iconSrc,
  className,
}: StatCardProps) => {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {iconSrc && (
        <Image
          src={iconSrc || "/placeholder.svg"}
          // alt="icon"
          width={60}
          height={60}
          className="mb-2 h-16 w-16"
        />
      )}
      <TextDisplay
        as="div"
        className="text-3xl font-bold text-black"
      >
        {value}
      </TextDisplay>
      <TextDisplay
        as="div"
        className="text-text-muted text-sm"
      >
        {description}
      </TextDisplay>
    </div>
  );
};

export default StatCard;
