import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/clients/atoms/company/SectionHeading";
import { Image } from "@heroui/react";

interface CompanyGallerySectionProps {
  images: string[];
  companyName: string;
}

export const CompanyGallerySection = ({
  images,
  companyName,
}: CompanyGallerySectionProps) => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Hình ảnh công ty"
          subtitle={`Khám phá không gian làm việc và văn hóa tại ${companyName}`}
          className="animate-fade-in-up"
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={cn(
                "animate-fade-in-up group relative aspect-video overflow-hidden rounded-lg shadow-md",
                index === 0 &&
                  "aspect-square md:col-span-2 md:row-span-2 md:aspect-video" // Larger first image
              )}
              style={{ animationDelay: `${index * 50 + 200}ms` }}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`${companyName} Gallery Image ${index + 1}`}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-lg font-semibold text-white">
                  Xem ảnh
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
