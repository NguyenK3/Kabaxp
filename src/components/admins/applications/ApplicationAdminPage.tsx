"use client";

import React, { useEffect, useMemo, useState } from "react";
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
import { Separator } from "@/components/ui/separator";

import { toast } from "sonner";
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
  Mail,
} from "lucide-react";

import { getAccessToken } from "@/api/token";
import QuestionsSetupPage from "@/components/admins/interviews/QuestionsPage";
import {
  addInterviewNote,
  API_BASE,
  authFetcher,
  proposeSlots,
  scheduleInterview,
  submitFeedback,
  toggleConsent,
  useApplications,
  useAssessmentResult,
  useInterviews,
  useResetAssessmentTestForCandidate,
  useReviewAssessment,
  useStatus,
} from "@/components/admins/interviews/api";
import {
  Decision,
  Interview,
  IvStage,
  NoteVisibility,
  Stage,
  STAGE_LABEL,
  STAGE_ORDER,
} from "@/components/admins/interviews/type";
import {
  copyText,
  DateText,
  DateTimePicker,
  downloadIcs,
  FeedbackList,
  StageBadge,
} from "@/components/admins/interviews/helper";
import { Textarea } from "@/components/ui/textarea";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const STAGE_TO_IV_STAGE: Partial<Record<Stage, IvStage[]>> = {
  screening: ["SCREENING"],
  interview_tech: ["TECH"],
  interview_manager: ["MANAGER"],
};

function ApplicationsAdminInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const [cvListOpen, setCvListOpen] = useState(false);

  // companyId: lấy từ URL hoặc localStorage; nếu thiếu -> chuyển qua chọn công ty
  const [companyId, setCompanyId] = useState<number | undefined>(undefined);
  useEffect(() => {
    const fromUrl = sp.get("companyId");
    if (fromUrl && !Number.isNaN(Number(fromUrl))) {
      const n = Number(fromUrl);
      setCompanyId(n);
      try {
        localStorage.setItem("companyId", String(n));
      } catch {
        /* empty */
      }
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

  // Assessment dialog (Question Bank / Questions / Rubric / Test)
  const [assessmentDlg, setAssessmentDlg] = useState<{
    open: boolean;
    jobPostId: number | null;
  }>({ open: false, jobPostId: null });

  // Offer dialog
  const [offerDlg, setOfferDlg] = useState<{
    open: boolean;
    jobPostId: number | null;
    toEmail: string;
    subject: string;
    body: string;
  }>({
    open: false,
    jobPostId: null,
    toEmail: "",
    subject: "",
    body: "",
  });

  // Propose slots UI (theo interview)
  const [proposedStart, setProposedStart] = useState("");
  const [proposedEnd, setProposedEnd] = useState("");
  const [proposedForIv, setProposedForIv] = useState<number | null>(null);

  // stage đang chọn trong timeline (chi tiết + phỏng vấn + actions)
  const [selectedStageIndex, setSelectedStageIndex] = useState<number | null>(
    null
  );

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

  const currentApp = useMemo(
    () =>
      drawerId !== null
        ? (list.find((it) => it.jobPostId === drawerId) ?? null)
        : null,
    [list, drawerId]
  );

  // auto-select stage cuối cùng khi mở/refresh status
  useEffect(() => {
    if (statusData?.stages?.length) {
      setSelectedStageIndex(statusData.stages.length - 1);
    } else {
      setSelectedStageIndex(null);
    }
  }, [statusData?.stages?.length]);

  const candidateId =
    statusData?.candidate?.id ?? currentApp?.candidate?.id ?? undefined;

  const { data: assessmentResult, isLoading: loadingAssessment } =
    useAssessmentResult(drawerId ?? undefined, candidateId);

  const [scoreInput, setScoreInput] = React.useState<string>("");
  const [commentInput, setCommentInput] = React.useState<string>("");

  const reviewMutation = useReviewAssessment(
    drawerId as number,
    candidateId as number
  );

  const resetMutation = useResetAssessmentTestForCandidate(
    drawerId as number,
    candidateId as number
  );

  const handleResetAssessment = async () => {
    const ok = confirm(
      "Reset bài Assessment của ứng viên này? Kết quả và bài làm sẽ bị xoá."
    );
    if (!ok) return;

    try {
      await resetMutation.mutateAsync();
      alert("Đã reset Assessment Test cho ứng viên.");
    } catch (e) {
      console.error(e);
      alert("Reset thất bại, vui lòng thử lại.");
    }
  };

  const questionTextMap = useMemo(() => {
    const t = assessmentResult?.assessmentTest;
    if (!t) return new Map<string, string>();

    // ưu tiên questionMap nếu có
    if (t.questionMap) {
      return new Map(
        Object.entries(t.questionMap).map(([id, text]) => [String(id), text])
      );
    }

    // fallback từ interviews[]
    if (t.questions?.length) {
      return new Map(t.questions.map((q) => [String(q.id), q.text]));
    }

    return new Map<string, string>();
  }, [assessmentResult?.assessmentTest]);

  /* =============== Mutations =============== */

  async function sendOfferEmail(
    jobPostId: number,
    payload: { to: string; subject: string; body: string }
  ) {
    await authFetcher(`${API_BASE}/applications/${jobPostId}/offer/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  }

  async function patchStage(jobPostId: number, stage: Stage, noteOpt?: string) {
    await authFetcher(`${API_BASE}/applications/${jobPostId}/stage`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage, note: noteOpt }),
    });

    setStageDialog({ open: false, jobPostId: null, stage: null });
    setNote("");
    mutate();

    // Nếu Drawer đang mở đúng application này thì reload interviews
    if (drawerId === jobPostId) {
      mutateInterviews();
    }

    // Đảm bảo Drawer mở đúng application này
    setDrawerId(jobPostId);

    let handled = false;

    // 1. Các stage phỏng vấn → mở dialog Schedule và show toast hướng dẫn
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
          setScheduleDlg((prev) => ({
            ...prev,
            open: true,
            jobPostId,
            ivId: target.id,
            start: "",
            end: "",
            provider:
              (target.meetingProvider as any) ?? prev.provider ?? "GOOGLE_MEET",
            createEvent: true,
          }));
          toast("Tiếp theo: hẹn lịch phỏng vấn", {
            description:
              "Chọn thời gian và lưu lại để gửi link meeting cho ứng viên.",
          });
        } else {
          toast("Chưa có interview cho stage này", {
            description:
              "Hãy tạo interview ở backend rồi quay lại để schedule.",
          });
        }
        handled = true;
      } catch (e) {
        toast.error("Không lấy được danh sách interview", {
          description: String(e),
        });
        handled = true;
      } finally {
        mutateInterviews();
      }
    }

    // 2. Assessment Test → mở dialog Questions/Bank/Rubric/Test
    if (stage === "assessment") {
      setAssessmentDlg({ open: true, jobPostId });
      toast("Tiếp theo: tạo Assessment Test", {
        description:
          "Dialog vừa mở sẽ giúp bạn tạo Question Bank, Questions, Rubric và bài test cho ứng viên.",
      });
      handled = true;
    }

    // 3. Offer Extended → mở dialog gửi offer email
    if (stage === "offer_extended") {
      const candidateEmail =
        statusData?.candidate?.email ?? currentApp?.candidate?.email ?? "";
      const jobTitle = statusData?.job?.title ?? currentApp?.job?.title ?? "";
      const candidateName =
        statusData?.candidate?.displayName ??
        currentApp?.candidate?.displayName ??
        "";

      setOfferDlg({
        open: true,
        jobPostId,
        toEmail: candidateEmail,
        subject: jobTitle
          ? `Offer cho vị trí ${jobTitle}`
          : "Thư mời nhận việc",
        body:
          `Chào bạn ${candidateName || ""},\n\n` +
          `Chúng tôi rất vui được gửi đến bạn offer cho vị trí ${
            jobTitle || "ứng tuyển"
          }.\n\n` +
          `Vui lòng phản hồi email này để xác nhận đồng ý hoặc trao đổi thêm nếu bạn có câu hỏi.\n\n` +
          `Trân trọng,\nHR`,
      });

      toast("Tiếp theo: gửi Offer cho ứng viên", {
        description:
          "Soạn email và gửi cho ứng viên. Sau khi ứng viên đồng ý, hãy cập nhật stage sang Offer Accepted.",
      });
      handled = true;
    }

    // 4. Các stage khác → toast chung
    if (!handled) {
      toast.success("Stage updated", {
        description: `${STAGE_LABEL[stage]} applied.`,
      });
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
  // async function openCv(jobPostId: number) {
  //   const token = getAccessToken?.() ?? "";
  //   try {
  //     const res = await fetch(`${API_BASE}/applications/${jobPostId}/cv`, {
  //       method: "GET",
  //       credentials: "include",
  //       redirect: "manual",
  //       headers: token ? { Authorization: `Bearer ${token}` } : {},
  //     });
  //     const loc = res.headers.get("Location");
  //     if (res.status >= 300 && res.status < 400 && loc) {
  //       window.open(loc, "_blank");
  //       return;
  //     }
  //     const blob = await res.blob();
  //     const objectUrl = URL.createObjectURL(blob);
  //     window.open(objectUrl, "_blank");
  //   } catch (e) {
  //     toast.error("Không thể mở CV", { description: String(e) });
  //   }
  // }

  async function openCv(jobPostId: number) {
    const token = getAccessToken?.() ?? "";

    try {
      const res = await fetch(`${API_BASE}/applications/${jobPostId}/cv`, {
        method: "GET",
        credentials: "include",
        redirect: "manual",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      // 1) Redirect: mở Location (nếu đọc được)
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get("Location");
        if (loc && /^https?:\/\//i.test(loc)) {
          window.open(loc, "_blank", "noopener,noreferrer");
          return;
        }
        throw new Error(
          "Server trả redirect nhưng frontend không đọc được header Location. Cần expose Location ở backend (CORS)."
        );
      }

      // 2) Nếu 401/403/404 thì báo rõ, đừng parse JSON bừa
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`HTTP ${res.status}. ${text?.slice(0, 200) || ""}`);
      }

      // 3) Nếu backend trả thẳng file (200 application/pdf) thì mở bằng download URL tạm thời
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/pdf")) {
        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);
        window.open(objectUrl, "_blank", "noopener,noreferrer");
        // Optionally revoke later:
        // setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
        return;
      }

      // 4) Nếu backend thực sự trả JSON thì parse, nhưng chỉ khi content-type là json
      if (ct.includes("application/json")) {
        const data = (await res.json()) as { url?: string };
        if (data.url && /^https?:\/\//i.test(data.url)) {
          window.open(data.url, "_blank", "noopener,noreferrer");
          return;
        }
        throw new Error("JSON không có field url hợp lệ");
      }

      // 5) Fallback: không biết format
      const text = await res.text().catch(() => "");
      throw new Error(`Unexpected response: ${ct}. ${text.slice(0, 200)}`);
    } catch (e) {
      toast.error("Không thể mở CV", { description: String(e) });
    }
  }

  // ====== Integrations / Kit / Queue / Utils actions (defensive) ======
  async function openKit(ivId: number) {
    const token = getAccessToken?.() ?? "";
    try {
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

    // Fallback: theo application/jobPost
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
      <QueryClientProvider client={queryClient}>
        <div className="p-6">
          <Card>
            <CardHeader>
              <CardTitle>Applications Admin</CardTitle>
              <CardDescription>Đang kiểm tra công ty…</CardDescription>
            </CardHeader>
            <CardContent>Vui lòng đợi hoặc chọn công ty của bạn.</CardContent>
          </Card>
        </div>
      </QueryClientProvider>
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
              Mỗi đơn thao tác chi tiết qua nút Timeline.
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
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => setDrawerId(it.jobPostId)}
                        >
                          <Eye className="mr-1 h-4 w-4" /> Timeline
                        </Button>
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
        onOpenChange={(open) =>
          setStageDialog((s) => ({
            ...s,
            open,
            ...(open ? {} : { stage: null }),
          }))
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cập nhật Stage</DialogTitle>
            <DialogDescription>
              Chọn stage mới cho application. Sau khi lưu sẽ mở các bước tiếp
              theo (Schedule / Assessment / Offer) tương ứng.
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

      {/* Timeline + Details Drawer */}
      <Drawer
        open={drawerId !== null}
        onOpenChange={(o) => !o && setDrawerId(null)}
      >
        <DrawerContent>
          <div className="max-h-[90svh] overflow-y-auto">
            <DrawerHeader>
              <DrawerTitle>
                {currentApp?.candidate?.displayName
                  ? `${currentApp.candidate.displayName} — ${
                      currentApp.job?.title ?? "Application"
                    }`
                  : `Application #${drawerId}`}
              </DrawerTitle>
              <DrawerDescription>
                Timeline stage + chi tiết phỏng vấn + offer cho đơn này.
              </DrawerDescription>
            </DrawerHeader>

            <div className="grid grid-cols-1 gap-6 px-6 pb-6 lg:grid-cols-3">
              {/* LEFT: Candidate info + actions chung */}
              <Card className="lg:col-span-1">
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
                    {statusData?.candidate?.phoneNumber ? (
                      <div className="text-muted-foreground text-sm">
                        {statusData.candidate.phoneNumber}
                      </div>
                    ) : null}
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

                  <div>
                    <div className="text-muted-foreground text-sm">
                      Stage hiện tại
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      {currentApp ? (
                        <StageBadge stage={currentApp.latestStage} />
                      ) : (
                        <span>-</span>
                      )}
                      {currentApp?.appliedAt ? (
                        <span className="text-muted-foreground text-xs">
                          Applied: <DateText value={currentApp.appliedAt} />
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <Separator />

                  <div className="flex flex-wrap gap-2">
                    {/*<Button*/}
                    {/*  variant="secondary"*/}
                    {/*  onClick={() => drawerId && openCv(drawerId)}*/}
                    {/*>*/}
                    {/*  <FileText className="mr-2 h-4 w-4" /> Xem CV*/}
                    {/*</Button>*/}
                    <Button
                      variant="secondary"
                      onClick={() => setCvListOpen(true)}
                      disabled={!drawerId}
                    >
                      <FileText className="mr-2 h-4 w-4" /> Danh sách CV
                    </Button>

                    {currentApp ? (
                      currentApp.latestStage !== "withdrawn" ? (
                        <Button
                          variant="destructive"
                          onClick={() => withdraw(currentApp.jobPostId)}
                        >
                          <XCircle className="mr-2 h-4 w-4" /> Withdraw
                        </Button>
                      ) : (
                        <Button
                          variant="secondary"
                          onClick={() => resetApplied(currentApp.jobPostId)}
                        >
                          <RefreshCcw className="mr-2 h-4 w-4" /> Reopen
                        </Button>
                      )
                    ) : null}
                  </div>
                </CardContent>
              </Card>

              {/* RIGHT: Timeline + stage detail (phỏng vấn / assessment / offer) */}
              <Card className="lg:col-span-2">
                <CardHeader className="flex flex-row items-center justify-between gap-2">
                  <div>
                    <CardTitle>Tiến trình</CardTitle>
                    <CardDescription>
                      Các mốc stage theo thời gian (click để xem chi tiết +
                      phỏng vấn).
                    </CardDescription>
                  </div>
                  <Button
                    size="sm"
                    onClick={() =>
                      setStageDialog({
                        open: true,
                        jobPostId: drawerId,
                        stage: currentApp?.latestStage ?? null,
                      })
                    }
                  >
                    <History className="mr-1 h-4 w-4" /> Update Stage
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <div className="bg-muted absolute bottom-0 left-3 top-0 w-0.5" />
                    <div className="space-y-4">
                      <AnimatePresence>
                        {statusData?.stages?.map((s, idx) => (
                          <motion.div
                            key={`${s.stage}-${s.sequence}-${s.enteredAt}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            whileHover={{ scale: 1.01 }}
                            onClick={() => setSelectedStageIndex(idx)}
                            className={`bg-background/60 relative cursor-pointer rounded-lg border p-2 pl-10 transition ${
                              selectedStageIndex === idx
                                ? "border-primary shadow-sm"
                                : "border-border"
                            }`}
                          >
                            <div className="bg-background absolute left-0 top-4 flex h-6 w-6 items-center justify-center rounded-full border">
                              <ChevronRight className="h-4 w-4" />
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <StageBadge stage={s.stage} />
                              <span className="text-muted-foreground text-xs">
                                Entered: <DateText value={s.enteredAt} />
                              </span>
                              {s.exitedAt ? (
                                <span className="text-muted-foreground text-xs">
                                  • Exited: <DateText value={s.exitedAt} />
                                </span>
                              ) : null}
                              <span className="text-muted-foreground text-xs">
                                • Seq #{s.sequence}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Panel chi tiết stage + phỏng vấn / assessment / offer */}
                  {selectedStageIndex !== null &&
                    statusData?.stages?.[selectedStageIndex] && (
                      <div className="bg-muted/40 mt-4 rounded-lg border p-3 text-sm">
                        {(() => {
                          const s = statusData.stages[selectedStageIndex!];
                          const ivStageTypes = STAGE_TO_IV_STAGE[s.stage] ?? [];
                          const ivsForStage =
                            ivStageTypes.length && interviews
                              ? interviews.filter((iv) =>
                                  ivStageTypes.includes(iv.stageType)
                                )
                              : [];

                          return (
                            <>
                              <div className="text-muted-foreground mb-1 text-xs font-semibold uppercase">
                                Chi tiết stage
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                <StageBadge stage={s.stage} />
                                <span className="text-muted-foreground text-xs">
                                  Sequence #{s.sequence}
                                </span>
                              </div>
                              <div className="text-muted-foreground mt-1 text-xs">
                                Entered: <DateText value={s.enteredAt} />
                                {s.exitedAt ? (
                                  <>
                                    {" "}
                                    • Exited: <DateText value={s.exitedAt} />
                                  </>
                                ) : null}
                              </div>

                              {/* Copy ngắn mô tả flow cho từng stage */}
                              <div className="text-muted-foreground mt-2 text-xs">
                                {s.stage === "screening" &&
                                  "Stage Screening: hẹn lịch phỏng vấn sơ bộ, sau đó ghi chú và feedback."}
                                {s.stage === "assessment" &&
                                  "Stage Assessment: tạo question bank, interviews, rubric và bài test cho ứng viên."}
                                {s.stage === "interview_tech" &&
                                  "Stage Tech Interview: hẹn lịch / tạo bài test kỹ thuật, ghi chú và feedback."}
                                {s.stage === "interview_manager" &&
                                  "Stage Manager Interview: hẹn lịch / test, sau đó note & feedback."}
                                {s.stage === "offer_extended" &&
                                  "Stage Offer Extended: gửi email offer cho ứng viên và chờ phản hồi."}
                              </div>

                              {/* Interview details embedded vào chi tiết stage */}
                              {ivStageTypes.length > 0 && (
                                <>
                                  <Separator className="my-3" />
                                  <div className="text-xs font-semibold">
                                    Phỏng vấn cho stage này
                                  </div>
                                  {!ivsForStage.length && (
                                    <div className="text-muted-foreground mt-1 text-xs">
                                      Chưa có record phỏng vấn cho stage này.
                                      Sau khi backend tạo interview, bạn có thể
                                      schedule tại đây.
                                    </div>
                                  )}
                                  <div className="mt-3 space-y-4">
                                    {ivsForStage.map((iv) => (
                                      <div
                                        key={iv.id}
                                        className="rounded-2xl border p-3"
                                      >
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                          <div className="flex flex-col">
                                            <div className="font-semibold">
                                              #{iv.id} — {iv.stageType} (
                                              {iv.status})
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
                                              <DateText
                                                value={
                                                  iv.scheduledStart ?? null
                                                }
                                              />{" "}
                                              →{" "}
                                              <DateText
                                                value={iv.scheduledEnd ?? null}
                                              />{" "}
                                              ({iv.timezone ?? "UTC"})
                                            </div>
                                            {iv.assignments?.length ? (
                                              <div className="mt-2 text-sm">
                                                <span className="font-medium">
                                                  Panel:
                                                </span>{" "}
                                                {iv.assignments
                                                  .map(
                                                    (a) =>
                                                      `${a.role}#${a.interviewerId}${
                                                        a.required ? "*" : ""
                                                      }`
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
                                                    (iv.meetingProvider as any) ??
                                                    "GOOGLE_MEET",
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
                                                  const now = !!iv.meetingLink;
                                                  await toggleConsent(
                                                    iv.id,
                                                    !now
                                                  );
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
                                          <div className="grid gap-1">
                                            <Label>End</Label>
                                            <DateTimePicker
                                              valueISO={
                                                proposedForIv === iv.id
                                                  ? proposedEnd
                                                  : undefined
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
                                                  proposedForIv === iv.id
                                                    ? proposedStart
                                                    : "";
                                                const eid =
                                                  proposedForIv === iv.id
                                                    ? proposedEnd
                                                    : "";
                                                if (!sid || !eid) {
                                                  toast.error(
                                                    "Chọn thời gian hợp lệ"
                                                  );
                                                  return;
                                                }
                                                try {
                                                  await proposeSlots(iv.id, [
                                                    {
                                                      start: new Date(
                                                        sid
                                                      ).toISOString(),
                                                      end: new Date(
                                                        eid
                                                      ).toISOString(),
                                                    },
                                                  ]);
                                                  toast.success(
                                                    "Đã gửi đề xuất khung giờ"
                                                  );
                                                  setProposedStart("");
                                                  setProposedEnd("");
                                                  setProposedForIv(null);
                                                } catch (e) {
                                                  toast.error(
                                                    "Propose slots lỗi",
                                                    {
                                                      description: String(e),
                                                    }
                                                  );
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
                                                  toast(
                                                    "Chưa có calendarEventId",
                                                    {
                                                      icon: (
                                                        <AlertTriangle className="h-4 w-4" />
                                                      ),
                                                    }
                                                  );
                                              }}
                                            >
                                              <Copy className="mr-2 h-4 w-4" />{" "}
                                              Copy Event ID
                                            </Button>
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => {
                                                if (iv.meetingLink)
                                                  copyText(iv.meetingLink);
                                                else
                                                  toast(
                                                    "Chưa có meeting link",
                                                    {
                                                      icon: (
                                                        <AlertTriangle className="h-4 w-4" />
                                                      ),
                                                    }
                                                  );
                                              }}
                                            >
                                              <ExternalLink className="mr-2 h-4 w-4" />{" "}
                                              Copy Join Link
                                            </Button>
                                          </div>

                                          <div className="flex items-center gap-2">
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => {
                                                if (
                                                  iv.scheduledStart &&
                                                  iv.scheduledEnd
                                                ) {
                                                  downloadIcs(
                                                    `interview-${iv.id}`,
                                                    iv.scheduledStart,
                                                    iv.scheduledEnd,
                                                    `Interview #${iv.id} (${iv.stageType})`
                                                  );
                                                } else {
                                                  toast(
                                                    "Chưa có thời gian để tạo ICS",
                                                    {
                                                      icon: (
                                                        <AlertTriangle className="h-4 w-4" />
                                                      ),
                                                    }
                                                  );
                                                }
                                              }}
                                            >
                                              <Download className="mr-2 h-4 w-4" />{" "}
                                              Tải ICS
                                            </Button>

                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() =>
                                                openAnonymizedCv(iv, drawerId)
                                              }
                                            >
                                              <FileText className="mr-2 h-4 w-4" />{" "}
                                              CV ẩn danh
                                            </Button>
                                          </div>

                                          <div className="flex items-center gap-2">
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => openKit(iv.id)}
                                            >
                                              <ExternalLink className="mr-2 h-4 w-4" />{" "}
                                              Open Kit
                                            </Button>
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => refreshKit(iv.id)}
                                            >
                                              <RefreshCcw className="mr-2 h-4 w-4" />{" "}
                                              Refresh Kit
                                            </Button>
                                          </div>

                                          <div className="flex items-center gap-2">
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() =>
                                                resendReminders(iv.id)
                                              }
                                            >
                                              <SendHorizonal className="mr-2 h-4 w-4" />{" "}
                                              Resend Reminders
                                            </Button>
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() =>
                                                nudgeFeedback(iv.id)
                                              }
                                            >
                                              <MessagesSquare className="mr-2 h-4 w-4" />{" "}
                                              Nudge Feedback
                                            </Button>
                                          </div>
                                        </div>

                                        {/* Feedback list */}
                                        <FeedbackList ivId={iv.id} />
                                      </div>
                                    ))}
                                  </div>
                                </>
                              )}

                              {/* Chi tiết cho Assessment */}
                              {s.stage === "assessment" && (
                                <>
                                  <Separator className="my-3" />
                                  <Card className="border-dashed">
                                    <CardHeader>
                                      <CardTitle className="flex items-center justify-between text-sm">
                                        <span>Đánh giá Assessment Test</span>
                                        {loadingAssessment && (
                                          <span className="text-muted-foreground text-[11px]">
                                            Đang tải kết quả…
                                          </span>
                                        )}
                                      </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3 text-xs">
                                      {!assessmentResult?.result ? (
                                        <p className="text-muted-foreground">
                                          Chưa có bài test nào được nộp. Hãy gửi
                                          link cho ứng viên và chờ họ làm xong.
                                        </p>
                                      ) : (
                                        <>
                                          <div className="space-y-1">
                                            <div>
                                              <span className="font-semibold">
                                                Ứng viên:{" "}
                                              </span>
                                              {assessmentResult.candidate
                                                ?.displayName ??
                                                `User#${assessmentResult.candidate?.id}`}
                                            </div>
                                            <div>
                                              <span className="font-semibold">
                                                Hoàn thành lúc:{" "}
                                              </span>
                                              {assessmentResult.result
                                                .completedAt
                                                ? new Date(
                                                    assessmentResult.result.completedAt
                                                  ).toLocaleString()
                                                : "—"}
                                            </div>
                                            {assessmentResult.result
                                              .autoScore != null && (
                                              <div>
                                                <span className="font-semibold">
                                                  Điểm tự động:{" "}
                                                </span>
                                                {
                                                  assessmentResult.result
                                                    .autoScore
                                                }
                                              </div>
                                            )}
                                            {assessmentResult.result.score !=
                                              null && (
                                              <div>
                                                <span className="font-semibold">
                                                  Điểm đã chấm:{" "}
                                                </span>
                                                {assessmentResult.result.score}
                                              </div>
                                            )}
                                          </div>

                                          {/* TODO: nếu muốn có view chi tiết câu hỏi/answer thì render từ resultData ở đây */}
                                          {/* Chi tiết bài làm từ resultData */}
                                          {assessmentResult.result
                                            .resultData && (
                                            <div className="mt-3 space-y-2">
                                              <div className="text-muted-foreground text-[11px] font-semibold uppercase">
                                                Chi tiết bài làm
                                              </div>

                                              {(() => {
                                                const raw = assessmentResult
                                                  .result.resultData as any;

                                                // Trường hợp tương lai: lưu dạng { answers: [...] }
                                                if (
                                                  Array.isArray(raw?.answers)
                                                ) {
                                                  return (
                                                    <div className="space-y-2">
                                                      {raw.answers.map(
                                                        (
                                                          ans: any,
                                                          idx: number
                                                        ) => (
                                                          <div
                                                            key={
                                                              ans.questionId ??
                                                              idx
                                                            }
                                                            className="rounded-md border p-2"
                                                          >
                                                            <div className="text-xs font-medium">
                                                              Câu {idx + 1}:{" "}
                                                              {ans.questionText ??
                                                                ans.question ??
                                                                ans.text ??
                                                                "—"}
                                                            </div>
                                                            {ans.userAnswer ||
                                                            ans.answer ? (
                                                              <div className="text-xs">
                                                                <span className="font-semibold">
                                                                  Trả lời:{" "}
                                                                </span>
                                                                {ans.userAnswer ??
                                                                  ans.answer}
                                                              </div>
                                                            ) : null}
                                                            {ans.autoScore !=
                                                              null ||
                                                            ans.score !=
                                                              null ? (
                                                              <div className="text-muted-foreground text-xs">
                                                                Điểm câu hỏi:{" "}
                                                                {ans.score ??
                                                                  ans.autoScore}
                                                              </div>
                                                            ) : null}
                                                          </div>
                                                        )
                                                      )}
                                                    </div>
                                                  );
                                                }

                                                // Trường hợp hiện tại: raw là object { "2": "answer", "5": "answer2", review: {...}? }
                                                if (
                                                  raw &&
                                                  typeof raw === "object"
                                                ) {
                                                  const entries =
                                                    Object.entries(raw).filter(
                                                      ([key]) =>
                                                        key !== "review" // bỏ phần review admin nếu có
                                                    );

                                                  if (!entries.length) {
                                                    return (
                                                      <div className="text-muted-foreground text-xs">
                                                        Không có dữ liệu câu trả
                                                        lời.
                                                      </div>
                                                    );
                                                  }

                                                  return (
                                                    <div className="space-y-2">
                                                      {entries.map(
                                                        (
                                                          [questionId, answer],
                                                          idx
                                                        ) => {
                                                          const qText =
                                                            questionTextMap.get(
                                                              String(questionId)
                                                            ) ??
                                                            `QuestionId: ${questionId}`;

                                                          return (
                                                            <div
                                                              key={questionId}
                                                              className="rounded-md border p-2"
                                                            >
                                                              <div className="text-xs font-medium">
                                                                Câu {idx + 1}:{" "}
                                                                {qText}
                                                              </div>
                                                              <div className="text-xs">
                                                                <span className="font-semibold">
                                                                  Trả lời:{" "}
                                                                </span>
                                                                {String(
                                                                  answer ?? ""
                                                                )}
                                                              </div>
                                                            </div>
                                                          );
                                                        }
                                                      )}
                                                    </div>
                                                  );
                                                }

                                                // Fallback cuối cùng nếu dữ liệu không đúng định dạng
                                                return (
                                                  <div className="text-muted-foreground text-xs">
                                                    Không có dữ liệu câu trả lời
                                                    hợp lệ.
                                                  </div>
                                                );
                                              })()}
                                            </div>
                                          )}

                                          <div className="space-y-2 pt-2">
                                            <div className="grid gap-1">
                                              <label className="text-[11px] font-medium">
                                                Điểm cuối cùng (0 – 100)
                                              </label>
                                              <Input
                                                type="number"
                                                min={0}
                                                max={100}
                                                value={scoreInput}
                                                onChange={(e) =>
                                                  setScoreInput(e.target.value)
                                                }
                                                className="h-8 max-w-[120px]"
                                              />
                                            </div>

                                            <div className="grid gap-1">
                                              <label className="text-[11px] font-medium">
                                                Nhận xét / Recommendation
                                              </label>
                                              <Textarea
                                                rows={3}
                                                value={commentInput}
                                                onChange={(e) =>
                                                  setCommentInput(
                                                    e.target.value
                                                  )
                                                }
                                                placeholder="Tóm tắt strengths, weaknesses, recommendation (Yes/No/Strong Yes)…"
                                              />
                                            </div>

                                            <Button
                                              size="sm"
                                              disabled={
                                                reviewMutation.isPending ||
                                                !scoreInput
                                              }
                                              onClick={async () => {
                                                try {
                                                  await reviewMutation.mutateAsync(
                                                    {
                                                      score: Number(scoreInput),
                                                      comment:
                                                        commentInput ||
                                                        undefined,
                                                    }
                                                  );
                                                  toast.success(
                                                    "Đã lưu đánh giá Assessment"
                                                  );
                                                } catch (e) {
                                                  console.error(e);
                                                  toast.error(
                                                    "Lỗi lưu đánh giá Assessment",
                                                    {
                                                      description: String(e),
                                                    }
                                                  );
                                                }
                                              }}
                                            >
                                              {reviewMutation.isPending
                                                ? "Đang lưu…"
                                                : "Lưu đánh giá Assessment"}
                                            </Button>
                                            <Button
                                              variant="destructive"
                                              onClick={handleResetAssessment}
                                              disabled={resetMutation.isPending}
                                            >
                                              {resetMutation.isPending
                                                ? "Đang reset..."
                                                : "Reset Assessment Test"}
                                            </Button>
                                          </div>
                                        </>
                                      )}
                                    </CardContent>
                                  </Card>
                                  <div className="space-y-2 text-xs">
                                    <div className="font-semibold">
                                      Assessment Test
                                    </div>
                                    <p className="text-muted-foreground">
                                      Sử dụng dialog bên dưới để tạo Question
                                      Bank, Questions, Rubric và bài test cho
                                      ứng viên. Bạn có thể mở lại dialog bất cứ
                                      lúc nào.
                                    </p>
                                    <Button
                                      size="sm"
                                      variant="secondary"
                                      onClick={() =>
                                        setAssessmentDlg({
                                          open: true,
                                          jobPostId: drawerId,
                                        })
                                      }
                                    >
                                      Mở dialog tạo Assessment Test
                                    </Button>
                                  </div>
                                </>
                              )}

                              {/* Chi tiết Offer Extended */}
                              {s.stage === "offer_extended" && (
                                <>
                                  <Separator className="my-3" />
                                  <div className="space-y-2 text-xs">
                                    <div className="font-semibold">Offer</div>
                                    <p className="text-muted-foreground">
                                      Gửi email offer cho ứng viên. Sau khi ứng
                                      viên đồng ý, hãy cập nhật stage sang Offer
                                      Accepted.
                                    </p>
                                    <Button
                                      size="sm"
                                      variant="secondary"
                                      onClick={() => {
                                        if (!drawerId) return;
                                        const candidateEmail =
                                          statusData?.candidate?.email ??
                                          currentApp?.candidate?.email ??
                                          "";
                                        const jobTitle =
                                          statusData?.job?.title ??
                                          currentApp?.job?.title ??
                                          "";
                                        const candidateName =
                                          statusData?.candidate?.displayName ??
                                          currentApp?.candidate?.displayName ??
                                          "";
                                        setOfferDlg({
                                          open: true,
                                          jobPostId: drawerId,
                                          toEmail: candidateEmail,
                                          subject: jobTitle
                                            ? `Offer cho vị trí ${jobTitle}`
                                            : "Thư mời nhận việc",
                                          body:
                                            `Chào bạn ${candidateName || ""},\n\n` +
                                            `Chúng tôi rất vui được gửi đến bạn offer cho vị trí ${
                                              jobTitle || "ứng tuyển"
                                            }.\n\n` +
                                            `Vui lòng phản hồi email này để xác nhận đồng ý hoặc trao đổi thêm nếu bạn có câu hỏi.\n\n` +
                                            `Trân trọng,\nHR`,
                                        });
                                      }}
                                    >
                                      <Mail className="mr-2 h-4 w-4" />
                                      Soạn & gửi Offer
                                    </Button>
                                  </div>
                                </>
                              )}
                            </>
                          );
                        })()}
                      </div>
                    )}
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

      <Dialog
        open={cvListOpen}
        onOpenChange={setCvListOpen}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Danh sách CV</DialogTitle>
            <DialogDescription>
              Mỗi lần ứng viên upload CV sẽ được lưu thành một phiên bản.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center justify-between gap-2">
            <div className="text-muted-foreground text-sm">
              Tổng: {statusData?.resumeHistory?.length ?? 0} CV
            </div>

            {/* Nếu bạn vẫn muốn nút mở “CV mới nhất” theo cơ chế cũ (qua BE) */}
            <Button
              variant="secondary"
              onClick={() => drawerId && openCv(drawerId)}
              disabled={!drawerId}
            >
              <ExternalLink className="mr-2 h-4 w-4" /> Mở CV mới nhất
            </Button>
          </div>

          <Separator />

          {(statusData?.resumeHistory?.length ?? 0) === 0 ? (
            <div className="text-muted-foreground text-sm">Chưa có CV nào.</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Tên file</TableHead>
                  <TableHead>Ngày upload</TableHead>
                  <TableHead className="text-right">Hành động</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(statusData?.resumeHistory ?? []).map((cv, idx) => (
                  <TableRow key={cv.id}>
                    <TableCell>{idx + 1}</TableCell>
                    <TableCell className="font-medium">
                      {cv.filename ?? cv.pathname ?? `CV-${cv.id}`}
                    </TableCell>
                    <TableCell>
                      <DateText value={cv.createdAt} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() =>
                            window.open(cv.url, "_blank", "noopener,noreferrer")
                          }
                        >
                          <ExternalLink className="mr-2 h-4 w-4" /> Mở
                        </Button>

                        {cv.downloadUrl ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              window.open(
                                cv.downloadUrl!,
                                "_blank",
                                "noopener,noreferrer"
                              )
                            }
                          >
                            <Download className="mr-2 h-4 w-4" /> Tải
                          </Button>
                        ) : null}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCvListOpen(false)}
            >
              Đóng
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
            <div className="grid gap-2">
              <Label>Bắt đầu</Label>
              <DateTimePicker
                valueISO={scheduleDlg.start}
                onChangeISO={(iso) =>
                  setScheduleDlg((s) => ({ ...s, start: iso }))
                }
              />
            </div>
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

      {/* Assessment Dialog: Question Bank / Questions / Rubric / Test */}
      <Dialog
        open={assessmentDlg.open}
        onOpenChange={(open) => setAssessmentDlg((s) => ({ ...s, open }))}
      >
        <DialogContent className="max-h-[90vh] w-[80vw] max-w-5xl overflow-y-auto rounded-none sm:max-w-none">
          <DialogHeader>
            <DialogTitle>Assessment Test cho ứng viên</DialogTitle>
            <DialogDescription>
              Tạo Question Bank, Questions, Rubric và bài test. Các resource này
              có thể tái sử dụng cho nhiều ứng viên / job.
            </DialogDescription>
          </DialogHeader>
          <div className="w-full space-y-3">
            <p className="text-muted-foreground text-xs">
              Gợi ý luồng: 1) Tạo Question Bank, 2) Tạo Questions, 3) Gắn
              questions vào bank, 4) Tạo Rubric, 5) Tạo bài test cho ứng viên
              (tùy backend).
            </p>
            <QuestionsSetupPage
              jobPostId={drawerId ?? undefined}
              application={currentApp ?? undefined}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Offer Email Dialog */}
      <Dialog
        open={offerDlg.open}
        onOpenChange={(open) => setOfferDlg((s) => ({ ...s, open }))}
      >
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Gửi Offer cho ứng viên</DialogTitle>
            <DialogDescription>
              Soạn nội dung email offer. Sau khi gửi, chờ phản hồi và cập nhật
              stage sang Offer Accepted nếu ứng viên đồng ý.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div className="grid gap-2">
              <Label>To</Label>
              <Input
                type="email"
                value={offerDlg.toEmail}
                onChange={(e) =>
                  setOfferDlg((s) => ({ ...s, toEmail: e.target.value }))
                }
                placeholder="email ứng viên"
              />
            </div>
            <div className="grid gap-2">
              <Label>Subject</Label>
              <Input
                value={offerDlg.subject}
                onChange={(e) =>
                  setOfferDlg((s) => ({ ...s, subject: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Body</Label>
              <textarea
                className="bg-background min-h-[160px] w-full rounded-md border px-3 py-2 text-sm"
                value={offerDlg.body}
                onChange={(e) =>
                  setOfferDlg((s) => ({ ...s, body: e.target.value }))
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOfferDlg((s) => ({ ...s, open: false }))}
            >
              Huỷ
            </Button>
            <Button
              onClick={async () => {
                if (
                  !offerDlg.jobPostId ||
                  !offerDlg.toEmail.trim() ||
                  !offerDlg.subject.trim()
                ) {
                  toast.error("Điền đầy đủ email & subject");
                  return;
                }
                try {
                  await sendOfferEmail(offerDlg.jobPostId, {
                    to: offerDlg.toEmail.trim(),
                    subject: offerDlg.subject.trim(),
                    body: offerDlg.body,
                  });
                  toast.success("Đã gửi offer cho ứng viên");
                  setOfferDlg((s) => ({ ...s, open: false }));
                } catch (e) {
                  toast.error("Lỗi gửi offer", {
                    description: String(e),
                  });
                }
              }}
            >
              <Mail className="mr-2 h-4 w-4" />
              Gửi Offer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Apply via file quick action demo - placeholder */}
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

      {/*/!* Admin Interview: Question / Bank / Rubric (global) *!/*/}
      {/*<QuestionsSetupPage*/}
      {/*  jobPostId={drawerId ?? undefined}*/}
      {/*  application={currentApp ?? undefined}*/}
      {/*/>*/}
    </div>
  );
}

/* =====================
   Main Component
===================== */
export default function ApplicationsAdmin() {
  return (
    <QueryClientProvider client={queryClient}>
      <ApplicationsAdminInner />
    </QueryClientProvider>
  );
}
