// import { Award, Target, Lightbulb } from "lucide-react";
//
// import { AboutCompanyHero } from "@/components/clients/molecules/company/AboutCompanyHero";
// import HeaderSearch from "@/components/shared/HeaderSearch";
// import { ContactInfoCompany } from "@/components/clients/molecules/company/ContactInfoCompany";
// import { CompanyGallerySection } from "@/components/clients/molecules/company/CompanyGallerySection";
// import { LeadershipTeamSection } from "@/components/clients/molecules/company/LeadershipTeamSection";
// import { PartnersSection } from "@/components/clients/molecules/company/PartnersSection";
// import { CompanyReviewsSection } from "@/components/clients/molecules/company/CompanyReviewsSection";
// import { CompanyInfoSection } from "@/components/clients/molecules/company/CompanyInfoSection";
// import { CompanyValuesSection } from "@/components/clients/molecules/company/CompanyValuesSection";
//
// // Data from Companies table
// const companyInfo = {
//   id: 1,
//   name: "CÔNG TY TNHH C-STORE VIỆT NAM",
//   emailCompany: "hr@c-store.vn",
//   typeCompany: "TNHH",
//   industryCompany: "Mỹ phẩm & Chăm sóc sức khỏe",
//   sizeCompany: 75,
//   location: {
//     address: "Tầng 3, Tòa nhà The Gold 6B Phạm Văn Đồng, Phường 2, Quận Gò Vấp",
//     city: "Hồ Chí Minh",
//     country: "Việt Nam",
//     coordinates: { lat: 10.83307939228499, lng: 106.6899781147186 },
//   },
//   overviewCompany:
//     "C-Store là công ty hàng đầu trong lĩnh vực phân phối và bán lẻ mỹ phẩm, chăm sóc sức khỏe và làm đẹp tại Việt Nam.",
//   imageCompany: {
//     logo: "/placeholder.svg?height=80&width=80",
//     banner: "/placeholder.svg?height=400&width=800",
//     gallery: [
//       "/placeholder.svg?height=300&width=400",
//       "/placeholder.svg?height=300&width=400",
//       "/placeholder.svg?height=300&width=400",
//       "/placeholder.svg?height=300&width=400",
//       "/placeholder.svg?height=300&width=400",
//       "/placeholder.svg?height=300&width=400",
//     ],
//   },
//   descriptionCompany: `
//     Được thành lập vào năm 2017, C-Store đã không ngừng phát triển và mở rộng quy mô hoạt động,
//     trở thành đối tác tin cậy của nhiều thương hiệu nổi tiếng trong và ngoài nước.
//
//     Với phương châm "Trendy & Elegant", C-Store luôn hướng đến việc mang lại những sản phẩm chất lượng cao,
//     xu hướng mới nhất và dịch vụ tốt nhất cho khách hàng. Chúng tôi tin rằng vẻ đẹp không chỉ là bề ngoài
//     mà còn là sự tự tin và phong cách sống tích cực.
//
//     Công ty hiện có đội ngũ nhân viên trẻ trung, năng động và chuyên nghiệp, luôn sẵn sàng học hỏi
//     và phát triển cùng với sự phát triển của công ty.
//   `,
//   summaryCompany: "Trendy & Elegant - Mỹ phẩm chất lượng cao",
//   link: "https://c-store.vn",
//   addedDate: "2017-01-01T00:00:00Z",
//   updatedDate: "2024-01-01T00:00:00Z",
// };
//
// // Data from CompanyReviews table
// const companyReviews = {
//   averageRating: 4.5,
//   totalReviews: 28,
//   ratingDistribution: {
//     5: 15,
//     4: 8,
//     3: 3,
//     2: 1,
//     1: 1,
//   },
//   reviews: [
//     {
//       id: 1,
//       companyId: 1,
//       reviewerId: 10,
//       rating: 5,
//       title: "Môi trường làm việc tuyệt vời",
//       content:
//         "Công ty có văn hóa làm việc tích cực, đồng nghiệp thân thiện và hỗ trợ lẫn nhau. Cơ hội học hỏi và phát triển rất tốt.",
//       createdAt: "2024-01-15T00:00:00Z",
//       status: "approved",
//       reviewer: {
//         displayName: "Nguyễn Văn A",
//         role: "Marketing Executive",
//       },
//     },
//     {
//       id: 2,
//       companyId: 1,
//       reviewerId: 11,
//       rating: 4,
//       title: "Công ty có tiềm năng phát triển",
//       content:
//         "Sản phẩm đa dạng, thị trường rộng lớn. Lãnh đạo quan tâm đến nhân viên và có tầm nhìn dài hạn.",
//       createdAt: "2024-01-10T00:00:00Z",
//       status: "approved",
//       reviewer: {
//         displayName: "Trần Thị B",
//         role: "Sales Manager",
//       },
//     },
//     {
//       id: 3,
//       companyId: 1,
//       reviewerId: 12,
//       rating: 5,
//       title: "Chế độ đãi ngộ tốt",
//       content:
//         "Lương thưởng hợp lý, có nhiều chế độ phúc lợi cho nhân viên. Môi trường làm việc chuyên nghiệp.",
//       createdAt: "2024-01-05T00:00:00Z",
//       status: "approved",
//       reviewer: {
//         displayName: "Lê Văn C",
//         role: "HR Specialist",
//       },
//     },
//   ],
// };
//
// // Data from EmployeeCompany + Users tables (JOIN)
// const companyEmployees = [
//   {
//     userId: 1,
//     companyId: 1,
//     roleInCompany: "CEO & Founder",
//     user: {
//       displayName: "Nguyễn Minh Đức",
//       imagePersonal: "/placeholder.svg?height=60&width=60",
//       summaryPersonal: "15 năm kinh nghiệm trong ngành mỹ phẩm",
//     },
//   },
//   {
//     userId: 2,
//     companyId: 1,
//     roleInCompany: "Marketing Director",
//     user: {
//       displayName: "Trần Thị Lan",
//       imagePersonal: "/placeholder.svg?height=60&width=60",
//       summaryPersonal: "10 năm kinh nghiệm marketing trong ngành FMCG",
//     },
//   },
//   {
//     userId: 3,
//     companyId: 1,
//     roleInCompany: "Sales Manager",
//     user: {
//       displayName: "Lê Văn Hùng",
//       imagePersonal: "/placeholder.svg?height=60&width=60",
//       summaryPersonal: "8 năm kinh nghiệm quản lý bán hàng",
//     },
//   },
// ];
//
// // Company values and culture (could be stored in a separate table or as part of Companies.descriptionCompany)
// const companyValues = [
//   {
//     icon: Target,
//     title: "Chất lượng",
//     description:
//       "Cam kết mang đến những sản phẩm chất lượng cao nhất, được kiểm định nghiêm ngặt và đáp ứng tiêu chuẩn quốc tế.",
//     color: "blue",
//   },
//   {
//     icon: Lightbulb,
//     title: "Sáng tạo",
//     description:
//       "Không ngừng đổi mới và sáng tạo trong việc phát triển sản phẩm, dịch vụ để đáp ứng nhu cầu ngày càng cao của khách hàng.",
//     color: "green",
//   },
//   {
//     icon: Award,
//     title: "Uy tín",
//     description:
//       "Xây dựng và duy trì uy tín thương hiệu thông qua việc cung cấp dịch vụ chuyên nghiệp và đáng tin cậy.",
//     color: "purple",
//   },
// ];
//
// // Partner brands (could be stored in a separate Partners table)
// const partnerBrands = [
//   "Innisfree",
//   "Derma",
//   "DIY",
//   "Maybelline",
//   "L'Oreal",
//   "Nivea",
//   "Olay",
//   "Pond's",
//   "Sunsilk",
//   "Clear",
//   "Dove",
//   "Vaseline",
// ];
//
// export const AboutCompany = () => {
//   const companyStats = {
//     foundedYear: new Date(companyInfo.addedDate).getFullYear(),
//     employeeCount: `${Math.floor(companyInfo.sizeCompany / 25) * 25}-${Math.ceil(companyInfo.sizeCompany / 25) * 25}`,
//     openPositions: 26, // This would be COUNT from JobPosts where status = 'active'
//     yearsInBusiness:
//       new Date().getFullYear() - new Date(companyInfo.addedDate).getFullYear(),
//     averageRating: companyReviews.averageRating,
//   };
//
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div>
//         <AboutCompanyHero
//           companyInfo={{
//             name: companyInfo.name,
//             logo: companyInfo.imageCompany.logo,
//             overview: companyInfo.overviewCompany,
//             industry: companyInfo.industryCompany,
//             size: companyStats.employeeCount,
//             yearsInBusiness: companyStats.yearsInBusiness,
//           }}
//           companyReviews={{
//             averageRating: companyReviews.averageRating,
//             totalReviews: companyReviews.totalReviews,
//           }}
//         />
//         <CompanyInfoSection
//           companyStats={companyStats}
//           description={companyInfo.descriptionCompany}
//         />
//         <CompanyValuesSection values={companyValues} />
//         <LeadershipTeamSection
//           teamMembers={companyEmployees.map((emp) => ({ ...emp.user, ...emp }))}
//         />
//         <CompanyReviewsSection reviewsData={companyReviews} />
//         <PartnersSection partnerBrands={partnerBrands} />
//         <CompanyGallerySection
//           images={companyInfo.imageCompany.gallery}
//           companyName={companyInfo.name}
//         />
//         <ContactInfoCompany
//           companyName={companyInfo.name}
//           email={companyInfo.emailCompany}
//           phone="0904878527" // Mock phone number
//           address={companyInfo.location.address}
//           city={companyInfo.location.city}
//           country={companyInfo.location.country}
//           websiteLink={companyInfo.link}
//         />
//       </div>
//     </div>
//   );
// };

"use client";

import { Award, Target, Lightbulb } from "lucide-react";

import { AboutCompanyHero } from "@/components/clients/company/AboutCompanyHero";
import { ContactInfoCompany } from "@/components/clients/company/ContactInfoCompany";
import { CompanyGallerySection } from "@/components/clients/company/CompanyGallerySection";
import { LeadershipTeamSection } from "@/components/clients/company/LeadershipTeamSection";
import { PartnersSection } from "@/components/clients/company/PartnersSection";
import { CompanyReviewsSection } from "@/components/clients/company/CompanyReviewsSection";
import { CompanyInfoSection } from "@/components/clients/company/CompanyInfoSection";
import { CompanyValuesSection } from "@/components/clients/company/CompanyValuesSection";
import type { CompanyAboutUI } from "@/components/clients/company/mappers";
import {
  CompanyReviewsData,
  PartnerItemUI,
  TeamMemberUI,
} from "@/components/clients/company/company";
import { useState } from "react";

/**
 * Dữ liệu từ backend (đã map sẵn ở mappers.ts → CompanyAboutUI):
 * overview, description, summary, industry, sizeLabel, email, website, logo, foundedYear
 * Giữ nguyên layout/UI, thay mock bằng dữ liệu thực.
 */
export function AboutCompany({
  about,
  companyId,
  companyName, // optional: nếu caller truyền tên công ty (đề xuất từ CompanyId)
  reviewsData,
  leadershipTeam,
  partners,
}: {
  about: CompanyAboutUI;
  companyId: number;
  companyName?: string;
  reviewsData?: CompanyReviewsData;
  leadershipTeam?: TeamMemberUI[];
  partners: PartnerItemUI[];
}) {
  const name = companyName ?? "—";

  // Stats cho UI (giữ format cũ)
  const foundedYear = about.foundedYear ?? new Date().getFullYear();
  const yearsInBusiness = Math.max(0, new Date().getFullYear() - foundedYear);
  const employeeCount = about.sizeLabel ?? "—";

  // Placeholder cho các section chưa nối BE (giữ nguyên UI)
  const companyReviews: CompanyReviewsData = reviewsData ?? {
    averageRating: 0,
    totalReviews: 0,
    ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
    reviews: [],
  };

  const companyEmployees = leadershipTeam ?? [
    {
      userId: 1,
      roleInCompany: "CEO & Founder",
      displayName: "Nguyễn Minh Đức",
      imagePersonal: "/placeholder.svg?height=60&width=60",
      summaryPersonal: "15 năm kinh nghiệm trong ngành mỹ phẩm",
    },
  ];

  const companyValues = [
    {
      icon: Target,
      title: "Chất lượng",
      description:
        "Cam kết mang đến sản phẩm đạt tiêu chuẩn cao, được kiểm định nghiêm ngặt.",
      color: "blue",
    },
    {
      icon: Lightbulb,
      title: "Sáng tạo",
      description:
        "Không ngừng đổi mới trong sản phẩm & dịch vụ để đáp ứng nhu cầu khách hàng.",
      color: "green",
    },
    {
      icon: Award,
      title: "Uy tín",
      description:
        "Duy trì uy tín qua chất lượng dịch vụ chuyên nghiệp và đáng tin cậy.",
      color: "purple",
    },
  ];

  const partnerBrands = [
    "Innisfree",
    "Derma",
    "DIY",
    "Maybelline",
    "L'Oreal",
    "Nivea",
    "Olay",
    "Pond's",
    "Sunsilk",
    "Clear",
    "Dove",
    "Vaseline",
  ];

  const galleryImages = Array.from(
    { length: 5 },
    (_, i) =>
      about.imageCompany?.[i] ??
      `/placeholder.svg?height=300&width=400&idx=${i + 1}`
  );

  const companyStats = {
    foundedYear,
    employeeCount,
    openPositions: 26, // TODO: thay bằng COUNT(JobPosts WHERE status='active') nếu có
    yearsInBusiness,
    averageRating: companyReviews.averageRating,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div>
        <AboutCompanyHero
          companyInfo={{
            name,
            logo: about.logoCompany ?? "/placeholder.svg?height=80&width=80",
            overview: about.overview,
            industry: about.industry,
            size: employeeCount,
            yearsInBusiness,
          }}
          companyReviews={{
            averageRating: companyReviews.averageRating,
            totalReviews: companyReviews.totalReviews,
          }}
        />

        <CompanyInfoSection
          companyStats={companyStats}
          description={about.description}
        />

        <CompanyValuesSection values={companyValues} />

        <LeadershipTeamSection
          companyName={companyName}
          teamMembers={companyEmployees.map((emp: any) => ({
            ...emp.user,
            ...emp,
          }))}
        />

        <CompanyReviewsSection
          companyId={companyId}
          reviewsData={companyReviews}
          companyName={companyName}
        />

        <PartnersSection
          partnerBrands={partners}
          companyName={companyName}
        />

        <CompanyGallerySection
          images={galleryImages}
          companyName={name}
        />

        <ContactInfoCompany
          companyName={name}
          email={about.email}
          phone="" // placeholder nếu chưa có từ backend
          address={about.location} // placeholder nếu chưa có
          websiteLink={about.website}
        />
      </div>
    </div>
  );
}
