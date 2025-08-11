import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Card } from "@heroui/react";
import { CardContent } from "@/components/ui/card";

interface TeamMemberCardProps {
  member: {
    userId: number;
    displayName: string;
    roleInCompany: string;
    imagePersonal?: string;
    summaryPersonal?: string;
  };
  className?: string;
  animationDelay?: string; // Optional for future use
}

export const TeamMemberCard = ({ member, className }: TeamMemberCardProps) => {
  return (
    <Card
      className={cn(
        "group p-6 text-center transition-shadow duration-300 hover:shadow-xl",
        className
      )}
    >
      <CardContent className="pt-6">
        <Avatar className="mx-auto mb-4 h-24 w-24 border-2 border-gray-200 transition-colors duration-300 group-hover:border-red-600">
          <AvatarImage
            src={member.imagePersonal || "/placeholder.svg"}
            alt={member.displayName}
          />
          <AvatarFallback className="text-xl">
            {member.displayName[0]}
          </AvatarFallback>
        </Avatar>
        <h3 className="mb-2 text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-red-600">
          {member.displayName}
        </h3>
        <p className="mb-2 font-medium text-red-600">{member.roleInCompany}</p>
        {member.summaryPersonal && (
          <p className="text-sm text-gray-600">{member.summaryPersonal}</p>
        )}
      </CardContent>
    </Card>
  );
};
