"use client"

import SectionIntro from "@/components/clients/molecules/SectionIntro";
import SectionCompany from "@/components/clients/molecules/SectionCompany";
import TimeLineItems from "@/components/clients/molecules/TimeLineItems";
import SectionLogo from "@/components/clients/molecules/SectionLogo";
import PricingPage from "@/components/clients/organisms/PricePage";
import IntegrationsSection from "@/components/clients/organisms/IntegrationsSection";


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
    ]

    return (
        <div className="w-full relative z-20 mt-[45%]">
            <div className={"relative"}>
                <SectionIntro/>
                <div className="absolute z-30 right-0 top-0">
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
            <SectionCompany/>
            <SectionLogo/>
            <PricingPage/>
            <IntegrationsSection/>
        </div>
    )
}

export default TimeLine