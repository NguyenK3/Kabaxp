import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2, Users, Calendar, Star } from "lucide-react";
import { SectionHeading } from "@/components/clients/atoms/company/SectionHeading";

interface AboutHeroProps {
  companyInfo: {
    name: string;
    logo?: string;
    overview: string;
    industry: string;
    size: string;
    yearsInBusiness: number;
  };
  companyReviews: {
    averageRating: number;
    totalReviews: number;
  };
}

export const AboutCompanyHero = ({
  companyInfo,
  companyReviews,
}: AboutHeroProps) => {
  return (
    <div className="animate-fade-in-up bg-gradient-to-r from-gray-100 to-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionHeading
            title={companyInfo.name}
            subtitle={companyInfo.overview}
            align="center"
            className="mb-6"
          />

          <div className="mb-8 flex flex-wrap items-center justify-center gap-6 text-base text-gray-600">
            <div className="flex items-center">
              <Building2 className="mr-2 h-5 w-5 text-red-600" />
              {companyInfo.industry}
            </div>
            <div className="flex items-center">
              <Users className="mr-2 h-5 w-5 text-red-600" />
              {companyInfo.size} nhân viên
            </div>
            <div className="flex items-center">
              <Calendar className="mr-2 h-5 w-5 text-red-600" />
              {companyInfo.yearsInBusiness} năm hoạt động
            </div>
            <div className="flex items-center">
              <Star className="mr-2 h-5 w-5 fill-current text-yellow-400" />
              {companyReviews.averageRating} ({companyReviews.totalReviews} đánh
              giá)
            </div>
          </div>
          <Button
            className="bg-red-600 px-8 py-3 text-lg text-white shadow-md transition-shadow duration-200 hover:bg-red-700 hover:shadow-lg"
            asChild
          >
            <Link href="/jobs">Xem việc làm</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
