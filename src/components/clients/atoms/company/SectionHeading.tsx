import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center" | "right";
}

export const SectionHeading = ({
  title,
  subtitle,
  className,
  align = "center",
}: SectionHeadingProps) => {
  return (
    <div
      className={cn(
        "mb-12",
        className,
        align === "center" && "text-center",
        align === "right" && "text-right"
      )}
    >
      <h2 className="text-foreground mb-4 text-3xl font-bold md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
};
