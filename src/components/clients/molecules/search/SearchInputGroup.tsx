import { Search } from "lucide-react";
import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import { Input } from "@heroui/react";

interface SearchInputGroupProps {
  placeholder: string;
  className?: string;
}

const SearchInputGroup = ({
  placeholder,
  className,
}: SearchInputGroupProps) => {
  return (
    <div className={`relative ${className}`}>
      <IconWrapper
        icon={Search}
        className="text-text-muted absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2"
      />
      <Input
        type="text"
        placeholder={placeholder}
        className="text-text-light focus:ring-accent-teal w-full rounded-full border-none bg-white py-2 pl-10 pr-4 focus:ring-2"
      />
    </div>
  );
};

export default SearchInputGroup;
