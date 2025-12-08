"use client";

import { useEffect, useState } from "react";
import {
  CompanyBackend,
  CompanyReviewBackend,
  CompanyReviewsData,
  CompanyUI,
  PartnerItemUI,
  TeamMemberUI,
} from "@/components/clients/company/company";
import { Tab, Tabs } from "@heroui/react";
import { CompanySuggestInput } from "@/components/clients/company/CompanySuggestInput";
import { ButtonCompany } from "@/components/clients/company/ButtonCompany";
import { HomeCompany } from "@/components/clients/company/HomeCompany";
import { AboutCompany } from "@/components/clients/company/AboutCompany";
import { api } from "@/components/clients/company/api";
import { Plus } from "lucide-react";
import {
  buildReviewsData,
  CompanyAboutUI,
  toAboutUIFromBE,
  toFullCompanyUI,
  toLeadershipTeamUI,
  toPartnersUI,
  toUICompany,
} from "@/components/clients/company/mappers";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { JobPostsList } from "@/components/clients/company/JobPostsList";

export function CompanyId({
  id,
  nameFallback,
}: {
  id: number;
  nameFallback?: string;
}) {
  const nameTabs = ["Trang chủ", "Giới thiệu", "Tin tuyển dụng"] as const;
  const [selected, setSelected] = useState<(typeof nameTabs)[number]>(
    nameTabs[0]
  );
  const [companyUI, setCompanyUI] = useState<CompanyUI | null>(null);
  const [reviewsData, setReviewsData] = useState<CompanyReviewsData | null>(
    null
  );
  const [leaders, setLeaders] = useState<TeamMemberUI[]>([]);
  const [partners, setPartners] = useState<PartnerItemUI[]>([]);
  const [aboutUI, setAboutUI] = useState<CompanyAboutUI | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setError(null);
        const be: CompanyBackend = await api.getCompany(id);
        if (!mounted) return;
        setCompanyUI(toUICompany(be));
        setAboutUI(toAboutUIFromBE(be));
      } catch (e: any) {
        if (!mounted) return;
        setError(e?.message || "Load company failed");
      }
    })();
    (async () => {
      try {
        const rawReviews: CompanyReviewBackend[] =
          await api.getCompanyReviews(id);
        if (!mounted) return;
        setReviewsData(buildReviewsData(rawReviews));
      } catch (err) {
        console.warn("Fetch reviews failed", err);
        if (!mounted) return;
        // fallback an toàn để UI vẫn render
        setReviewsData({
          averageRating: 0,
          totalReviews: 0,
          ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
          reviews: [],
        });
      }
    })();
    (async () => {
      try {
        const employees = await api.listCompanyEmployees(id);
        if (!mounted) return;
        setLeaders(toLeadershipTeamUI(employees));
      } catch (e) {
        console.warn("Fetch leadership failed", e);
        if (!mounted) return;
        setLeaders([]);
      }
      return () => {
        mounted = false;
      };
    })();
    (async () => {
      try {
        const raw = await api.listCompanyPartners(id);
        if (!mounted) return;
        setPartners(toPartnersUI(raw));
      } catch (e) {
        console.warn("Fetch partners failed", e);
        if (!mounted) return;
        setPartners([]);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  const displayName = companyUI?.name || nameFallback || "—";

  return (
    <div>
      <div
        className={"bg-company w-full"}
        style={{
          ["--banner-url" as any]: `url("${companyUI?.bannerCompany}")`,
        }}
      />
      <div
        className={
          "container mx-auto mt-5 flex w-[75%] flex-row items-center justify-between"
        }
      >
        <div className={"flex flex-row items-center gap-3"}>
          <div>
            <Avatar className={"h-30 w-30 border-2 border-gray-50"}>
              <AvatarImage
                src={companyUI?.logoCompany || "/placeholder-company.png"}
                alt={companyUI?.name}
              />
            </Avatar>
          </div>
          <div className={"fonts-bold py-5 text-4xl uppercase"}>
            <h2>{displayName}</h2>
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
          </div>
        </div>

        {/*<div className="flex items-center gap-3">*/}
        {/*  <div className="w-64">*/}
        {/*    <CompanySuggestInput*/}
        {/*      onSelectAction={(cid) => {*/}
        {/*        window.location.href = `/company/${cid}`;*/}
        {/*      }}*/}
        {/*    />*/}
        {/*  </div>*/}
        {/*  <ButtonCompany*/}
        {/*    nameButton={"Theo dõi công ty"}*/}
        {/*    iconPrevious={Plus}*/}
        {/*  />*/}
        {/*</div>*/}
      </div>

      <Tabs
        defaultSelectedKey={nameTabs[0]}
        aria-label={"Options"}
        variant={"underlined"}
        fullWidth={true}
        onSelectionChange={(k) => setSelected(k as any)}
        classNames={{
          cursor: "bg-red-500 h-0.5",
          tabList: "py-3 shadow-sm w-[75%] mx-auto",
          tab: "text-pink-500 max-w-fit w-max hover:text-red-300 text-xl fonts-semibold",
          tabContent: "group-data-[selected=true]:text-red-500",
        }}
      >
        {nameTabs.map((tab) => (
          <Tab
            key={tab}
            title={tab}
          >
            <div className={"bg-white"}>
              {tab === nameTabs[0] && companyUI && (
                <HomeCompany company={toFullCompanyUI(companyUI)} />
              )}
              {tab === nameTabs[1] &&
                (aboutUI ? (
                  <AboutCompany
                    about={aboutUI}
                    companyId={id}
                    companyName={displayName}
                    reviewsData={reviewsData || undefined}
                    leadershipTeam={leaders}
                    partners={partners}
                  />
                ) : (
                  <div className="p-6 text-sm opacity-60">Đang tải...</div>
                ))}
              {tab === nameTabs[2] && (
                <div className="p-6 text-sm opacity-60">
                  <JobPostsList companyId={id} />
                </div>
              )}
            </div>
          </Tab>
        ))}
      </Tabs>
    </div>
  );
}
