import { Building2, Users, Briefcase } from "lucide-react";

interface IconsCompanyProps {
  typeCompany: string;
  sizeCompany: string;
  industryCompany: string;
}

export const CompanyIcons = ({
  typeCompany,
  sizeCompany,
  industryCompany,
}: IconsCompanyProps) => {
  const companyInfo = [
    {
      label: "Quy mô công ty",
      value: sizeCompany,
      icon: Users,
    },
    {
      label: "Ngành nghề kinh doanh",
      value: industryCompany,
      icon: Briefcase,
    },
    {
      label: "Loại hình công ty",
      value: typeCompany,
      icon: Building2,
    },
  ];
  return (
    <div className={"flex flex-col justify-between p-3"}>
      {companyInfo.map((info, index) => (
        <div
          key={index}
          className="flex w-fit items-center gap-4 rounded-md p-2"
        >
          <info.icon
            size={80}
            className="bg-secondary text-primary p-3"
          />
          <div>
            <h6 className="text-lg font-semibold">{info.label}</h6>
            <p className="text-primary text-xl font-semibold">{info.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
