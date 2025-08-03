"use client";

import SectionIntro from "@/components/clients/molecules/home/SectionIntro";
import SectionCompany from "@/components/clients/molecules/home/SectionCompany";
import TimeLineItems from "@/components/clients/molecules/home/TimeLineItems";
import SectionLogo from "@/components/clients/molecules/home/SectionLogo";
import PricingPage from "@/components/clients/organisms/home/PricePage";
import IntegrationsSection from "@/components/clients/organisms/home/IntegrationsSection";

const TimeLine = () => {
  const timelineData = [
    {
      label: "Project Kickoff",
      active: true,
    },
    {
      label: "Development",
      active: false,
    },
    {
      label: "Testing",
      active: false,
    },
    {
      label: "Deployment",
      active: false,
    },
  ];

  return (
    <div className="relative z-20 mt-[45%] w-full">
      <div className={"relative"}>
        <SectionIntro />
        <div className="absolute right-0 top-0 z-30">
          <div className="rounded-xl p-8">
            <div className="relative">
              {timelineData.map((item, index) => (
                <TimeLineItems
                  key={index}
                  label={item.label}
                  active={item.active}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <SectionCompany />
      <SectionLogo />
      <PricingPage />
      <IntegrationsSection />
    </div>
  );
};

export default TimeLine;
