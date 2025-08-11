import { CircleChevronRight, SearchIcon } from "lucide-react";
import { Input } from "@heroui/react";
import { ButtonCompany } from "@/components/clients/atoms/company/ButtonCompany";
import { CompanyJobs } from "@/components/clients/molecules/company/CompanyJobs";
import { JobCard } from "@/components/clients/molecules/company/JobCard";

export const ApplyCompany = () => {
  return (
    <div className={"w-full"}>
      <h3 className={"p-4 text-2xl font-bold text-black"}>Tin tuyển dụng</h3>
      <div className={"container mx-auto flex w-11/12 flex-col gap-3 gap-y-2"}>
        <div className={"flex w-full gap-3"}>
          <Input
            classNames={{
              base: "flex-1 border-2 border-gray-300 rounded-3xl shadow-sm",
              innerWrapper: "flex items-center space-x-2",
              input: "text-small",
              inputWrapper: "",
            }}
            placeholder="Tìm kiếm công việc, vị trí ứng tuyển..."
            size="md"
            startContent={
              <SearchIcon
                size={25}
                className={"text-gray-500"}
              />
            }
            type="search"
          />
          <ButtonCompany nameButton={"Tìm kiếm"} />
        </div>
        <div className={"my-2"}>
          <CompanyJobs />
        </div>
        <div>
          <JobCard />
        </div>
        <div className={"mb-5 mt-3 flex items-center justify-center"}>
          <ButtonCompany
            nameButton={"Xem Thêm"}
            iconLater={CircleChevronRight}
          />
        </div>
      </div>
    </div>
  );
};
