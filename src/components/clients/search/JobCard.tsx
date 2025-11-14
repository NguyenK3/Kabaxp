import React from "react";
import { motion } from "motion/react";
import { Badge, Button, Card, CardBody, Chip, Tooltip } from "@heroui/react";
import {
  Building2,
  Clock,
  Heart,
  MapPin,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

function JobCard({
  job,
  idx,
  variant,
}: {
  job: any; // (typeof jobs)[number]
  idx: number;
  variant: "list" | "grid";
}) {
  const [saved, setSaved] = React.useState(false);

  // lấy đúng id
  // 🔑 Lấy đúng Job.id cho trang chi tiết
  const jobId = job.id;
  const router = useRouter();

  const goDetail = React.useCallback(() => {
    console.log("Go to job detail", jobId);
    if (jobId) router.push(`/jobs/details/${jobId}`);
  }, [jobId, router]);

  const goApply = React.useCallback(
    (e: React.MouseEvent) => {
      console.log("Apply to job", jobId);
      e.stopPropagation(); // không kích hoạt click của toàn card
      if (jobId) router.push(`/jobs/details/${jobId}?&apply=1`);
    },
    [jobId, router]
  );

  const WrapperClasses =
    "relative rounded-2xl p-[1px] bg-gradient-to-r from-sky-200/60 via-cyan-200/60 to-indigo-200/60 transition-transform duration-200 group hover:scale-[1.003] hover:shadow-[0_12px_40px_rgba(2,132,199,.18)]";

  // Layout switches for list vs grid
  const BodyClasses =
    variant === "grid"
      ? "flex h-full flex-col gap-4 p-4"
      : "flex flex-col gap-4 p-4 sm:flex-row sm:items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: idx * 0.06 }}
      whileHover={{ y: -2 }}
      className="group"
    >
      <div className={WrapperClasses}>
        <Card className="rounded-2xl border border-sky-100/70 bg-white/90 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/70">
          <CardBody className="p-0">
            <div className={BodyClasses}>
              {/* Brand + badges */}
              <div className="flex items-start gap-3">
                <div className="relative">
                  <Avatar className="h-12 w-12 rounded-2xl object-cover text-base">
                    <AvatarImage
                      src={job.logo ?? undefined} // ⟵ NEW: logo công ty
                      alt={job.companyShort} // fallback initials
                    />
                  </Avatar>
                  {job.top && (
                    <div className="absolute -right-1 -top-1 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 p-1 shadow">
                      <Star className="h-3.5 w-3.5 text-white" />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {job.pro && (
                    <Tooltip content="Nhà tuyển dụng xác thực">
                      <Chip
                        size="sm"
                        color="warning"
                        variant="flat"
                        startContent={<ShieldCheck className="h-3.5 w-3.5" />}
                        className="shadow-[0_1px_0_0_rgba(250,204,21,.3)]"
                      >
                        Pro
                      </Chip>
                    </Tooltip>
                  )}
                </div>
              </div>

              {/* Main content */}
              <div
                className="min-w-0 flex-1 cursor-pointer"
                role="button"
                tabIndex={0}
                onClick={goDetail}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    goDetail();
                  }
                }}
              >
                <div className="flex flex-wrap items-start gap-2">
                  <h3
                    className="line-clamp-2 font-semibold leading-snug tracking-tight"
                    onClick={(e: React.MouseEvent) => {
                      e.stopPropagation();
                      goDetail();
                    }}
                  >
                    {job.title}
                  </h3>
                </div>
                <div>
                  <Badge
                    variant="flat"
                    color="primary"
                    className="w-full rounded-full"
                  >
                    <span className={"italic text-red-600"}>{job.salary}</span>
                  </Badge>
                </div>
                <div className="text-foreground/70 mt-0.5 text-sm">
                  {job.company}
                </div>

                {/* Tags */}
                {Array.isArray(job.tags) && job.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    {job.tags.map((t: string) => {
                      const Icon = (globalThis as any).iconForTag
                        ? (globalThis as any).iconForTag(t)
                        : null;
                      return (
                        <Chip
                          key={t}
                          size="sm"
                          variant="flat"
                          className="border border-sky-100 bg-white/70"
                          startContent={
                            Icon ? (
                              <Icon className="h-3.5 w-3.5 text-sky-600" />
                            ) : undefined
                          }
                        >
                          {t}
                        </Chip>
                      );
                    })}
                  </div>
                )}

                {/* Meta */}
                <div className="text-foreground/70 mt-3 grid grid-cols-2 gap-2 text-xs sm:flex sm:flex-wrap sm:items-center">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {Array.isArray(job.locations) && job.locations.length
                      ? job.locations.slice(0, 2).join(" • ")
                      : job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {job.exp}
                  </span>
                  <span className="hidden sm:inline">Đăng {job.posted}</span>
                  <span className="hidden items-center gap-1 sm:inline-flex">
                    <Users className="h-3.5 w-3.5" /> {job.applicants} ứng tuyển
                  </span>
                  <span className="hidden items-center gap-1 md:inline-flex">
                    <Building2 className="h-3.5 w-3.5" /> {job.companySize}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div
                className={
                  variant === "grid"
                    ? "mt-auto flex items-center justify-between gap-2"
                    : "flex items-center gap-2 sm:ml-auto"
                }
              >
                <Tooltip content={saved ? "Bỏ lưu" : "Lưu việc này"}>
                  <Button
                    isIconOnly
                    variant="light"
                    aria-pressed={saved}
                    aria-label={saved ? "Bỏ lưu" : "Lưu"}
                    className="transition-transform group-hover:scale-105"
                    onPress={() => setSaved((v) => !v)}
                  >
                    <Heart
                      className={`h-5 w-5 ${saved ? "fill-current text-pink-500" : ""}`}
                    />
                  </Button>
                </Tooltip>
                <Button
                  color="primary"
                  className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-sm transition-transform group-hover:translate-y-[-1px]"
                  onClick={goApply}
                >
                  Ứng tuyển
                </Button>
              </div>
            </div>

            {/* Bottom accent bar */}
            <div className="mt-1 h-[3px] w-full rounded-b-2xl bg-gradient-to-r from-sky-200 via-cyan-200 to-indigo-200 opacity-70" />
          </CardBody>
        </Card>
      </div>
    </motion.div>
  );
}

export default JobCard;
