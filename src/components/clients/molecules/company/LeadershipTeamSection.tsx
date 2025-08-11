import type React from "react";
import { SectionHeading } from "@/components/clients/atoms/company/SectionHeading";
import { TeamMemberCard } from "@/components/clients/molecules/company/TeamMemberCard";

interface LeadershipTeamSectionProps {
  teamMembers: Array<React.ComponentProps<typeof TeamMemberCard>["member"]>;
}

export const LeadershipTeamSection = ({
  teamMembers,
}: LeadershipTeamSectionProps) => {
  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Ban lãnh đạo"
          subtitle="Gặp gỡ những người dẫn dắt C-Store đến thành công"
          className="animate-fade-in-up"
        />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {teamMembers.map((member, index) => (
            <TeamMemberCard
              key={member.userId}
              member={member}
              className="animate-fade-in-up"
              animationDelay={`${index * 100}ms`}
              // style={{ animationDelay: `${index * 100 + 200}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
