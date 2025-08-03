import LogoDisplay from "@/components/clients/atoms/search/LogoDisplay";
import TextDisplay from "@/components/clients/atoms/search/TextDisplay";

interface CompanyInfoDisplayProps {
  logoSrc: string;
  companyName: string;
  jobTitle: string;
  jobLocation?: string;
}

const CompanyInfoDisplay = ({
  logoSrc,
  companyName,
  jobTitle,
  jobLocation,
}: CompanyInfoDisplayProps) => {
  return (
    <div className="mb-4 flex w-full items-center gap-3">
      <LogoDisplay
        src={logoSrc || "/placeholder.svg"}
        // alt={`${companyName} logo`}
        width={48}
        height={48}
        className="h-12 w-12 rounded-full bg-white object-contain p-1"
      />
      <div>
        <TextDisplay
          as="h3"
          className="text-text-light truncate text-lg font-semibold"
        >
          {jobTitle}
        </TextDisplay>
        <TextDisplay
          as="p"
          className="text-text-muted text-sm"
        >
          {companyName} - {jobLocation}
        </TextDisplay>
      </div>
    </div>
  );
};

export default CompanyInfoDisplay;
