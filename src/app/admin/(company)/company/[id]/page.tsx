// import CompanyPublicDetailPage from "@/components/admins/company/CompanyPublicDetailPage";
//
// export default function CompanyAdminPage({
//   searchParams,
// }: {
//   searchParams: { id: string };
// }) {
//   // Next sẽ truyền { id: string } vào params
//   return <CompanyPublicDetailPage params={searchParams} />;
// }
import CompanyPublicDetailPage from "@/components/admins/company/CompanyPublicDetailPage";

export default function CompanyAdminPage({ params }: any) {
  // Next sẽ truyền { id: string } vào params
  return <CompanyPublicDetailPage params={params} />;
}
