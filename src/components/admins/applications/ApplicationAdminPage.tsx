"use client";

import React, { useMemo, useState, useEffect, useRef } from "react";
import useSWR from "swr";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import {
  CalendarClock,
  CheckCircle2,
  XCircle,
  FileText,
  Building2,
  RefreshCcw,
  ChevronRight,
  History,
  Eye,
  UploadCloud,
  CalendarPlus2,
  NotebookPen,
  ShieldCheck,
  MessagesSquare,
  SendHorizonal,
  Copy,
  Download,
  ExternalLink,
  AlertTriangle,
  CalendarIcon,
} from "lucide-react";
import { getAccessToken } from "@/api/token";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";

/* =====================
   Config & Fetcher
===================== */
const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "";
const authFetcher = async (url: string, init?: RequestInit) => {
  const token = getAccessToken?.() ?? "";
  const headers: HeadersInit = {
    ...(init?.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const res = await fetch(url, { credentials: "include", ...init, headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

/* =====================
   Types (khớp backend)
===================== */
export type Stage =
  | "applied"
  | "application_review"
  | "screening"
  | "assessment"
  | "interview_tech"
  | "interview_manager"
  | "offer_extended"
  | "offer_accepted"
  | "rejected"
  | "withdrawn";

const STAGE_ORDER: Record<Stage, number> = {
  applied: 0,
  application_review: 1,
  screening: 2,
  assessment: 3,
  interview_tech: 4,
  interview_manager: 5,
  offer_extended: 6,
  offer_accepted: 7,
  rejected: 8,
  withdrawn: 9,
};

const STAGE_LABEL: Record<Stage, string> = {
  applied: "Applied",
  application_review: "Application Review",
  screening: "Screening",
  assessment: "Assessment",
  interview_tech: "Tech Interview",
  interview_manager: "Manager Interview",
  offer_extended: "Offer Extended",
  offer_accepted: "Offer Accepted",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};

const STAGE_BADGE: Record<
  Stage,
  { variant: "secondary" | "outline"; className?: string }
> = {
  applied: { variant: "secondary", className: "bg-sky-100 text-sky-800" },
  application_review: {
    variant: "secondary",
    className: "bg-indigo-100 text-indigo-800",
  },
  screening: {
    variant: "secondary",
    className: "bg-emerald-100 text-emerald-800",
  },
  assessment: { variant: "secondary", className: "bg-teal-100 text-teal-800" },
  interview_tech: {
    variant: "secondary",
    className: "bg-amber-100 text-amber-900",
  },
  interview_manager: {
    variant: "secondary",
    className: "bg-orange-100 text-orange-900",
  },
  offer_extended: {
    variant: "secondary",
    className: "bg-violet-100 text-violet-800",
  },
  offer_accepted: {
    variant: "secondary",
    className: "bg-fuchsia-100 text-fuchsia-800",
  },
  rejected: { variant: "secondary", className: "bg-rose-100 text-rose-800" },
  withdrawn: { variant: "secondary", className: "bg-gray-200 text-gray-800" },
};

export type ApplicationSummary = {
  jobPostId: number;
  appliedAt: string;
  resumeLink: string;
  note?: string | null;
  latestStage: Stage;
  latestStageAt: string;
  candidate: {
    id: number;
    displayName: string;
    email: string;
    phoneNumber: string | null;
  } | null;
  job: {
    id: number;
    title: string | null;
    post: {
      id: number;
      status: string | null;
      validUntil: string | null;
    } | null;
    company: { id: number; name: string } | null;
  } | null;
};

export type ApplicationStatus = {
  stages: {
    stage: Stage;
    enteredAt: string;
    exitedAt?: string | null;
    sequence: number;
  }[];
  resume: { linkCV: string; addedDate: string } | null;
  candidate: {
    id: number;
    displayName: string;
    email: string;
    phoneNumber: string | null;
  } | null;
  job: {
    id: number;
    title: string | null;
    type: string | null;
    domain: string | null;
    major: string | null;
    company: { id: number; name: string } | null;
    post: {
      id: number;
      status: string | null;
      validUntil: string | null;
    } | null;
  } | null;
};

/* ==== Interviews (BE) ==== */
type IvStage =
  | "SCREENING"
  | "TECH"
  | "HR"
  | "MANAGER"
  | "LOOP"
  | "BAR_RAISING"
  | string;
type IvStatus =
  | "PLANNING"
  | "SCHEDULED"
  | "COMPLETED"
  | "NO_SHOW"
  | "CANCELLED"
  | "RESCHEDULED"
  | string;
type NoteVisibility = "INTERNAL" | "TEAM";
type Decision = "STRONG_YES" | "YES" | "LEANING_NO" | "NO" | "STRONG_NO";

type InterviewAssignment = {
  id: number;
  interviewerId: number;
  role: "LEAD" | "SCRIBE" | "OBSERVER" | string;
  required: boolean;
};

type Interview = {
  id: number;
  applicationId: number;
  jobPostId: number | null;
  stageType: IvStage;
  status: IvStatus;
  timezone?: string | null;
  scheduledStart?: string | null;
  scheduledEnd?: string | null;
  meetingProvider?: "GOOGLE_MEET" | "ZOOM" | "TEAMS" | "OTHER" | null;
  meetingLink?: string | null;
  calendarEventId?: string | null;
  assignments?: InterviewAssignment[];
  // feedbacks?: InterviewFeedback[] // (BE đã include, FE lấy qua API riêng)
};

type InterviewFeedback = {
  id: number;
  interviewId: number;
  interviewerId: number;
  overall?: number | null;
  ratingsJson?: unknown;
  reasons?: string | null;
  recommendation?: Decision | null;
  submittedAt?: string | null;
  createdAt?: string;
};

async function scheduleInterview(
  id: number,
  provider: "GOOGLE_MEET" | "ZOOM" | "TEAMS" | "OTHER",
  startISO: string,
  endISO: string,
  createCalendarEvent: boolean
) {
  await authFetcher(`${API_BASE}/interview/${id}/schedule`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      provider,
      scheduledStart: startISO,
      scheduledEnd: endISO,
      createCalendarEvent,
    }),
  });
}

async function addInterviewNote(
  id: number,
  content: string,
  visibility: NoteVisibility,
  atSecond?: number
) {
  await authFetcher(`${API_BASE}/interview/${id}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content, visibility, atSecond }),
  });
}

async function toggleConsent(id: number, recording: boolean) {
  await authFetcher(`${API_BASE}/interview/${id}/consent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ recording }),
  });
}

async function proposeSlots(
  id: number,
  slots: { start: string; end: string }[]
) {
  await authFetcher(`${API_BASE}/interview/${id}/slots/propose`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slots }),
  });
}

async function submitFeedback(
  id: number,
  payload: {
    overall?: number;
    ratings?: Record<string, number>;
    reasons?: string;
    recommendation?: Decision;
    submit?: boolean;
  }
) {
  await authFetcher(`${API_BASE}/interview/${id}/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

/* =====================
   Small UI helpers
===================== */
function StageBadge({ stage }: { stage: Stage }) {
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

function DateTimePicker({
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

function QuestionsPanel() {
  const [q, setQ] = React.useState("");
  const [newText, setNewText] = React.useState("");
  const [newCompetency, setNewCompetency] = React.useState("");
  const { data, mutate, isLoading } = useSWR(
    () => `${API_BASE}/questions${q ? `?q=${encodeURIComponent(q)}` : ""}`,
    authFetcher
  );

  async function createQuestion() {
    if (!newText.trim()) {
      toast.error("Nhập nội dung câu hỏi");
      return;
    }
    try {
      await authFetcher(`${API_BASE}/questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: newText.trim(),
          competencyKey: newCompetency.trim() || undefined,
        }),
      });
      toast.success("Đã tạo câu hỏi");
      setNewText("");
      setNewCompetency("");
      mutate();
    } catch (e) {
      toast.error("Lỗi tạo question", { description: String(e) });
    }
  }

  async function updateQuestion(id: number, text: string, comp?: string) {
    try {
      await authFetcher(`${API_BASE}/questions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(text !== undefined ? { text } : {}),
          ...(comp !== undefined ? { competencyKey: comp || null } : {}),
        }),
      });
      toast.success("Đã cập nhật câu hỏi");
      mutate();
    } catch (e) {
      toast.error("Lỗi cập nhật", { description: String(e) });
    }
  }

  return (
    <div className="space-y-4">
      {/* Create */}
      <div className="grid gap-2 md:grid-cols-3">
        <div className="grid gap-1">
          <Label>Nội dung</Label>
          <Input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="Câu hỏi…"
          />
        </div>
        <div className="grid gap-1">
          <Label>Competency (optional)</Label>
          <Input
            value={newCompetency}
            onChange={(e) => setNewCompetency(e.target.value)}
            placeholder="e.g., system_design"
          />
        </div>
        <div className="flex items-end">
          <Button
            className="w-full"
            onClick={createQuestion}
          >
            Tạo Question
          </Button>
        </div>
      </div>

      <Separator />

      {/* Search */}
      <div className="grid gap-2 md:grid-cols-3">
        <div className="grid gap-1">
          <Label>Tìm kiếm</Label>
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="từ khoá…"
          />
        </div>
        <div className="flex items-end">
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => mutate()}
          >
            Refresh
          </Button>
        </div>
      </div>

      {/* List */}
      <ScrollArea className="h-72 w-full rounded-md border p-2">
        {isLoading ? (
          "Đang tải…"
        ) : (
          <div className="space-y-2">
            {(data ?? []).map((it: any) => (
              <div
                key={it.id}
                className="flex flex-col gap-2 rounded-md border p-2"
              >
                <div className="text-muted-foreground text-sm">#{it.id}</div>
                <div className="grid gap-2 md:grid-cols-3">
                  <Input
                    defaultValue={it.text}
                    onBlur={(e) =>
                      updateQuestion(
                        it.id,
                        e.target.value,
                        it.competencyKey ?? undefined
                      )
                    }
                  />
                  <Input
                    defaultValue={it.competencyKey ?? ""}
                    onBlur={(e) =>
                      updateQuestion(it.id, it.text, e.target.value)
                    }
                    placeholder="competency…"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}

function QuestionBanksPanel() {
  const [title, setTitle] = React.useState("");
  const [isActive, setIsActive] = React.useState(true);
  const [createdById, setCreatedById] = React.useState<number>(1);
  const [bankId, setBankId] = React.useState<number | "">("");

  const [attachIds, setAttachIds] = React.useState<number[]>([]);
  const { data: questions, mutate: mutateQ } = useSWR(
    `${API_BASE}/questions`,
    authFetcher
  );

  const { data: bankDetail, mutate: mutateBank } = useSWR(
    () => (bankId ? `${API_BASE}/question-banks/${bankId}` : null),
    authFetcher
  );

  async function createBank() {
    if (!title.trim() || !createdById) {
      toast.error("Nhập tiêu đề & createdById");
      return;
    }
    try {
      await authFetcher(`${API_BASE}/question-banks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), isActive, createdById }),
      });
      toast.success("Đã tạo Question Bank");
      setTitle("");
    } catch (e) {
      toast.error("Lỗi tạo bank", { description: String(e) });
    }
  }

  async function attachToBank() {
    if (!bankId || attachIds.length === 0) {
      toast.error("Chọn bank và ít nhất 1 câu hỏi");
      return;
    }
    try {
      await authFetcher(`${API_BASE}/question-banks/${bankId}/questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: attachIds.map((id, i) => ({
            questionId: id,
            orderIndex: i + 1,
          })),
        }),
      });
      toast.success("Đã gắn câu hỏi vào bank");
      setAttachIds([]);
      mutateBank();
    } catch (e) {
      toast.error("Lỗi attach", { description: String(e) });
    }
  }

  return (
    <div className="space-y-6">
      {/* Create bank */}
      <div className="grid gap-2 md:grid-cols-4">
        <div className="grid gap-1">
          <Label>Tiêu đề Bank</Label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="VD: General SWE Bank"
          />
        </div>
        <div className="grid gap-1">
          <Label>isActive</Label>
          <div className="flex h-10 items-center gap-2 rounded-md border px-3">
            <Checkbox
              checked={isActive}
              onCheckedChange={(v) => setIsActive(Boolean(v))}
            />
            <span>Kích hoạt</span>
          </div>
        </div>
        <div className="grid gap-1">
          <Label>createdById</Label>
          <Input
            type="number"
            value={createdById}
            onChange={(e) => setCreatedById(Number(e.target.value || 0))}
          />
        </div>
        <div className="flex items-end">
          <Button
            className="w-full"
            onClick={createBank}
          >
            Tạo Bank
          </Button>
        </div>
      </div>

      <Separator />

      {/* View/Attach */}
      <div className="grid gap-2 md:grid-cols-3">
        <div className="grid gap-1">
          <Label>Bank ID</Label>
          <Input
            value={bankId}
            onChange={(e) =>
              setBankId(e.target.value ? Number(e.target.value) : "")
            }
            placeholder="Nhập id bank để xem chi tiết"
          />
        </div>
        <div className="flex items-end">
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => bankId && mutateBank()}
          >
            Xem Bank
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Question list (chọn để attach) */}
        <div>
          <div className="mb-2 text-sm font-medium">
            Chọn câu hỏi để gắn vào bank
          </div>
          <ScrollArea className="h-64 w-full rounded-md border p-2">
            <div className="space-y-2">
              {(questions ?? []).map((q: any) => {
                const checked = attachIds.includes(q.id);
                return (
                  <label
                    key={q.id}
                    className="flex items-start gap-2 rounded-md border p-2"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(v) => {
                        const on = Boolean(v);
                        setAttachIds((prev) =>
                          on ? [...prev, q.id] : prev.filter((x) => x !== q.id)
                        );
                      }}
                    />
                    <div>
                      <div className="text-sm font-medium">
                        #{q.id} {q.text}
                      </div>
                      {q.competencyKey ? (
                        <div className="text-muted-foreground text-xs">
                          competency: {q.competencyKey}
                        </div>
                      ) : null}
                    </div>
                  </label>
                );
              })}
            </div>
          </ScrollArea>
          <div className="mt-2">
            <Button onClick={attachToBank}>Gắn vào Bank</Button>
          </div>
        </div>

        {/* Bank detail */}
        <div>
          <div className="mb-2 text-sm font-medium">Bank Detail</div>
          <div className="rounded-md border p-3">
            {bankDetail ? (
              <>
                <div className="font-medium">
                  {bankDetail.title} (#{bankDetail.id})
                </div>
                <div className="text-muted-foreground text-sm">
                  createdById: {bankDetail.createdById}
                </div>
                <Separator className="my-2" />
                <div className="mb-1 text-sm font-medium">Questions</div>
                <ScrollArea className="h-56">
                  <ul className="space-y-1 text-sm">
                    {bankDetail.questions?.map((q: any) => (
                      <li
                        key={q.id}
                        className="rounded border px-2 py-1"
                      >
                        #{q.id} {q.text}
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </>
            ) : (
              <div className="text-muted-foreground">Nhập Bank ID để xem</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function RubricsPanel() {
  const [scaleMax, setScaleMax] = React.useState<number>(4);
  const [stageType, setStageType] = React.useState<string>("TECH");
  const [criteria, setCriteria] = React.useState<
    { key: string; label: string; description?: string }[]
  >([
    { key: "problem_solving", label: "Problem Solving" },
    { key: "system_design", label: "System Design" },
  ]);

  const [viewId, setViewId] = React.useState<number | "">("");
  const { data: rubric, mutate } = useSWR(
    () => (viewId ? `${API_BASE}/rubrics/${viewId}` : null),
    authFetcher
  );

  function addCriterion() {
    setCriteria((arr) => [...arr, { key: "", label: "" }]);
  }

  function updateCriterion(
    i: number,
    patch: Partial<{ key: string; label: string; description?: string }>
  ) {
    setCriteria((arr) =>
      arr.map((c, idx) => (idx === i ? { ...c, ...patch } : c))
    );
  }

  function removeCriterion(i: number) {
    setCriteria((arr) => arr.filter((_, idx) => idx !== i));
  }

  async function createRubric() {
    try {
      await authFetcher(`${API_BASE}/rubrics`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stageType, // BE dùng để đặt title mặc định
          scaleMax, // mặc định 4 nếu không truyền
          criteria, // list key/label/description
        }),
      });
      toast.success("Đã tạo rubric");
    } catch (e) {
      toast.error("Lỗi tạo rubric", { description: String(e) });
    }
  }

  async function updateRubric() {
    if (!viewId) return;
    try {
      await authFetcher(`${API_BASE}/rubrics/${viewId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scaleMax,
          criteria, // replace-all
        }),
      });
      toast.success("Đã cập nhật rubric");
      mutate();
    } catch (e) {
      toast.error("Lỗi cập nhật rubric", { description: String(e) });
    }
  }

  return (
    <div className="space-y-6">
      {/* Create */}
      <div className="grid gap-2 md:grid-cols-4">
        <div className="grid gap-1">
          <Label>Stage Type (để đặt title)</Label>
          <Input
            value={stageType}
            onChange={(e) => setStageType(e.target.value)}
            placeholder="VD: TECH / MANAGER / HR…"
          />
        </div>
        <div className="grid gap-1">
          <Label>Scale Max</Label>
          <Input
            type="number"
            min={2}
            max={10}
            value={scaleMax}
            onChange={(e) => setScaleMax(Number(e.target.value || 4))}
          />
        </div>
        <div className="flex items-end">
          <Button
            className="w-full"
            onClick={createRubric}
          >
            Tạo Rubric
          </Button>
        </div>
      </div>

      {/* Criteria editor */}
      <div className="rounded-md border p-3">
        <div className="mb-2 text-sm font-medium">Criteria</div>
        <div className="space-y-3">
          {criteria.map((c, idx) => (
            <div
              key={idx}
              className="grid gap-2 md:grid-cols-3"
            >
              <Input
                placeholder="key"
                value={c.key}
                onChange={(e) => updateCriterion(idx, { key: e.target.value })}
              />
              <Input
                placeholder="label"
                value={c.label}
                onChange={(e) =>
                  updateCriterion(idx, { label: e.target.value })
                }
              />
              <div className="flex gap-2">
                <Input
                  className="flex-1"
                  placeholder="description (optional)"
                  defaultValue={c.description ?? ""}
                  onBlur={(e) =>
                    updateCriterion(idx, {
                      description: e.target.value || undefined,
                    })
                  }
                />
                <Button
                  variant="destructive"
                  onClick={() => removeCriterion(idx)}
                >
                  X
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <Button
            variant="secondary"
            onClick={addCriterion}
          >
            Thêm criterion
          </Button>
        </div>
      </div>

      <Separator />

      {/* View / Update existing */}
      <div className="grid gap-2 md:grid-cols-4">
        <div className="grid gap-1">
          <Label>Rubric ID</Label>
          <Input
            value={viewId}
            onChange={(e) =>
              setViewId(e.target.value ? Number(e.target.value) : "")
            }
            placeholder="Nhập id để xem"
          />
        </div>
        <div className="flex items-end">
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => viewId && mutate()}
          >
            Xem rubric
          </Button>
        </div>
        <div className="flex items-end">
          <Button
            className="w-full"
            onClick={updateRubric}
          >
            Cập nhật rubric
          </Button>
        </div>
      </div>

      {rubric ? (
        <div className="rounded-md border p-3">
          <div className="font-medium">
            {rubric.title} (#{rubric.id})
          </div>
          <div className="text-muted-foreground text-sm">
            scaleMax: {rubric.scaleMax}
          </div>
          <Separator className="my-2" />
          <div className="mb-1 text-sm font-medium">Criteria (DB)</div>
          <ul className="space-y-1 text-sm">
            {rubric.criteria?.map((c: any) => (
              <li
                key={c.id}
                className="rounded border px-2 py-1"
              >
                <span className="font-medium">{c.key}</span> — {c.label}
                {c.description ? (
                  <span className="text-muted-foreground">
                    {" "}
                    ({c.description})
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function DateText({ value }: { value?: string | null }) {
  if (!value) return <span>-</span>;
  const d = new Date(value);
  return <span title={d.toISOString()}>{d.toLocaleString()}</span>;
}

function copyText(t: string) {
  navigator.clipboard
    .writeText(t)
    .then(() => toast.success("Đã copy vào clipboard"))
    .catch(() => toast.error("Không thể copy"));
}

function downloadIcs(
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

/* =====================
   Data hooks
===================== */
function useApplications(page = 1, limit = 50, companyId?: number) {
  const url =
    typeof companyId === "number"
      ? `${API_BASE}/applications/my?page=${page}&limit=${limit}&companyId=${companyId}`
      : null;
  return useSWR<{ items: ApplicationSummary[]; page: number; limit: number }>(
    url,
    authFetcher
  );
}

function useStatus(jobPostId: number | null) {
  return useSWR<ApplicationStatus>(
    jobPostId ? `${API_BASE}/applications/${jobPostId}/status` : null,
    authFetcher
  );
}

function useInterviews(jobPostId: number | null) {
  const url = jobPostId
    ? `${API_BASE}/interview?jobPostId=${jobPostId}&page=1&pageSize=20`
    : null;
  return useSWR<Interview[]>(url, authFetcher);
}

function useFeedbackList(ivId: number | null) {
  const url = ivId ? `${API_BASE}/interview/${ivId}/feedback` : null;
  return useSWR<InterviewFeedback[]>(url, authFetcher);
}

/* =====================
   Main Component
===================== */
export default function ApplicationsAdmin() {
  const router = useRouter();
  const sp = useSearchParams();

  // companyId: lấy từ URL hoặc localStorage; nếu thiếu -> chuyển qua chọn công ty
  const [companyId, setCompanyId] = useState<number | undefined>(undefined);
  useEffect(() => {
    const fromUrl = sp.get("companyId");
    if (fromUrl && !Number.isNaN(Number(fromUrl))) {
      const n = Number(fromUrl);
      setCompanyId(n);
      try {
        localStorage.setItem("companyId", String(n));
      } catch {}
      return;
    }
    try {
      const saved = localStorage.getItem("companyId");
      if (saved && !Number.isNaN(Number(saved))) {
        setCompanyId(Number(saved));
      } else {
        const next = encodeURIComponent("/admin/applications");
        router.replace(`/select-company?next=${next}`);
      }
    } catch {
      const next = encodeURIComponent("/admin/applications");
      router.replace(`/select-company?next=${next}`);
    }
  }, [sp, router]);

  // List apps theo công ty
  const { data, isLoading, mutate } = useApplications(1, 50, companyId);

  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<Stage | "all">("all");
  const [drawerId, setDrawerId] = useState<number | null>(null); // jobPostId mở Drawer

  // Stage dialog
  const [stageDialog, setStageDialog] = useState<{
    open: boolean;
    jobPostId: number | null;
    stage: Stage | null;
  }>({ open: false, jobPostId: null, stage: null });
  const [note, setNote] = useState("");

  // Schedule dialog
  const [scheduleDlg, setScheduleDlg] = useState<{
    open: boolean;
    jobPostId: number | null;
    ivId: number | null;
    start: string;
    end: string;
    provider: "GOOGLE_MEET" | "ZOOM" | "TEAMS" | "OTHER";
    createEvent: boolean;
  }>({
    open: false,
    jobPostId: null,
    ivId: null,
    start: "",
    end: "",
    provider: "GOOGLE_MEET",
    createEvent: true,
  });

  // Note dialog
  const [noteDlg, setNoteDlg] = useState<{
    open: boolean;
    ivId: number | null;
    content: string;
    visibility: NoteVisibility;
    atSecond?: number;
  }>({ open: false, ivId: null, content: "", visibility: "TEAM" });

  // Feedback dialog
  const [fbDlg, setFbDlg] = useState<{
    open: boolean;
    ivId: number | null;
    overall?: number;
    ratingsText: string;
    reasons: string;
    recommendation?: Decision;
    submit: boolean;
  }>({
    open: false,
    ivId: null,
    ratingsText: '{"problem_solving":3,"system_design":3}',
    reasons: "",
    submit: true,
  });

  // Propose slots UI (nằm trong Drawer > Interviews)
  const [proposedStart, setProposedStart] = useState("");
  const [proposedEnd, setProposedEnd] = useState("");
  const [proposedForIv, setProposedForIv] = useState<number | null>(null);
  // NEW: refs cho container cuộn và đích "Phỏng vấn"
  const drawerBodyRef = useRef<HTMLDivElement | null>(null);
  const interviewsRef = useRef<HTMLDivElement | null>(null);

  // NEW: cuộn chính xác container của Drawer
  const scrollToInterviews = () => {
    const c = drawerBodyRef.current;
    const t = interviewsRef.current;
    if (!c || !t) return;
    const top = t.offsetTop - c.offsetTop - 16; // 16px margin để không bị che
    c.scrollTo({ top, behavior: "smooth" });
  };

  const list = data?.items ?? [];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return list.filter((it) => {
      const hay = [
        it.job?.title ?? "",
        it.job?.company?.name ?? "",
        it.candidate?.displayName ?? "",
        it.candidate?.email ?? "",
        STAGE_LABEL[it.latestStage],
      ]
        .join(" ")
        .toLowerCase();
      const matchQ = q ? hay.includes(q) : true;
      const matchStage =
        stageFilter === "all" ? true : it.latestStage === stageFilter;
      return matchQ && matchStage;
    });
  }, [list, search, stageFilter]);

  const stats = useMemo(() => {
    const byStage = Object.keys(STAGE_ORDER).reduce(
      (acc, k) => ({ ...acc, [k]: 0 }),
      {} as Record<Stage, number>
    );
    list.forEach((x) => (byStage[x.latestStage] += 1));
    const pie = Object.entries(byStage).map(([stage, value]) => ({
      name: STAGE_LABEL[stage as Stage],
      stage: stage as Stage,
      value,
    }));
    return { byStage, pie, total: list.length };
  }, [list]);

  const colors = [
    "#0284c7",
    "#6366f1",
    "#22c55e",
    "#14b8a6",
    "#f59e0b",
    "#f97316",
    "#8b5cf6",
    "#a21caf",
    "#ef4444",
    "#6b7280",
  ];

  // Drawer status + interviews
  const { data: statusData } = useStatus(drawerId);
  const { data: interviews, mutate: mutateInterviews } =
    useInterviews(drawerId);

  /* =============== Mutations =============== */
  async function patchStage(jobPostId: number, stage: Stage, noteOpt?: string) {
    await authFetcher(`${API_BASE}/applications/${jobPostId}/stage`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage, note: noteOpt }),
    });
    toast.success("Stage updated", {
      description: `${STAGE_LABEL[stage]} applied.`,
    });
    setStageDialog({ open: false, jobPostId: null, stage: null });
    setNote("");
    mutate();

    // Nếu là stage phỏng vấn, mở dialog schedule cho interview PLANNING do BE vừa tạo
    if (
      stage === "screening" ||
      stage === "interview_tech" ||
      stage === "interview_manager"
    ) {
      const ivStage: IvStage =
        stage === "screening"
          ? "SCREENING"
          : stage === "interview_tech"
            ? "TECH"
            : "MANAGER";

      try {
        const listIv: Interview[] = await authFetcher(
          `${API_BASE}/interview?jobPostId=${jobPostId}&stage=${ivStage}&page=1&pageSize=5`
        );
        const target = listIv.find((x) => x.status === "PLANNING") ?? listIv[0];
        if (target) {
          setScheduleDlg({
            open: true,
            jobPostId,
            ivId: target.id,
            start: "",
            end: "",
            provider: "GOOGLE_MEET",
            createEvent: true,
          });
        }
      } catch {
        // ignore
      } finally {
        mutateInterviews();
      }
    }
  }

  async function withdraw(jobPostId: number) {
    await authFetcher(`${API_BASE}/applications/${jobPostId}/withdraw`, {
      method: "PATCH",
    });
    toast.success("Withdrawn", {
      description: "Application has been withdrawn.",
    });
    mutate();
  }

  async function resetApplied(jobPostId: number) {
    await authFetcher(`${API_BASE}/applications/${jobPostId}/reset-applied`, {
      method: "PATCH",
    });
    toast.success("Reopened", {
      description: "Application returned to Applied.",
    });
    mutate();
  }

  // Mở CV với Authorization header (window.open không set header được)
  async function openCv(jobPostId: number) {
    const token = getAccessToken?.() ?? "";
    try {
      const res = await fetch(`${API_BASE}/applications/${jobPostId}/cv`, {
        method: "GET",
        credentials: "include",
        redirect: "manual",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const loc = res.headers.get("Location");
      if (res.status >= 300 && res.status < 400 && loc) {
        window.open(loc, "_blank");
        return;
      }
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      window.open(objectUrl, "_blank");
    } catch (e) {
      toast.error("Không thể mở CV", { description: String(e) });
    }
  }

  // ====== Integrations / Kit / Queue / Utils actions (defensive) ======
  async function openKit(ivId: number) {
    const token = getAccessToken?.() ?? "";
    try {
      // Thử GET /interview/:id/kit → có thể trả JSON { url } hoặc trực tiếp file (pdf/html)
      const res = await fetch(`${API_BASE}/interview/${ivId}/kit`, {
        method: "GET",
        credentials: "include",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const ctype = res.headers.get("Content-Type") || "";
      if (ctype.includes("application/json")) {
        const j = (await res.json()) as { url?: string };
        if (j?.url) {
          window.open(j.url, "_blank");
          return;
        }
      }
      // blob fallback
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      window.open(objectUrl, "_blank");
    } catch {
      toast.error("Kit chưa khả dụng (BE chưa có endpoint?)");
    }
  }

  async function refreshKit(ivId: number) {
    try {
      const res = await fetch(`${API_BASE}/interview/${ivId}/kit/regenerate`, {
        method: "POST",
        credentials: "include",
        headers: (() => {
          const t = getAccessToken?.() ?? "";
          return {
            "Content-Type": "application/json",
            ...(t ? { Authorization: `Bearer ${t}` } : {}),
          } as HeadersInit;
        })(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      toast.success("Đã regenerate Interview Kit");
    } catch {
      toast.error("Không regenerate được Kit (endpoint chưa có?)");
    }
  }

  async function resendReminders(ivId: number) {
    try {
      const res = await fetch(
        `${API_BASE}/interview/${ivId}/reminders/resend`,
        {
          method: "POST",
          credentials: "include",
          headers: (() => {
            const t = getAccessToken?.() ?? "";
            return {
              "Content-Type": "application/json",
              ...(t ? { Authorization: `Bearer ${t}` } : {}),
            } as HeadersInit;
          })(),
        }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      toast.success("Đã enqueue lại nhắc việc");
    } catch {
      toast.error("Không gửi lại nhắc việc (endpoint chưa có?)");
    }
  }

  async function nudgeFeedback(ivId: number) {
    try {
      const res = await fetch(`${API_BASE}/interview/${ivId}/feedback/nudge`, {
        method: "POST",
        credentials: "include",
        headers: (() => {
          const t = getAccessToken?.() ?? "";
          return {
            "Content-Type": "application/json",
            ...(t ? { Authorization: `Bearer ${t}` } : {}),
          } as HeadersInit;
        })(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      toast.success("Đã gửi nhắc nhở feedback");
    } catch {
      toast.error("Không gửi được nudge feedback (endpoint chưa có?)");
    }
  }

  async function openAnonymizedCv(
    iv: Interview,
    fallbackJobPostId?: number | null
  ) {
    const token = getAccessToken?.() ?? "";
    const tryOpen = async (url: string) => {
      const res = await fetch(url, {
        method: "GET",
        credentials: "include",
        redirect: "manual",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);
        window.open(objectUrl, "_blank");
        return true;
      }
      const loc = res.headers.get("Location");
      if (res.status >= 300 && res.status < 400 && loc) {
        window.open(loc, "_blank");
        return true;
      }
      return false;
    };

    // Ưu tiên endpoint theo interview
    const triedIv = await tryOpen(
      `${API_BASE}/interview/${iv.id}/cv/anonymized`
    );
    if (triedIv) return;

    // Fallback: theo application/jobPost nếu BE map sang anonymize util
    if (fallbackJobPostId) {
      const triedJp = await tryOpen(
        `${API_BASE}/applications/${fallbackJobPostId}/cv?anonymize=1`
      );
      if (triedJp) return;
    }

    toast.error("CV ẩn danh chưa khả dụng (endpoint chưa có?)");
  }

  /* ===================== RENDER ===================== */
  if (typeof companyId === "undefined") {
    return (
      <div className="p-6">
        <Card>
          <CardHeader>
            <CardTitle>Applications Admin</CardTitle>
            <CardDescription>Đang kiểm tra công ty…</CardDescription>
          </CardHeader>
          <CardContent>Vui lòng đợi hoặc chọn công ty của bạn.</CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Applications Admin
            </h1>
            <p className="text-muted-foreground">
              Theo dõi, phân tích và thao tác trên đơn ứng tuyển của công ty
              đang chọn.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              onClick={() => mutate()}
              title="Refresh"
            >
              <RefreshCcw className="mr-2 h-4 w-4" /> Refresh
            </Button>
          </div>
        </div>
      </motion.div>

      {/* KPIs */}
      <motion.div
        className="grid grid-cols-1 gap-4 md:grid-cols-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.05 }}
      >
        <Card className="bg-gradient-to-br from-sky-50 to-indigo-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarClock className="h-5 w-5" /> Tổng đơn
            </CardTitle>
            <CardDescription>Tổng số lượng đơn đã nộp</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-50 to-teal-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" /> Tiến trình
            </CardTitle>
            <CardDescription>
              Active (không tính Rejected/Withdrawn)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {stats.total - (stats.byStage.rejected + stats.byStage.withdrawn)}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-rose-50 to-fuchsia-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <XCircle className="h-5 w-5" /> Kết thúc
            </CardTitle>
            <CardDescription>Rejected + Withdrawn</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {stats.byStage.rejected + stats.byStage.withdrawn}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-end gap-4 md:flex-row">
            <div className="grid w-full gap-2 md:w-1/3">
              <Label>Tìm kiếm</Label>
              <Input
                placeholder="Từ khoá: công ty, vị trí, email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="grid w-full gap-2 md:w-1/4">
              <Label>Lọc theo stage</Label>
              <Select
                value={stageFilter}
                onValueChange={(v) => setStageFilter(v as any)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  {Object.keys(STAGE_ORDER).map((s) => (
                    <SelectItem
                      key={s}
                      value={s}
                    >
                      {STAGE_LABEL[s as Stage]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts + Table */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader>
            <CardTitle>Phân bố theo Stage</CardTitle>
            <CardDescription>
              Tỷ lệ các đơn theo trạng thái hiện tại
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Tooltip />
                <Legend />
                <Pie
                  data={stats.pie}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {stats.pie.map((entry, i) => (
                    <Cell
                      key={`cell-${i}`}
                      fill={colors[i % colors.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Danh sách Applications</CardTitle>
            <CardDescription>
              Chi tiết các đơn và thao tác nhanh
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="w-full">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vị trí</TableHead>
                    <TableHead>Công ty</TableHead>
                    <TableHead>Stage</TableHead>
                    <TableHead>Applied at</TableHead>
                    <TableHead className="text-right">Hành động</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading && (
                    <TableRow>
                      <TableCell colSpan={5}>Đang tải...</TableCell>
                    </TableRow>
                  )}
                  {!isLoading && filtered.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5}>
                        Không có kết quả phù hợp.
                      </TableCell>
                    </TableRow>
                  )}
                  {filtered.map((it) => (
                    <TableRow
                      key={it.jobPostId}
                      className="hover:bg-muted/50"
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="text-muted-foreground h-4 w-4" />
                          <div className="font-medium">
                            {it.job?.title ?? "(No title)"}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{it.job?.company?.name ?? "—"}</TableCell>
                      <TableCell>
                        <StageBadge stage={it.latestStage} />
                      </TableCell>
                      <TableCell>
                        <DateText value={it.appliedAt} />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => setDrawerId(it.jobPostId)}
                          >
                            <Eye className="mr-1 h-4 w-4" /> Timeline
                          </Button>
                          <Button
                            size="sm"
                            onClick={() =>
                              setStageDialog({
                                open: true,
                                jobPostId: it.jobPostId,
                                stage: it.latestStage,
                              })
                            }
                          >
                            <History className="mr-1 h-4 w-4" /> Update Stage
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openCv(it.jobPostId)}
                          >
                            <FileText className="mr-1 h-4 w-4" /> CV
                          </Button>
                          {it.latestStage !== "withdrawn" ? (
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => withdraw(it.jobPostId)}
                            >
                              <XCircle className="mr-1 h-4 w-4" /> Withdraw
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={() => resetApplied(it.jobPostId)}
                            >
                              <RefreshCcw className="mr-1 h-4 w-4" /> Reopen
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Stage Update Dialog */}
      <Dialog
        open={stageDialog.open}
        onOpenChange={(open) => setStageDialog((s) => ({ ...s, open }))}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cập nhật Stage</DialogTitle>
            <DialogDescription>
              Chọn stage mới cho application.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label>Stage</Label>
              <Select
                value={stageDialog.stage ?? undefined}
                onValueChange={(v) =>
                  setStageDialog((s) => ({ ...s, stage: v as Stage }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Chọn stage" />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(STAGE_ORDER).map((s) => (
                    <SelectItem
                      key={s}
                      value={s}
                    >
                      {STAGE_LABEL[s as Stage]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Ghi chú (tuỳ chọn)</Label>
              <Input
                placeholder="Note..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() =>
                setStageDialog({ open: false, jobPostId: null, stage: null })
              }
            >
              Huỷ
            </Button>
            <Button
              onClick={() => {
                if (stageDialog.jobPostId && stageDialog.stage) {
                  patchStage(
                    stageDialog.jobPostId,
                    stageDialog.stage,
                    note
                  ).catch((e) =>
                    toast.error("Lỗi", { description: String(e) })
                  );
                }
              }}
              disabled={!stageDialog.jobPostId || !stageDialog.stage}
            >
              Lưu
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Timeline + Interviews Drawer */}
      <Drawer
        open={drawerId !== null}
        onOpenChange={(o) => !o && setDrawerId(null)}
      >
        <DrawerContent>
          {/* NEW: Container cuộn riêng cho nội dung Drawer */}
          <div
            ref={drawerBodyRef}
            className="max-h-[90svh] overflow-y-auto"
          >
            <DrawerHeader>
              <DrawerTitle>Application #{drawerId}</DrawerTitle>
              <DrawerDescription>
                Timeline + quản lý phỏng vấn cho đơn này
              </DrawerDescription>
              <div className="mt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={scrollToInterviews}
                >
                  Đi đến phần Phỏng vấn
                </Button>
              </div>
            </DrawerHeader>

            <div className="grid grid-cols-1 gap-6 px-6 pb-6 lg:grid-cols-3">
              {/* Left: timeline */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Tiến trình</CardTitle>
                  <CardDescription>
                    Các mốc stage theo thời gian
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <div className="bg-muted absolute bottom-0 left-3 top-0 w-0.5" />
                    <div className="space-y-4">
                      <AnimatePresence>
                        {statusData?.stages?.map((s) => (
                          <motion.div
                            key={`${s.stage}-${s.sequence}-${s.enteredAt}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            className="relative pl-10"
                          >
                            <div className="bg-background absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-full border">
                              <ChevronRight className="h-4 w-4" />
                            </div>
                            <div className="flex items-center gap-2">
                              <StageBadge stage={s.stage} />
                              <span className="text-muted-foreground text-sm">
                                <DateText value={s.enteredAt} />
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Right: meta */}
              <Card>
                <CardHeader>
                  <CardTitle>Thông tin</CardTitle>
                  <CardDescription>Tóm tắt ứng viên & JD</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-muted-foreground text-sm">
                      Ứng viên
                    </div>
                    <div className="font-medium">
                      {statusData?.candidate?.displayName ?? "—"}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      {statusData?.candidate?.email}
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <div className="text-muted-foreground text-sm">Công ty</div>
                    <div className="font-medium">
                      {statusData?.job?.company?.name ?? "—"}
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground text-sm">Vị trí</div>
                    <div className="font-medium">
                      {statusData?.job?.title ?? "—"}
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground text-sm">
                      Trạng thái tin tuyển
                    </div>
                    <div className="font-medium">
                      {statusData?.job?.post?.status ?? "—"}
                    </div>
                  </div>
                  <Separator />
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => drawerId && openCv(drawerId!)}
                    >
                      <FileText className="mr-2 h-4 w-4" /> Xem CV
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Interviews block */}
            <div
              id="interviews"
              ref={interviewsRef}
              className="scroll-mt-24 px-6 pb-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarPlus2 className="h-5 w-5" />
                    Phỏng vấn
                  </CardTitle>
                  <CardDescription>
                    Schedule • Notes • Feedback • Consent • Propose slots •
                    Integrations • Kit • Queue • Utils
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!interviews?.length && (
                    <div className="text-muted-foreground">
                      Chưa có record phỏng vấn cho application này.
                    </div>
                  )}

                  {interviews?.map((iv) => (
                    <div
                      key={iv.id}
                      className="rounded-2xl border p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex flex-col">
                          <div className="font-semibold">
                            #{iv.id} — {iv.stageType} ({iv.status})
                          </div>
                          <div className="text-muted-foreground text-sm">
                            {iv.meetingProvider ?? "—"}{" "}
                            {iv.meetingLink ? (
                              <>
                                •{" "}
                                <a
                                  className="underline"
                                  href={iv.meetingLink}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Join
                                </a>
                              </>
                            ) : null}
                          </div>
                          <div className="text-sm">
                            <DateText value={iv.scheduledStart ?? null} /> →{" "}
                            <DateText value={iv.scheduledEnd ?? null} /> (
                            {iv.timezone ?? "UTC"})
                          </div>
                          {/* Assignments (panel) */}
                          {iv.assignments?.length ? (
                            <div className="mt-2 text-sm">
                              <span className="font-medium">Panel:</span>{" "}
                              {iv.assignments
                                .map(
                                  (a) =>
                                    `${a.role}#${a.interviewerId}${a.required ? "*" : ""}`
                                )
                                .join(", ")}
                            </div>
                          ) : null}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Button
                            size="sm"
                            onClick={() =>
                              setScheduleDlg((s) => ({
                                ...s,
                                open: true,
                                ivId: iv.id,
                                jobPostId: drawerId,
                                start: "",
                                end: "",
                                provider:
                                  (iv.meetingProvider as any) ?? "GOOGLE_MEET",
                              }))
                            }
                          >
                            <CalendarPlus2 className="mr-2 h-4 w-4" />
                            Schedule
                          </Button>

                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() =>
                              setNoteDlg({
                                open: true,
                                ivId: iv.id,
                                content: "",
                                visibility: "TEAM",
                              })
                            }
                          >
                            <NotebookPen className="mr-2 h-4 w-4" />
                            Note
                          </Button>

                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              setFbDlg({
                                open: true,
                                ivId: iv.id,
                                overall: undefined,
                                ratingsText:
                                  '{"problem_solving":3,"system_design":3}',
                                reasons: "",
                                recommendation: undefined,
                                submit: true,
                              })
                            }
                          >
                            <MessagesSquare className="mr-2 h-4 w-4" />
                            Feedback
                          </Button>

                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={async () => {
                              try {
                                // Demo toggle nhanh: nếu có meetingLink coi như đang bật → tắt; ngược lại bật
                                const now = !!iv.meetingLink;
                                await toggleConsent(iv.id, !now);
                                toast.success(
                                  now
                                    ? "Đã huỷ consent recording"
                                    : "Đã bật consent recording"
                                );
                              } catch (e) {
                                toast.error("Consent lỗi", {
                                  description: String(e),
                                });
                              }
                            }}
                          >
                            <ShieldCheck className="mr-2 h-4 w-4" />
                            Toggle Consent (ghi âm)
                          </Button>
                        </div>
                      </div>

                      {/* Propose slots */}
                      <div className="mt-4 grid gap-3 md:grid-cols-3">
                        {/*<div className="grid gap-1">*/}
                        {/*  <Label>Start</Label>*/}
                        {/*  <Input*/}
                        {/*    type="datetime-local"*/}
                        {/*    value={proposedForIv === iv.id ? proposedStart : ""}*/}
                        {/*    onChange={(e) => {*/}
                        {/*      setProposedForIv(iv.id);*/}
                        {/*      setProposedStart(e.target.value);*/}
                        {/*    }}*/}
                        {/*  />*/}
                        {/*</div>*/}
                        <div className="grid gap-1">
                          <Label>Start</Label>
                          <DateTimePicker
                            valueISO={
                              proposedForIv === iv.id
                                ? proposedStart
                                : undefined
                            }
                            onChangeISO={(iso) => {
                              setProposedForIv(iv.id);
                              setProposedStart(iso);
                            }}
                          />
                        </div>
                        {/*<div className="grid gap-1">*/}
                        {/*  <Label>End</Label>*/}
                        {/*  <Input*/}
                        {/*    type="datetime-local"*/}
                        {/*    value={proposedForIv === iv.id ? proposedEnd : ""}*/}
                        {/*    onChange={(e) => {*/}
                        {/*      setProposedForIv(iv.id);*/}
                        {/*      setProposedEnd(e.target.value);*/}
                        {/*    }}*/}
                        {/*  />*/}
                        {/*</div>*/}
                        <div className="grid gap-1">
                          <Label>End</Label>
                          <DateTimePicker
                            valueISO={
                              proposedForIv === iv.id ? proposedEnd : undefined
                            }
                            onChangeISO={(iso) => {
                              setProposedForIv(iv.id);
                              setProposedEnd(iso);
                            }}
                          />
                        </div>
                        <div className="flex items-end">
                          <Button
                            className="w-full"
                            variant="secondary"
                            onClick={async () => {
                              const sid =
                                proposedForIv === iv.id ? proposedStart : "";
                              const eid =
                                proposedForIv === iv.id ? proposedEnd : "";
                              if (!sid || !eid) {
                                toast.error("Chọn thời gian hợp lệ");
                                return;
                              }
                              try {
                                await proposeSlots(iv.id, [
                                  {
                                    start: new Date(sid).toISOString(),
                                    end: new Date(eid).toISOString(),
                                  },
                                ]);
                                toast.success("Đã gửi đề xuất khung giờ");
                                setProposedStart("");
                                setProposedEnd("");
                                setProposedForIv(null);
                              } catch (e) {
                                toast.error("Propose slots lỗi", {
                                  description: String(e),
                                });
                              }
                            }}
                          >
                            <SendHorizonal className="mr-2 h-4 w-4" />
                            Propose
                          </Button>
                        </div>
                      </div>

                      {/* Integrations • Kit • Queue • Utils */}
                      <Separator className="my-4" />
                      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              if (iv.calendarEventId)
                                copyText(iv.calendarEventId);
                              else
                                toast("Chưa có calendarEventId", {
                                  icon: <AlertTriangle className="h-4 w-4" />,
                                });
                            }}
                          >
                            <Copy className="mr-2 h-4 w-4" /> Copy Event ID
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              if (iv.meetingLink) copyText(iv.meetingLink);
                              else
                                toast("Chưa có meeting link", {
                                  icon: <AlertTriangle className="h-4 w-4" />,
                                });
                            }}
                          >
                            <ExternalLink className="mr-2 h-4 w-4" /> Copy Join
                            Link
                          </Button>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              if (iv.scheduledStart && iv.scheduledEnd) {
                                downloadIcs(
                                  `interview-${iv.id}`,
                                  iv.scheduledStart,
                                  iv.scheduledEnd,
                                  `Interview #${iv.id} (${iv.stageType})`
                                );
                              } else {
                                toast("Chưa có thời gian để tạo ICS", {
                                  icon: <AlertTriangle className="h-4 w-4" />,
                                });
                              }
                            }}
                          >
                            <Download className="mr-2 h-4 w-4" /> Tải ICS
                          </Button>

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openAnonymizedCv(iv, drawerId)}
                          >
                            <FileText className="mr-2 h-4 w-4" /> CV ẩn danh
                          </Button>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openKit(iv.id)}
                          >
                            <ExternalLink className="mr-2 h-4 w-4" /> Open Kit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => refreshKit(iv.id)}
                          >
                            <RefreshCcw className="mr-2 h-4 w-4" /> Refresh Kit
                          </Button>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => resendReminders(iv.id)}
                          >
                            <SendHorizonal className="mr-2 h-4 w-4" /> Resend
                            Reminders
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => nudgeFeedback(iv.id)}
                          >
                            <MessagesSquare className="mr-2 h-4 w-4" /> Nudge
                            Feedback
                          </Button>
                        </div>
                      </div>

                      {/* Feedback list (đọc từ API) */}
                      <FeedbackList ivId={iv.id} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <DrawerFooter>
              <Button
                variant="outline"
                onClick={() => setDrawerId(null)}
              >
                Đóng
              </Button>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>

      {/* Schedule Interview Dialog */}
      <Dialog
        open={scheduleDlg.open}
        onOpenChange={(o) => setScheduleDlg((s) => ({ ...s, open: o }))}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Lên lịch phỏng vấn</DialogTitle>
            <DialogDescription>
              Chọn nền tảng & thời gian. Có thể tạo sự kiện lịch tự động.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div className="grid gap-2">
              <Label>Provider</Label>
              <Select
                value={scheduleDlg.provider}
                onValueChange={(v) =>
                  setScheduleDlg((s) => ({ ...s, provider: v as any }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GOOGLE_MEET">Google Meet</SelectItem>
                  <SelectItem value="ZOOM">Zoom</SelectItem>
                  <SelectItem value="TEAMS">Microsoft Teams</SelectItem>
                  <SelectItem value="OTHER">Khác</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/*<div className="grid gap-2">*/}
            {/*  <Label>Bắt đầu</Label>*/}
            {/*  <Input*/}
            {/*    type="datetime-local"*/}
            {/*    value={scheduleDlg.start}*/}
            {/*    onChange={(e) =>*/}
            {/*      setScheduleDlg((s) => ({ ...s, start: e.target.value }))*/}
            {/*    }*/}
            {/*  />*/}
            {/*</div>*/}
            <div className="grid gap-2">
              <Label>Bắt đầu</Label>
              <DateTimePicker
                valueISO={scheduleDlg.start}
                onChangeISO={(iso) =>
                  setScheduleDlg((s) => ({ ...s, start: iso }))
                }
              />
            </div>
            {/*<div className="grid gap-2">*/}
            {/*  <Label>Kết thúc</Label>*/}
            {/*  <Input*/}
            {/*    type="datetime-local"*/}
            {/*    value={scheduleDlg.end}*/}
            {/*    onChange={(e) =>*/}
            {/*      setScheduleDlg((s) => ({ ...s, end: e.target.value }))*/}
            {/*    }*/}
            {/*  />*/}
            {/*</div>*/}
            <div className="grid gap-2">
              <Label>Kết thúc</Label>
              <DateTimePicker
                valueISO={scheduleDlg.end}
                onChangeISO={(iso) =>
                  setScheduleDlg((s) => ({ ...s, end: iso }))
                }
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                id="createEvent"
                type="checkbox"
                checked={scheduleDlg.createEvent}
                onChange={(e) =>
                  setScheduleDlg((s) => ({
                    ...s,
                    createEvent: e.target.checked,
                  }))
                }
              />
              <Label htmlFor="createEvent">Tạo sự kiện lịch</Label>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setScheduleDlg((s) => ({ ...s, open: false }))}
            >
              Huỷ
            </Button>
            <Button
              onClick={async () => {
                if (!scheduleDlg.ivId || !scheduleDlg.start || !scheduleDlg.end)
                  return;
                const startISO = new Date(scheduleDlg.start).toISOString();
                const endISO = new Date(scheduleDlg.end).toISOString();
                try {
                  await scheduleInterview(
                    scheduleDlg.ivId,
                    scheduleDlg.provider,
                    startISO,
                    endISO,
                    scheduleDlg.createEvent
                  );
                  toast.success("Đã lên lịch phỏng vấn");
                  setScheduleDlg((s) => ({ ...s, open: false }));
                  mutateInterviews();
                } catch (e) {
                  toast.error("Lỗi lên lịch", { description: String(e) });
                }
              }}
            >
              Lưu lịch
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Note Dialog */}
      <Dialog
        open={noteDlg.open}
        onOpenChange={(o) => setNoteDlg((s) => ({ ...s, open: o }))}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Thêm ghi chú</DialogTitle>
            <DialogDescription>Gắn vào interview đang chọn</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div className="grid gap-2">
              <Label>Nội dung</Label>
              <Input
                placeholder="Ghi chú…"
                value={noteDlg.content}
                onChange={(e) =>
                  setNoteDlg((s) => ({ ...s, content: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Visibility</Label>
              <Select
                value={noteDlg.visibility}
                onValueChange={(v) =>
                  setNoteDlg((s) => ({ ...s, visibility: v as NoteVisibility }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Visibility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TEAM">TEAM</SelectItem>
                  <SelectItem value="INTERNAL">INTERNAL</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>At second (tuỳ chọn)</Label>
              <Input
                type="number"
                placeholder="e.g., 120"
                value={noteDlg.atSecond ?? ""}
                onChange={(e) =>
                  setNoteDlg((s) => ({
                    ...s,
                    atSecond: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  }))
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setNoteDlg((s) => ({ ...s, open: false }))}
            >
              Huỷ
            </Button>
            <Button
              onClick={async () => {
                if (!noteDlg.ivId || !noteDlg.content.trim()) return;
                try {
                  await addInterviewNote(
                    noteDlg.ivId,
                    noteDlg.content.trim(),
                    noteDlg.visibility,
                    noteDlg.atSecond
                  );
                  toast.success("Đã thêm note");
                  setNoteDlg((s) => ({ ...s, open: false }));
                } catch (e) {
                  toast.error("Lỗi thêm note", { description: String(e) });
                }
              }}
            >
              Lưu
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Feedback Dialog */}
      <Dialog
        open={fbDlg.open}
        onOpenChange={(o) => setFbDlg((s) => ({ ...s, open: o }))}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Gửi feedback</DialogTitle>
            <DialogDescription>
              Điểm tổng quan, ratings (JSON), lý do và recommendation
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div className="grid gap-2">
              <Label>Overall (1-5)</Label>
              <Input
                type="number"
                min={1}
                max={5}
                value={fbDlg.overall ?? ""}
                onChange={(e) =>
                  setFbDlg((s) => ({
                    ...s,
                    overall: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Ratings JSON (key → number)</Label>
              <Input
                value={fbDlg.ratingsText}
                onChange={(e) =>
                  setFbDlg((s) => ({ ...s, ratingsText: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Reasons</Label>
              <Input
                value={fbDlg.reasons}
                onChange={(e) =>
                  setFbDlg((s) => ({ ...s, reasons: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Recommendation</Label>
              <Select
                value={fbDlg.recommendation}
                onValueChange={(v) =>
                  setFbDlg((s) => ({ ...s, recommendation: v as Decision }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Chọn recommendation" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="STRONG_YES">STRONG_YES</SelectItem>
                  <SelectItem value="YES">YES</SelectItem>
                  <SelectItem value="LEANING_NO">LEANING_NO</SelectItem>
                  <SelectItem value="NO">NO</SelectItem>
                  <SelectItem value="STRONG_NO">STRONG_NO</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="fbSubmit"
                type="checkbox"
                checked={fbDlg.submit}
                onChange={(e) =>
                  setFbDlg((s) => ({ ...s, submit: e.target.checked }))
                }
              />
              <Label htmlFor="fbSubmit">
                Đánh dấu submit (mở khoá xem feedback khác)
              </Label>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setFbDlg((s) => ({ ...s, open: false }))}
            >
              Huỷ
            </Button>
            <Button
              onClick={async () => {
                if (!fbDlg.ivId) return;
                let ratings: Record<string, number> | undefined = undefined;
                try {
                  ratings = fbDlg.ratingsText
                    ? (JSON.parse(fbDlg.ratingsText) as Record<string, number>)
                    : undefined;
                } catch {
                  toast.error("Ratings JSON không hợp lệ");
                  return;
                }
                try {
                  await submitFeedback(fbDlg.ivId, {
                    overall: fbDlg.overall,
                    ratings,
                    reasons: fbDlg.reasons || undefined,
                    recommendation: fbDlg.recommendation,
                    submit: fbDlg.submit,
                  });
                  toast.success("Đã gửi feedback");
                  setFbDlg((s) => ({ ...s, open: false }));
                } catch (e) {
                  toast.error("Lỗi gửi feedback", { description: String(e) });
                }
              }}
            >
              Gửi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* (Optional) Apply via file quick action demo - placeholder */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UploadCloud className="h-5 w-5" /> Nộp đơn (upload CV)
          </CardTitle>
          <CardDescription>
            Minh hoạ endpoint apply-file. Tích hợp thực chiến có thể đặt tại
            trang Job Detail.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-muted-foreground text-sm">
            Endpoint: <code>/applications/apply-file?jobPostId=...</code> —
            multipart field <code>file</code>.
          </div>
        </CardContent>
      </Card>
      {/* ===== Interview Admin (Question / Bank / Rubric) ===== */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Quản trị Interview: Question • Bank • Rubric
          </CardTitle>
          <CardDescription>
            Tạo/sửa câu hỏi, ngân hàng câu hỏi và rubric để dùng trong các vòng
            phỏng vấn.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs
            defaultValue="questions"
            className="w-full"
          >
            <TabsList>
              <TabsTrigger value="questions">Questions</TabsTrigger>
              <TabsTrigger value="banks">Question Banks</TabsTrigger>
              <TabsTrigger value="rubrics">Rubrics</TabsTrigger>
            </TabsList>

            <TabsContent
              value="questions"
              className="mt-4"
            >
              <QuestionsPanel />
            </TabsContent>

            <TabsContent
              value="banks"
              className="mt-4"
            >
              <QuestionBanksPanel />
            </TabsContent>

            <TabsContent
              value="rubrics"
              className="mt-4"
            >
              <RubricsPanel />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

/* --------- Feedback List (read-only with lock rule) ---------- */
function FeedbackList({ ivId }: { ivId: number }) {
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
