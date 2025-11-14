import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Selection,
} from "@heroui/react";
import { useMemo, useState } from "react";
import { MapPinHouse } from "lucide-react";

export const CompanyJobs = () => {
  const [selectedKeys, setSelectedKeys] = useState<Selection>(
    new Set(["Hà Nội"])
  );

  const selectedValue = useMemo(
    () => Array.from(selectedKeys).join(", ").replace(/_/g, ""),
    [selectedKeys]
  );

  const locationCompany = [
    "Hà Nội",
    "Hồ Chí Minh",
    "Đà Nẵng",
    "Cần Thơ",
    "Nha Trang",
    "Huế",
    "Vũng Tàu",
  ];

  return (
    <Dropdown>
      <DropdownTrigger>
        <Button
          className="rounded-xl border-2 border-gray-300 px-5 capitalize"
          variant="bordered"
          startContent={
            <MapPinHouse
              size={20}
              className={"text-black"}
            />
          }
        >
          {selectedValue}
        </Button>
      </DropdownTrigger>
      <DropdownMenu
        disallowEmptySelection
        aria-label="Single selection example"
        selectedKeys={selectedKeys}
        selectionMode="single"
        variant="shadow"
        onSelectionChange={setSelectedKeys}
        className={"border-2 border-gray-100 bg-white shadow-md"}
      >
        {locationCompany.map((location) => (
          <DropdownItem key={location}>{location}</DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};
