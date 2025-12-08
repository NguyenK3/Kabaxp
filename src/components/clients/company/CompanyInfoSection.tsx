import { Building2, Users, Calendar, Star } from "lucide-react";
import { SectionHeading } from "@/components/clients/company/SectionHeading";
import { CompanyStatCard } from "@/components/clients/company/CompanyStatCard";

interface CompanyInfoSectionProps {
  companyStats: {
    foundedYear: number;
    employeeCount: string;
    openPositions: number;
    averageRating: number;
  };
  description: string;
}

export const CompanyInfoSection = ({
  companyStats,
  description,
}: CompanyInfoSectionProps) => {
  const stats = [
    {
      icon: Calendar,
      value: companyStats.foundedYear,
      label: "Năm thành lập",
      iconBgColor: "bg-red-100",
      iconColor: "text-red-600",
    },
    {
      icon: Users,
      value: companyStats.employeeCount,
      label: "Quy mô nhân sự",
      iconBgColor: "bg-red-100",
      iconColor: "text-red-600",
    },
    // {
    //   icon: Building2,
    //   value: companyStats.openPositions,
    //   label: "Vị trí tuyển dụng",
    //   iconBgColor: "bg-red-100",
    //   iconColor: "text-red-600",
    // },
    {
      icon: Star,
      value: companyStats.averageRating,
      label: "Đánh giá trung bình",
      iconBgColor: "bg-red-100",
      iconColor: "text-red-600",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Thông tin chi tiết về công ty"
          subtitle="Tìm hiểu sâu hơn về lịch sử, quy mô và những thành tựu của chúng tôi"
          className="animate-fade-in-up"
        />
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <CompanyStatCard
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              iconBgColor={stat.iconBgColor}
              iconColor={stat.iconColor}
              className="animate-fade-in-up"
              animationDelay={`${index * 100 + 200}ms`}
            />
          ))}
        </div>

        {/* Company Description */}
        <div className="prose animate-fade-in-up delay-400 mx-auto max-w-4xl">
          <div className="space-y-4 text-lg leading-relaxed text-gray-700">
            {description.split("\n").map(
              (paragraph, index) =>
                paragraph.trim() && (
                  <p
                    key={index}
                    className="mb-4"
                  >
                    {paragraph.trim()}
                  </p>
                )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
