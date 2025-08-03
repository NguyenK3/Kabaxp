import { ChevronDown, LucideIcon } from "lucide-react";
import { Button } from "@heroui/react";
import IconWrapper from "@/components/clients/atoms/search/IconWrapper";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavDropdownProps {
  label: string;
  icon?: LucideIcon;
  items: { label: string; href: string }[];
}

const NavDropdown = ({ label, icon, items }: NavDropdownProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="text-text-light text-base font-semibold hover:text-black"
        >
          {icon && (
            <IconWrapper
              icon={icon}
              className="mr-2 h-4 w-4"
            />
          )}{" "}
          {label} <ChevronDown className="ml-1 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="text-text-light border-2 border-amber-50 bg-white"
      >
        {items.map((item, index) => (
          <DropdownMenuItem
            key={index}
            className="hover:bg-gray-300"
          >
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NavDropdown;
