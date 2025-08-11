import type React from "react";
import { SectionHeading } from "@/components/clients/atoms/company/SectionHeading";
import { ValuePropCard } from "@/components/clients/molecules/company/ValuePropCard";

interface CompanyValuesSectionProps {
  values: {
    icon: React.ElementType;
    title: string;
    description: string;
    color: string;
  }[];
}

export const CompanyValuesSection = ({ values }: CompanyValuesSectionProps) => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Giá trị cốt lõi của chúng tôi"
          subtitle="Những nguyên tắc định hình văn hóa và hoạt động kinh doanh của C-Store"
          className="animate-fade-in-up"
        />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {values.map((value, index) => (
            <ValuePropCard
              key={index}
              icon={value.icon}
              title={value.title}
              description={value.description}
              iconBgColor={`bg-${value.color.split("-")[0]}-100`}
              iconColor={value.color}
              className="animate-fade-in-up"
              animationDelay={`${index * 100 + 200}ms`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
