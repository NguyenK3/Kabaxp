import { Image } from "@heroui/react";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";

interface LatestJobListItemProps {
  companyLogo: string;
  title: string;
  company: string;
  location: string;
}

const LatestJobListItem = ({
  companyLogo,
  title,
  company,
  location,
}: LatestJobListItemProps) => {
  return (
    <li className="flex items-start gap-3 rounded-2xl border py-4 hover:bg-gray-50">
      <Image
        src={companyLogo || "/placeholder.svg"}
        // alt={`${company} logo`}
        width={40}
        height={40}
        className="h-10 w-10 rounded-full bg-white object-contain p-1"
      />
      <div>
        <TextDisplay
          as="p"
          className="text-text-light truncate font-semibold"
        >
          {title}
        </TextDisplay>
        <TextDisplay
          as="p"
          className="text-text-muted text-sm"
        >
          {company}
        </TextDisplay>
        <TextDisplay
          as="p"
          className="text-text-muted text-xs"
        >
          {location}
        </TextDisplay>
      </div>
    </li>
  );
};

export default LatestJobListItem;
