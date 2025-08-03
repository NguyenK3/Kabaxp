import React from "react";

interface TextDisplayProps {
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  children: React.ReactNode;
}

const TextDisplay = ({
  as: Component = "p",
  className,
  children,
}: TextDisplayProps) => {
  return (
    <Component className={`text-text-light ${className}`}>{children}</Component>
  );
};

export default TextDisplay;
