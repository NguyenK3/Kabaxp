import { Card, Image } from "@heroui/react";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";

interface EcosystemProductCardProps {
  name: string;
  description: string;
  image: string;
}

const EcosystemProductCard = ({
  name,
  description,
  image,
}: EcosystemProductCardProps) => {
  return (
    <Card className="flex flex-col items-center border-2 border-amber-50 bg-white p-6 text-center shadow-md transition-colors duration-300 hover:bg-gray-50">
      <Image
        src={image || "/placeholder.svg"}
        // alt={name}
        width={100}
        height={100}
        className="mb-4 h-24 w-24 rounded-full bg-white object-contain p-2"
      />
      <TextDisplay
        as="h3"
        className="text-text-light mb-2 text-xl font-semibold text-blue-500"
      >
        {name}
      </TextDisplay>
      <TextDisplay
        as="p"
        className="text-text-muted text-sm italic"
      >
        {description}
      </TextDisplay>
    </Card>
  );
};

export default EcosystemProductCard;
