import { Building2, Calendar, Users } from "lucide-react";

interface IconsCompanyProps {
  yearFounded: number | null | undefined;
  scaleCompany: string | undefined;
  industryCompany: string | null | undefined;
}

export const CompanyIcons = ({
  yearFounded,
  scaleCompany,
  industryCompany,
}: IconsCompanyProps) => {
  const companyInfo = [
    {
      label: "Năm thành lập",
      value: yearFounded,
      icon: Calendar,
    },
    {
      label: "Quy mô công ty",
      value: scaleCompany,
      icon: Users,
    },
    {
      label: "Ngành nghề kinh doanh",
      value: industryCompany,
      icon: Building2,
    },
  ];
  return (
    <div className={"flex flex-col justify-between p-3"}>
      {companyInfo.map((info, index) => (
        <div
          key={index}
          className={"flex w-fit items-center gap-4 rounded-md p-2"}
        >
          <info.icon
            size={80}
            className={"bg-[#E9F4EF] p-3 text-pink-500"}
          />
          <div>
            <h6 className={"fonts-semibold text-lg"}>{info.label}</h6>
            <p className={"fonts-semibold text-xl text-red-400"}>
              {info.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
