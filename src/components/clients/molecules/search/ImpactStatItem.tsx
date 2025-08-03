import { Image } from "@heroui/react";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";

interface ImpactStatItemProps {
  value: string;
  description: string;
  details: string;
  icon: string;
}

const ImpactStatItem = ({
  value,
  description,
  details,
  icon,
}: ImpactStatItemProps) => {
  return (
    <div className="w-full rounded-lg border-2 border-amber-50 bg-white hover:bg-gray-50 p-6 text-center shadow-md">
      <div className={"mx-auto w-fit"}>
        <Image
          src={icon || "/placeholder.svg"}
          // alt={description}
          width={80}
          height={80}
          className="mb-4 h-20 w-20 object-contain"
        />
      </div>
      <TextDisplay
        as="div"
        className="mb-2 text-4xl font-bold text-red-600"
      >
        {value}
      </TextDisplay>
      <TextDisplay
        as="h3"
        className="text-text-light mb-2 text-lg font-semibold"
      >
        {description}
      </TextDisplay>
      <TextDisplay
        as="p"
        className="text-text-muted text-sm"
      >
        {details}
      </TextDisplay>
    </div>
  );
};

export default ImpactStatItem;
