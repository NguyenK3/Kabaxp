import type { CompanyReviewUI } from "@/components/clients/company/company";

interface ReviewCardProps {
  review: CompanyReviewUI;
  /** Bật thủ công nếu muốn hiển thị badge xác minh */
  verified?: boolean;
}

export const ReviewCard = ({ review, verified }: ReviewCardProps) => {
  const { rating = 0, title, content, createdAt, reviewer } = review;
  const author = reviewer?.displayName || "Người dùng";
  const isVerified = verified ?? reviewer?.role === "Verified";

  // "January 2019" giống ảnh mẫu
  const monthYear = (() => {
    if (!createdAt) return "—";
    const d = new Date(createdAt);
    if (Number.isNaN(d.getTime())) return "—";
    return new Intl.DateTimeFormat("en-GB", {
      month: "long",
      year: "numeric",
    }).format(d);
  })();

  /* ---- Stars (full/half/empty) nhỏ, màu vàng ---- */
  const Star = ({ full, half }: { full?: boolean; half?: boolean }) => {
    if (half)
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-yellow-500"
          aria-hidden
        >
          <defs>
            <linearGradient
              id="rc-half"
              x1="0"
              x2="1"
            >
              <stop
                offset="50%"
                stopColor="currentColor"
              />
              <stop
                offset="50%"
                stopColor="currentColor"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d="M12 17.3 18.2 21l-1.6-7L22 9.2l-7.2-.6L12 2 9.2 8.6 2 9.2l5.5 4.7L5.8 21z"
            fill="url(#rc-half)"
          />
          <path
            d="M12 17.3 18.2 21l-1.6-7L22 9.2l-7.2-.6L12 2 9.2 8.6 2 9.2l5.5 4.7L5.8 21z"
            className="fill-none stroke-current opacity-60"
            strokeWidth="1"
          />
        </svg>
      );
    if (full)
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-yellow-500"
          aria-hidden
        >
          <path
            d="M12 17.3 18.2 21l-1.6-7L22 9.2l-7.2-.6L12 2 9.2 8.6 2 9.2l5.5 4.7L5.8 21z"
            fill="currentColor"
          />
        </svg>
      );
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 text-yellow-500"
        aria-hidden
      >
        <path
          d="M12 17.3 18.2 21l-1.6-7L22 9.2l-7.2-.6L12 2 9.2 8.6 2 9.2l5.5 4.7L5.8 21z"
          className="fill-none stroke-current opacity-40"
          strokeWidth="1.2"
        />
      </svg>
    );
  };

  const Stars = ({ value }: { value: number }) => {
    const v = Math.max(0, Math.min(5, value));
    const full = Math.floor(v);
    const half = v - full >= 0.25 && v - full < 0.75;
    const empty = 5 - full - (half ? 1 : 0);
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: full }).map((_, i) => (
          <Star
            key={`f-${i}`}
            full
          />
        ))}
        {half && <Star half />}
        {Array.from({ length: empty }).map((_, i) => (
          <Star key={`e-${i}`} />
        ))}
      </div>
    );
  };
  const initials = (author || "U")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const avatarUrl =
    reviewer && "avatarUrl" in reviewer
      ? (reviewer as unknown as { avatarUrl?: string }).avatarUrl
      : undefined;

  return (
    <article className="h-fit rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md">
      {/* Hàng sao nằm sát đỉnh như ảnh */}
      <Stars value={rating} />

      {/* Tên đậm + badge; tháng/năm xám nhạt */}
      <div className="mt-2">
        <div className="flex items-center gap-2">
          {/* Avatar (ảnh hoặc initials) */}
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={author}
              className="h-6 w-6 rounded-full object-cover ring-1 ring-black/5"
              loading="lazy"
            />
          ) : (
            <div className="grid h-6 w-6 place-items-center rounded-full bg-gray-100 text-[10px] font-semibold text-gray-700 ring-1 ring-black/5">
              {initials}
            </div>
          )}

          {/* Tên + badge */}
          <div className="flex items-center gap-1">
            <div className="text-[15px] font-semibold leading-5 text-gray-900">
              {author}
            </div>
            {isVerified && (
              <span
                title="Verified reviewer"
                className="ml-1 inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-1.5 py-0.5 text-[11px] font-medium text-sky-600"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3 w-3"
                  aria-hidden
                >
                  <path
                    d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"
                    fill="currentColor"
                  />
                </svg>
                Verified
              </span>
            )}
          </div>
        </div>
        <div className="text-xs text-gray-500">{monthYear}</div>
      </div>

      {/* Nội dung: font nhỏ hơn, line-clamp 3 dòng để giống ảnh */}
      <p
        className="mt-3 text-sm leading-6 text-gray-700"
        style={{
          display: "-webkit-box",
          WebkitBoxOrient: "vertical" as any,
          WebkitLineClamp: 3,
          overflow: "hidden",
        }}
        title={content}
      >
        {content}
      </p>
    </article>
  );
};
