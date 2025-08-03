import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin } from "lucide-react";

interface LocationSelectGroupProps {
  placeholder: string;
  options: { value: string; label: string }[];
  className?: string;
}

const LocationSelectGroup = ({
  placeholder,
  options,
  className,
}: LocationSelectGroupProps) => {
  return (
    <div className={`relative ${className} items-center`}>
      <IconWrapper
        icon={MapPin}
        className="text-text-muted absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2"
      />
      <Select>
        <SelectTrigger className="text-text-light focus:ring-accent-teal w-full rounded-full border-2 border-amber-50 bg-white py-2 pl-10 pr-4 shadow-sm focus:ring-0">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="text-text-light border-2 border-amber-50 shadow-sm">
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default LocationSelectGroup;
