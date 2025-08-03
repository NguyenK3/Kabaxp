import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import { ResponsiveContainer } from "recharts";
import React from "react";

interface ChartContainerWrapperProps {
  title: string;
  children: React.ReactElement;
}

const ChartContainerWrapper = ({
  title,
  children,
}: ChartContainerWrapperProps) => {
  return (
    <div className="rounded-lg border border-amber-50 bg-white p-6 shadow-xl">
      <TextDisplay
        as="h3"
        className="text-text-light mb-4 text-xl font-semibold"
      >
        {title}
      </TextDisplay>
      <ResponsiveContainer
        width="100%"
        height={300}
      >
        {children}
      </ResponsiveContainer>
    </div>
  );
};

export default ChartContainerWrapper;
