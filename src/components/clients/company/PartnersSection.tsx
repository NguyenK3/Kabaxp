import { SectionHeading } from "@/components/clients/company/SectionHeading";
import { Image } from "@heroui/react";
import { PartnerItemUI } from "@/components/clients/company/company";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

interface PartnersSectionProps {
  partnerBrands: PartnerItemUI[];
  companyName: string | undefined;
}

export const PartnersSection = ({
  partnerBrands,
  companyName,
}: PartnersSectionProps) => {
  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Đối tác của chúng tôi"
          subtitle={`${companyName} tự hào hợp tác với các thương hiệu hàng đầu trong ngành`}
          className="animate-fade-in-up"
        />
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6">
          {partnerBrands.map((brand, index) => (
            <div
              key={index}
              className="animate-fade-in-up group flex items-center justify-center rounded-lg bg-gray-50 p-4 shadow-sm transition-shadow duration-200 hover:shadow-md"
              style={{ animationDelay: `${index * 50 + 200}ms` }}
            >
              <Avatar>
                <AvatarImage
                  src={`${brand.logoUrl}`}
                  alt={brand.name}
                  width={120}
                  height={60}
                  className="h-auto max-w-full object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                />
              </Avatar>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
