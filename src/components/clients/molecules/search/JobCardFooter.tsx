import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import { Button } from "@heroui/react";
import { ChevronRight } from "lucide-react";
import IconWrapper from "@/components/clients/atoms/search/IconWrapper";

interface JobCardFooterProps {
  salary: string;
  location: string;
  showApplyButton?: boolean;
}

const JobCardFooter = ({
  salary,
  location,
  showApplyButton = false,
}: JobCardFooterProps) => {
  return (
    <div className="border-primary-dark mt-auto flex flex-col justify-between border-t pt-4">
      <TextDisplay
        as="p"
        className="text-base font-bold text-red-400"
      >
        {salary}
      </TextDisplay>
      <TextDisplay
        as="p"
        className="text-text-muted text-sm"
      >
        {location}
      </TextDisplay>
      {showApplyButton && (
        <Button
          variant="faded"
          className="mt-4 w-full rounded-full border-orange-300 bg-transparent text-black transition-colors hover:text-orange-500 hover:underline"
        >
          Apply Now{" "}
          <IconWrapper
            icon={ChevronRight}
            className="ml-2 h-4 w-4"
          />
        </Button>
      )}
    </div>
  );
};

export default JobCardFooter;
