import { Image } from "@heroui/react";

interface LogoDisplayProps {
  src: string;
  alt?: string;
  width: number;
  height: number;
  className?: string;
}

const LogoDisplay = ({
  src,
  alt,
  width,
  height,
  className,
}: LogoDisplayProps) => {
  return (
    <Image
      src={src || "/placeholder.svg"}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
};

export default LogoDisplay;
