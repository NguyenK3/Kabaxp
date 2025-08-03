import { Image } from "@heroui/react";

interface PressLogoItemProps {
  src: string;
  alt: string;
}

const PressLogoItem = ({ src, alt }: PressLogoItemProps) => {
  return (
    <Image
      src={src || "/placeholder.svg"}
      // alt={alt}
      width={150}
      height={50}
      className="h-12 w-auto object-contain grayscale transition-all duration-300 hover:grayscale-0"
    />
  );
};

export default PressLogoItem;
