// ReviewsAutoScroller.tsx — shadcn Carousel + autoplay ping-pong không plugin
"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ReviewCard } from "./ReviewCard";
import type { CompanyReviewUI } from "@/components/clients/company/company";

type Props = {
  reviews: CompanyReviewUI[];
  /** ms giữa mỗi bước tự chạy */
  delay?: number; // default: 2600
  /** hiện nút điều hướng */
  showControls?: boolean; // default: true
  /** số item/khung theo breakpoint */
  layout?: { base?: number; sm?: number; lg?: number }; // default: 1 / 2 / 3
  /** hướng khởi tạo */
  initialDirection?: "right" | "left"; // default: "right"
};

export default function ReviewsAutoScroller({
  reviews,
  delay = 2600,
  showControls = true,
  layout = { base: 1, sm: 2, lg: 3 },
  initialDirection = "right",
}: Props) {
  const [api, setApi] = React.useState<CarouselApi | undefined>(undefined);

  // Pause khi hover/touch
  const [paused, setPaused] = React.useState(false);
  const onEnter = () => setPaused(true);
  const onLeave = () => setPaused(false);

  // Helper basis theo số item/khung
  const basis = (n = 1) =>
    n === 1
      ? "basis-full"
      : n === 2
        ? "basis-1/2"
        : n === 3
          ? "basis-1/3"
          : "basis-1/4";

  // Autoplay ping-pong bằng setInterval + Embla API
  const dirRef = React.useRef<"right" | "left">(initialDirection);
  const timer = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (!api) return;

    const tick = () => {
      if (!api) return;

      // Đảo chiều khi chạm mép
      if (dirRef.current === "right" && !api.canScrollNext()) {
        dirRef.current = "left";
      } else if (dirRef.current === "left" && !api.canScrollPrev()) {
        dirRef.current = "right";
      }

      if (dirRef.current === "right") api.scrollNext();
      else api.scrollPrev();
    };

    const start = () => {
      stop();
      timer.current = window.setInterval(tick, Math.max(600, delay));
    };
    const stop = () => {
      if (timer.current != null) {
        window.clearInterval(timer.current);
        timer.current = null;
      }
    };

    // chạy / dừng theo paused + reInit/select để không “lệch nhịp”
    const onReInit = () => {
      if (!paused) start();
    };
    const onSelect = () => {
      // có thể cập nhật UI nếu cần (index hiện tại)
    };

    api.on("reInit", onReInit);
    api.on("select", onSelect);

    if (!paused) start();
    else stop();

    return () => {
      stop();
      api.off("reInit", onReInit);
      api.off("select", onSelect);
    };
  }, [api, delay, paused]);

  return (
    <div
      className="relative" // <-- để nút bám theo khối này
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onTouchStart={onEnter}
      onTouchEnd={onLeave}
    >
      <Carousel
        className="w-full overflow-visible" // <-- cho phép nút tràn ra ngoài
        opts={{ align: "start", loop: false }}
        setApi={setApi}
      >
        <CarouselContent className="-ml-3">
          {reviews.map((r) => (
            <CarouselItem
              key={r.id}
              className={[
                "pl-3",
                basis(layout.base),
                layout.sm ? `sm:${basis(layout.sm)}` : "",
                layout.lg ? `lg:${basis(layout.lg)}` : "",
              ].join(" ")}
            >
              <ReviewCard review={r} />
            </CarouselItem>
          ))}
        </CarouselContent>

        {showControls && (
          <>
            {/* Đặt ra ngoài mép trái/phải của toàn bộ khối Individual Reviews */}
            <CarouselPrevious className="absolute -left-10 top-1/2 -translate-y-1/2 border bg-white/90 shadow hover:bg-white" />
            <CarouselNext className="absolute -right-10 top-1/2 -translate-y-1/2 border bg-white/90 shadow hover:bg-white" />
          </>
        )}
      </Carousel>
    </div>
  );
}
