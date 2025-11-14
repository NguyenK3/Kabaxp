import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/clients/company/SectionHeading";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CompanyGallerySectionProps {
  images: string[];
  companyName: string;
}

export const CompanyGallerySection = ({
  images,
  companyName,
}: CompanyGallerySectionProps) => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const openAt = useCallback((i: number) => {
    setIndex(i);
    setOpen(true);
  }, []);

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + images.length) % images.length),
    [images.length]
  );
  const next = useCallback(
    () => setIndex((i) => (i + 1) % images.length),
    [images.length]
  );

  // Keyboard support: ← → Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, prev, next]);

  const safeImages =
    images?.length > 0
      ? images
      : Array.from({ length: 6 }, (_, i) => `/placeholder.svg?idx=${i + 1}`);

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Hình ảnh công ty"
          subtitle={`Khám phá không gian làm việc và văn hóa tại ${companyName}`}
          className="animate-fade-in-up"
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {safeImages.map((image, i) => (
            <div
              key={image + i}
              className={cn(
                "animate-fade-in-up group relative aspect-video cursor-zoom-in overflow-hidden rounded-lg shadow-md",
                i === 0 &&
                  "aspect-square md:col-span-2 md:row-span-2 md:aspect-video"
              )}
              style={{ animationDelay: `${i * 50 + 200}ms` }}
              onClick={() => openAt(i)}
              role="button"
              aria-label={`Xem ảnh ${i + 1}`}
            >
              <Avatar className="h-full w-full overflow-hidden rounded-xl">
                <AvatarImage
                  src={image || "/placeholder.svg"}
                  alt={`${companyName} - Ảnh ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Avatar>

              {/* overlay “Xem ảnh” */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-base font-semibold text-white">
                  Xem ảnh
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog
        open={open}
        onOpenChange={setOpen}
      >
        <DialogContent
          className="max-w-[90vw] border-0 bg-black/90 p-0 sm:max-w-[80vw]"
          aria-describedby={undefined}
        >
          <DialogTitle className="sr-only">{companyName} - Xem ảnh</DialogTitle>

          {/* Close */}
          <Button
            size="icon"
            variant="ghost"
            className="absolute right-2 top-2 z-20 text-white hover:bg-white/10"
            onClick={() => setOpen(false)}
            aria-label="Đóng"
          >
            <X />
          </Button>

          {/* Prev / Next */}
          <Button
            size="icon"
            variant="ghost"
            className="absolute left-2 top-1/2 z-20 -translate-y-1/2 text-white hover:bg-white/10"
            onClick={prev}
            aria-label="Ảnh trước"
          >
            <ChevronLeft />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="absolute right-2 top-1/2 z-20 -translate-y-1/2 text-white hover:bg-white/10"
            onClick={next}
            aria-label="Ảnh tiếp theo"
          >
            <ChevronRight />
          </Button>

          {/* Ảnh lớn */}
          <div className="relative flex h-[80vh] w-full items-center justify-center">
            <Avatar className="h-full w-full overflow-hidden rounded-xl">
              <AvatarImage
                src={safeImages[index]}
                alt={`${companyName} - Ảnh ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </Avatar>
          </div>

          {/* Caption / chỉ số */}
          <div className="p-3 text-center text-sm text-white/80">
            {index + 1} / {safeImages.length}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};
