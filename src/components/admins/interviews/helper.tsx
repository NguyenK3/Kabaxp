/* =====================
   Small UI helpers
===================== */
import {
  Stage,
  STAGE_BADGE,
  STAGE_LABEL,
} from "@/components/admins/interviews/type";
import { Badge } from "@/components/ui/badge";
import React from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { useFeedbackList } from "@/components/admins/interviews/api";

export function StageBadge({ stage }: { stage: Stage }) {
  const b = STAGE_BADGE[stage];
  return (
    <Badge
      variant={b.variant}
      className={b.className}
    >
      {STAGE_LABEL[stage]}
    </Badge>
  );
}

export function DateTimePicker({
  valueISO,
  onChangeISO,
}: {
  valueISO?: string;
  onChangeISO: (iso: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const init = valueISO ? new Date(valueISO) : undefined;
  const [date, setDate] = React.useState<Date | undefined>(init);
  const [hour, setHour] = React.useState<number>(init ? init.getHours() : 9);
  const [minute, setMinute] = React.useState<number>(
    init ? init.getMinutes() : 0
  );

  function apply(d?: Date) {
    const base = d ?? date ?? new Date();
    const dt = new Date(
      base.getFullYear(),
      base.getMonth(),
      base.getDate(),
      hour,
      minute,
      0
    );
    onChangeISO(dt.toISOString());
  }

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
    >
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="justify-between"
        >
          {date
            ? `${date.toLocaleDateString()} ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
            : "Chọn ngày & giờ"}
          <CalendarIcon className="ml-2 h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-auto p-3"
      >
        <div className="flex gap-3">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(d) => setDate(d ?? undefined)}
            initialFocus
          />
          <div className="grid gap-2">
            <Label>Giờ</Label>
            <Select
              value={String(hour)}
              onValueChange={(v) => setHour(Number(v))}
            >
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {Array.from({ length: 24 }, (_, i) => (
                  <SelectItem
                    key={i}
                    value={String(i)}
                  >
                    {String(i).padStart(2, "0")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Label>Phút</Label>
            <Select
              value={String(minute)}
              onValueChange={(v) => setMinute(Number(v))}
            >
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {Array.from({ length: 12 }, (_, i) => i * 5).map((m) => (
                  <SelectItem
                    key={m}
                    value={String(m)}
                  >
                    {String(m).padStart(2, "0")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              onClick={() => {
                apply();
                setOpen(false);
              }}
            >
              Xong
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function DateText({ value }: { value?: string | null }) {
  if (!value) return <span>-</span>;
  const d = new Date(value);
  return <span title={d.toISOString()}>{d.toLocaleString()}</span>;
}

export function copyText(t: string) {
  navigator.clipboard
    .writeText(t)
    .then(() => toast.success("Đã copy vào clipboard"))
    .catch(() => toast.error("Không thể copy"));
}

export function downloadIcs(
  filename: string,
  start: string,
  end: string,
  title: string
) {
  // ICS cơ bản, timezone dùng UTC ISO (BE lưu timezone trong record nếu cần hiển thị riêng)
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Interview//Admin//EN",
    "BEGIN:VEVENT",
    `DTSTART:${new Date(start).toISOString().replace(/[-:]/g, "").replace(".000Z", "Z")}`,
    `DTEND:${new Date(end).toISOString().replace(/[-:]/g, "").replace(".000Z", "Z")}`,
    `SUMMARY:${title}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${filename}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

/* --------- Feedback List (read-only with lock rule) ---------- */
export function FeedbackList({ ivId }: { ivId: number }) {
  const { data } = useFeedbackList(ivId);
  if (!data?.length) return null;
  return (
    <div className="bg-muted/30 mt-4 rounded-xl border p-3">
      <div className="mb-2 text-sm font-medium">Feedback</div>
      <div className="space-y-2">
        {data.map((f) => (
          <div
            key={f.id}
            className="bg-background rounded-lg border p-2 text-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-medium">By #{f.interviewerId}</span>{" "}
                <span className="text-muted-foreground">
                  {f.createdAt ? new Date(f.createdAt).toLocaleString() : ""}
                </span>
              </div>
              <div>
                {typeof f.overall === "number" ? (
                  <Badge variant="secondary">Overall: {f.overall}</Badge>
                ) : null}
              </div>
            </div>
            {f.recommendation ? (
              <div className="mt-1">
                Recommendation:{" "}
                <Badge variant="outline">{f.recommendation}</Badge>
              </div>
            ) : null}
            {f.reasons ? (
              <div className="text-muted-foreground mt-1">{f.reasons}</div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
